#!/usr/bin/env node
// WebuZa Starter-kit: memory format v1 — check, indexes, user skills, new version check.
// Память проекта в формате WebuZa v1: проверка, индексы, скиллы пользователя, проверка новой версии.
// Node.js 18+, no dependencies / без зависимостей. License: MIT (.webuza-starter-kit/LICENSE).
//
//   node .webuza-starter-kit/webuza.mjs start            session start (hook) / начало сессии (хук)
//   node .webuza-starter-kit/webuza.mjs check [--json]   check memory / проверить память
//   node .webuza-starter-kit/webuza.mjs index            rebuild indexes / пересобрать индексы
//   node .webuza-starter-kit/webuza.mjs skills [--global] [--replace <name>] [--remove <name>]
//   node .webuza-starter-kit/webuza.mjs update-check     check for a new version now / проверить новую версию сейчас
//   check, index: an optional path to a webuza folder / необязательный путь к папке webuza
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const FORMAT = 1;
const MAX_LINES = 200;
const NO_INDEX = new Set(["pages"]);
const REQUIRED = ["id", "title", "type", "status", "date", "summary"];
const SECTIONS = {
  decisions: { type: "decision", id: /^D-\d{4}$/, status: ["proposed", "accepted", "rejected", "superseded"], source: true, fileNum: /^(\d{4})-/ },
  instructions: { type: "rule", id: /^R-\d{3}$/, status: ["active", "proposed", "retired"], source: true },
  tasks: { type: "task", id: /^T-\d{4}$/, status: ["open", "in_progress", "waiting", "done", "cancelled"], fileNum: /^T-(\d{4})-/ },
  specs: { type: "spec", status: ["draft", "approved", "implemented", "obsolete"], idIsName: true },
  wiki: { type: "page", status: ["active", "stale"], idIsName: true },
  skills: { type: "skill", status: ["active", "proposed", "retired"], idIsDir: true },
  raw: { type: "source", id: /^src-\d{8}-\d{2}$/, status: ["new", "processed"] },
  archive: { status: ["archived"] },
};
const OTHER = { type: "note", status: ["active", "stale"], idIsName: true };
const SOURCES = ["confirmed", "inferred", "default"];
const CLOSED = new Set(["done", "cancelled"]);
const TEXT_EXT = new Set([".md", ".txt", ".yaml", ".yml", ".json", ".csv"]);
const SKILL_LABEL = ".webuza-skill.json";
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UPDATE_URL = "https://api.github.com/repos/webuzateam/WebuZa-Starter-kit/releases/latest";

// Язык сообщений программы: ru или en. Тексты индексов — на языке памяти (memory.yaml).
let ui = "en";
export const setLanguage = (lang) => { ui = lang === "ru" ? "ru" : "en"; };
const t = (ru, en) => (ui === "ru" ? ru : en);
const TEXTS = {
  ru: {
    generated: `<!-- webuza:generated format=${FORMAT} — собран программой, руками не править -->`,
    index: (s) => `# Индекс: ${s}`,
    indexYear: (s, y) => `# Индекс: ${s}, ${y}`,
    split: (n) => `Файлов: ${n}. Индекс разделён по году создания.`,
    map: "# Карта памяти проекта",
    mapFormat: (f, l) => `Формат памяти: ${f}. Язык: ${l}.`,
    mapRule: "Сначала эта карта, затем индекс раздела, затем нужный файл. Папки поиском не перебирать. Индексы не править руками.",
    mapHead: "| Раздел | Файлов | Индекс |",
    noYear: "без-даты",
  },
  en: {
    generated: `<!-- webuza:generated format=${FORMAT} — built by a program, do not edit by hand -->`,
    index: (s) => `# Index: ${s}`,
    indexYear: (s, y) => `# Index: ${s}, ${y}`,
    split: (n) => `Files: ${n}. The index is split by year of creation.`,
    map: "# Project memory map",
    mapFormat: (f, l) => `Memory format: ${f}. Language: ${l}.`,
    mapRule: "Read this map first, then the section index, then the file you need. Do not search folders. Do not edit indexes by hand.",
    mapHead: "| Section | Files | Index |",
    noYear: "no-date",
  },
};
const texts = (lang) => TEXTS[lang === "ru" ? "ru" : "en"];
const slash = (p) => p.split(sep).join("/");

// ---------- Шапки и проверка формата ----------

export function parseHeader(text) {
  text = text.replace(/\r\n/g, "\n");
  if (!text.startsWith("---\n")) return null;
  const end = text.indexOf("\n---", 4);
  if (end < 0) return null;
  const out = {};
  for (const raw of text.slice(4, end).split("\n")) {
    const line = raw.trimEnd();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!m) continue;
    let v = m[2].trim();
    if (v.startsWith("[") && v.endsWith("]")) v = v.slice(1, -1).split(",").map((s) => unquote(s.trim())).filter(Boolean);
    else v = unquote(v);
    out[m[1]] = v;
  }
  return out;
}
const unquote = (s) => (/^(["']).*\1$/.test(s) ? s.slice(1, -1) : s);

function walk(dir) {
  const files = [];
  if (!existsSync(dir)) return files;
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files.push(...walk(p));
    else files.push(p);
  }
  return files;
}

function sectionFiles(dir, section) {
  const all = walk(dir).filter((p) => {
    const rel = relative(dir, p).split(sep);
    return !(rel.at(-1) === "index.md" || rel[0] === "index");
  });
  if (section === "skills") return { docs: all.filter((p) => relative(dir, p).split(sep).length === 2 && basename(p) === "SKILL.md"), binaries: [] };
  const docs = all.filter((p) => extname(p) === ".md");
  const binaries = all.filter((p) => !TEXT_EXT.has(extname(p)) && !existsSync(p + ".md"));
  return { docs, binaries };
}

function validate(section, file, h, text, problems) {
  const rule = SECTIONS[section] ?? OTHER;
  const err = (code, msg) => problems.push({ level: "error", code, file, msg });
  if (!h) return err("E_NO_HEADER", t("нет шапки", "no header"));
  for (const f of REQUIRED) if (!h[f] || (Array.isArray(h[f]) && !h[f].length)) err("E_FIELD", t(`нет поля ${f}`, `missing field ${f}`));
  if (h.date && !/^\d{4}-\d{2}-\d{2}$/.test(h.date)) err("E_FIELD", t(`date не ГГГГ-ММ-ДД: ${h.date}`, `date is not YYYY-MM-DD: ${h.date}`));
  if (h.updated && !/^\d{4}-\d{2}-\d{2}$/.test(h.updated)) err("E_FIELD", t(`updated не ГГГГ-ММ-ДД: ${h.updated}`, `updated is not YYYY-MM-DD: ${h.updated}`));
  if (rule.type && h.type && h.type !== rule.type) err("E_FIELD", t(`type ${h.type}, ждали ${rule.type}`, `type ${h.type}, expected ${rule.type}`));
  if (h.status && !rule.status.includes(h.status)) err("E_FIELD", t(`status ${h.status} не из списка: ${rule.status.join(", ")}`, `status ${h.status} is not one of: ${rule.status.join(", ")}`));
  if (h.id && rule.id && !rule.id.test(h.id)) err("E_FIELD", t(`id ${h.id} не по образцу ${rule.id}`, `id ${h.id} does not match ${rule.id}`));
  const name = basename(file, ".md");
  if (h.id && rule.idIsName && h.id !== name) err("E_FIELD", t(`id ${h.id} не совпадает с именем файла ${name}`, `id ${h.id} does not match the file name ${name}`));
  if (h.id && rule.idIsDir && h.id !== basename(dirname(file))) err("E_FIELD", t(`id ${h.id} не совпадает с папкой скилла`, `id ${h.id} does not match the skill folder`));
  if (h.id && rule.fileNum) {
    const m = basename(file).match(rule.fileNum);
    if (!m || !h.id.endsWith(m[1])) err("E_FIELD", t(`номер в имени файла не совпадает с id ${h.id}`, `the number in the file name does not match id ${h.id}`));
  }
  if (rule.source) {
    if (!h.source) err("E_FIELD", t("нет поля source", "missing field source"));
    else if (!SOURCES.includes(h.source)) err("E_FIELD", t(`source ${h.source} не из списка: ${SOURCES.join(", ")}`, `source ${h.source} is not one of: ${SOURCES.join(", ")}`));
    if ((h.status === "accepted" || h.status === "active") && h.source && h.source !== "confirmed")
      err("E_SOURCE", t(`status ${h.status} допустим только при source: confirmed`, `status ${h.status} requires source: confirmed`));
  }
  if (section === "instructions" && text.split("\n").length > MAX_LINES)
    problems.push({ level: "warning", code: "W_LONG_RULE", file, msg: t(`правило длиннее ${MAX_LINES} строк`, `rule is longer than ${MAX_LINES} lines`) });
}

const line = (e, from) => `- [${e.h.id} — ${e.h.title}](${slash(relative(from, e.file))}) — ${e.h.status} · ${e.h.date} · ${e.h.summary}`;

function sortEntries(section, entries) {
  const byId = (a, b) => String(a.h.id).localeCompare(String(b.h.id), "en");
  if (section !== "tasks") return entries.sort(byId);
  return entries.sort((a, b) => (CLOSED.has(a.h.status) - CLOSED.has(b.h.status)) || byId(a, b));
}

// Возвращает { "путь индекса": "текст" } для раздела.
function buildSection(dir, section, entries, lang) {
  const tx = texts(lang);
  const out = {};
  if (entries.length + 4 <= MAX_LINES) {
    out[join(dir, "index.md")] = lines([tx.generated, "", tx.index(section), "", ...entries.map((e) => line(e, dir))]);
    return out;
  }
  const groups = new Map();
  for (const e of entries) {
    const y = String(e.h.date).slice(0, 4) || tx.noYear;
    if (!groups.has(y)) groups.set(y, []);
    groups.get(y).push(e);
  }
  const top = [tx.generated, "", tx.index(section), "", tx.split(entries.length), ""];
  for (const [y, list] of [...groups].sort((a, b) => b[0].localeCompare(a[0]))) {
    const sub = join(dir, "index", `${y}.md`);
    out[sub] = lines([tx.generated, "", tx.indexYear(section, y), "", ...list.map((e) => line(e, dirname(sub)))]);
    top.push(`- [${y}](index/${y}.md) — ${list.length}`);
  }
  out[join(dir, "index.md")] = lines(top);
  return out;
}

function buildMap(memory, counts) {
  const tx = texts(memory.language);
  const rows = Object.entries(counts).map(([s, n]) => `| \`${s}/\` | ${n} | [${s}/index.md](${s}/index.md) |`);
  return lines([tx.generated, "", tx.map, "", tx.mapFormat(memory.format ?? "?", memory.language ?? "?"), "", tx.mapRule, "", tx.mapHead, "|---|---|---|", ...rows]);
}

export function readMemory(root) {
  const path = join(root, "memory.yaml");
  if (!existsSync(path)) return null;
  return parseHeader("---\n" + readFileSync(path, "utf8") + "\n---") ?? {};
}

// Проверка одного раздела: проблемы и ожидаемые индексы.
function scanSection(dir, section, lang, problems) {
  const { docs, binaries } = sectionFiles(dir, section);
  for (const b of binaries) problems.push({ level: "warning", code: "W_RAW_SIDECAR", file: b, msg: t("двоичный файл без спутника .md с шапкой", "binary file without a .md sidecar with a header") });
  const entries = [];
  const ids = new Map();
  for (const file of docs) {
    const text = readFileSync(file, "utf8");
    const h = parseHeader(text);
    const before = problems.length;
    validate(section, file, h, text, problems);
    if (h?.id) {
      if (ids.has(h.id)) problems.push({ level: "error", code: "E_DUP_ID", file, msg: t(`id ${h.id} уже у ${basename(ids.get(h.id))}`, `id ${h.id} is already used by ${basename(ids.get(h.id))}`) });
      else ids.set(h.id, file);
    }
    if (h && !problems.slice(before).some((p) => p.level === "error" && p.code !== "E_SOURCE")) entries.push({ file, h });
  }
  return { count: docs.length, expected: buildSection(dir, section, sortEntries(section, entries), lang), entries };
}

function staleCheck(expected, problems) {
  for (const [path, text] of Object.entries(expected)) {
    if (!existsSync(path)) problems.push({ level: "warning", code: "W_STALE_INDEX", file: path, msg: t("индекса нет", "index is missing") });
    else if (readFileSync(path, "utf8").replace(/\r\n/g, "\n") !== text) problems.push({ level: "warning", code: "W_STALE_INDEX", file: path, msg: t("индекс устарел: пересоберите", "index is out of date: rebuild it") });
  }
}

export function run(root) {
  const problems = [];
  const expected = {};
  const memPath = join(root, "memory.yaml");
  const memory = readMemory(root) ?? {};
  if (!existsSync(memPath)) problems.push({ level: "error", code: "E_FORMAT", file: memPath, msg: t("нет memory.yaml", "no memory.yaml") });
  else {
    if (Number(memory.format) !== FORMAT) problems.push({ level: "error", code: "E_FORMAT", file: memPath, msg: t(`format ${memory.format}, эта программа знает ${FORMAT}`, `format ${memory.format}, this program knows ${FORMAT}`) });
    if (!memory.language) problems.push({ level: "error", code: "E_FORMAT", file: memPath, msg: t("нет language", "no language") });
  }
  const counts = {};
  const sections = existsSync(root) ? readdirSync(root).filter((n) => !n.startsWith(".") && !NO_INDEX.has(n) && statSync(join(root, n)).isDirectory()).sort() : [];
  for (const section of sections) {
    const r = scanSection(join(root, section), section, memory.language, problems);
    counts[section] = r.count;
    Object.assign(expected, r.expected);
  }
  expected[join(root, "index.md")] = buildMap(memory, counts);
  staleCheck(expected, problems);
  // Лишние вложенные индексы, которых программа уже не собрала бы.
  for (const section of sections) {
    const sub = join(root, section, "index");
    if (!existsSync(sub)) continue;
    for (const f of readdirSync(sub)) if (!expected[join(sub, f)]) problems.push({ level: "warning", code: "W_STALE_INDEX", file: join(sub, f), msg: t("лишний вложенный индекс", "extra nested index") });
  }
  return { problems, expected, sections, memory };
}

function writeExpected(expected, dirs) {
  let changed = 0;
  for (const dir of dirs) {
    const sub = join(dir, "index");
    if (existsSync(sub)) for (const f of readdirSync(sub)) if (!expected[join(sub, f)]) { rmSync(join(sub, f)); changed++; }
  }
  for (const [path, text] of Object.entries(expected)) {
    if (existsSync(path) && readFileSync(path, "utf8").replace(/\r\n/g, "\n") === text) continue;
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
    changed++;
  }
  return changed;
}

// Собирает индексы. Возвращает число записанных или удалённых файлов.
// Если формат памяти не тот, что знает программа, ничего не пишет и возвращает -1.
export function writeIndexes(root) {
  const { expected, sections, memory } = run(root);
  if (Number(memory.format) !== FORMAT) return -1;
  return writeExpected(expected, sections.map((s) => join(root, s)));
}

// Индекс глобальных скиллов ~/.webuza/skills/index.md — по тем же правилам.
export function indexGlobalSkills(dir, lang, write) {
  const problems = [];
  const r = scanSection(dir, "skills", lang, problems);
  if (write) writeExpected(r.expected, [dir]);
  else staleCheck(r.expected, problems);
  return problems;
}

// ---------- Скиллы пользователя ----------

const sha = (data) => createHash("sha256").update(data).digest("hex");

// Текст файла: строки через перевод строки, ровно один перевод в конце (без пустой строки в конце файла).
const lines = (list) => list.join("\n").replace(/\n+$/, "") + "\n";

function skillFiles(dir) {
  const files = [];
  (function go(d, rel) {
    for (const name of readdirSync(d)) {
      if (name === ".DS_Store" || name === "Thumbs.db") continue;
      const p = join(d, name);
      const r = rel ? `${rel}/${name}` : name;
      if (statSync(p).isDirectory()) go(p, r);
      else if (!(rel === "" && (name === SKILL_LABEL || name === "journal.md"))) files.push(r);
    }
  })(dir, "");
  return files.sort();
}

// Хеш папки скилла: все файлы, кроме метки и journal.md; строки «путь\0sha256\n», отсортированные по пути.
export function dirHash(dir) {
  return "sha256:" + sha(skillFiles(dir).map((f) => `${f}\0${sha(readFileSync(join(dir, f)))}\n`).join(""));
}

function copySkill(src, dst) {
  rmSync(dst, { recursive: true, force: true });
  mkdirSync(dst, { recursive: true });
  for (const f of skillFiles(src)) {
    mkdirSync(dirname(join(dst, f)), { recursive: true });
    cpSync(join(src, f), join(dst, f));
  }
}

function readLabel(dir) {
  try { return JSON.parse(readFileSync(join(dir, SKILL_LABEL), "utf8")); } catch { return null; }
}

// Источник скиллов → копии для агентов (skills-layout-v1).
// opts: { source, sourceLabel, targets: [папки копий], replace: Set, remove: Set, today, dryRun }
// Возвращает события: { kind, name, path }.
export function buildSkills(opts) {
  const { source, sourceLabel, targets, replace = new Set(), remove = new Set(), dryRun = false } = opts;
  const today = opts.today ?? new Date().toISOString().slice(0, 10);
  const events = [];
  const active = new Map();
  if (existsSync(source)) {
    for (const name of readdirSync(source).sort()) {
      const dir = join(source, name);
      if (name.startsWith(".") || !statSync(dir).isDirectory() || !existsSync(join(dir, "SKILL.md"))) continue;
      const h = parseHeader(readFileSync(join(dir, "SKILL.md"), "utf8"));
      if (!SKILL_NAME.test(name) || name.length > 64 || h?.name !== name) { events.push({ kind: "bad-name", name, path: dir }); continue; }
      if (h.status === "active") active.set(name, dir);
    }
  }
  for (const target of targets) {
    for (const [name, src] of active) {
      const dst = join(target, name);
      const srcHash = dirHash(src);
      const write = (kind) => {
        if (!dryRun) {
          copySkill(src, dst);
          const label = { format: FORMAT, source: `${sourceLabel}/${name}`, source_hash: srcHash, copy_hash: dirHash(dst), built: today,
            note: "Собрано из webuza/skills. Правьте источник, а не эту копию. Built from webuza/skills: edit the source, not this copy." };
          writeFileSync(join(dst, SKILL_LABEL), JSON.stringify(label, null, 2) + "\n");
        }
        events.push({ kind, name, path: dst });
      };
      if (!existsSync(dst)) { write("created"); continue; }
      const label = readLabel(dst);
      if (!label) { events.push({ kind: "foreign", name, path: dst }); continue; }
      if (dirHash(dst) !== label.copy_hash) {
        if (replace.has(name)) write("replaced");
        else events.push({ kind: "conflict", name, path: dst });
        continue;
      }
      if (label.source_hash !== srcHash) write("updated");
    }
    if (!existsSync(target)) continue;
    for (const name of readdirSync(target).sort()) {
      const dst = join(target, name);
      if (active.has(name) || !statSync(dst).isDirectory()) continue;
      const label = readLabel(dst);
      if (!label || !String(label.source ?? "").startsWith(`${sourceLabel}/`)) continue;
      if (remove.has(name)) {
        if (!dryRun) rmSync(dst, { recursive: true, force: true });
        events.push({ kind: "removed", name, path: dst });
      } else events.push({ kind: "orphan", name, path: dst });
    }
  }
  return events;
}

export function skillLayers(project, home) {
  const names = (dir) => (existsSync(dir) ? readdirSync(dir).filter((n) => existsSync(join(dir, n, "SKILL.md"))) : []);
  const global = new Set(names(join(home, ".webuza", "skills")));
  return names(join(project, "webuza", "skills")).filter((n) => global.has(n));
}

// ---------- Проверка новой версии ----------

export function readConfig(path) {
  const out = {};
  if (!existsSync(path)) return out;
  for (const raw of readFileSync(path, "utf8").split(/\r?\n/)) {
    const m = raw.match(/^([a-z_]+)=(.*)$/);
    if (m) out[m[1]] = m[2].trim();
  }
  return out;
}

export function newer(a, b) {
  const pa = String(a).split(".").map(Number);
  const pb = String(b).split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0);
  return false;
}

// Раз в сутки читает номер последнего релиза. Данные проекта не отправляются.
// Возвращает { latest, current, newer } или { skipped: причина } или { error }.
export async function updateCheck(project, { force = false } = {}) {
  const kitDir = join(project, ".webuza-starter-kit");
  const current = existsSync(join(kitDir, "VERSION")) ? readFileSync(join(kitDir, "VERSION"), "utf8").trim() : "0.0.0";
  const config = readConfig(join(kitDir, "config"));
  if (config.update_check === "off") return { skipped: "off", current };
  if (!force && existsSync(join(project, ".starter-kit-source"))) return { skipped: "source", current };
  if (process.env.WEBUZA_NO_NETWORK === "1") return { skipped: "env", current };
  const cachePath = join(kitDir, "local", "update-check.json");
  const today = new Date().toISOString().slice(0, 10);
  let cache = null;
  try { cache = JSON.parse(readFileSync(cachePath, "utf8")); } catch { /* нет кэша */ }
  let latest = cache?.latest;
  if (force || cache?.checked !== today || !latest) {
    try {
      const res = await fetch(process.env.WEBUZA_UPDATE_URL || UPDATE_URL, {
        headers: { "User-Agent": "webuza-starter-kit", Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(3000),
      });
      if (!res.ok) return { error: `HTTP ${res.status}`, current };
      const tag = String((await res.json()).tag_name ?? "");
      latest = tag.replace(/^v/, "").replace(/-[a-z]+$/, "");
      if (!/^\d+\.\d+\.\d+$/.test(latest)) return { error: `tag ${tag}`, current };
      mkdirSync(dirname(cachePath), { recursive: true });
      writeFileSync(cachePath, JSON.stringify({ checked: today, latest }) + "\n");
    } catch (e) {
      return { error: e.name === "TimeoutError" ? "timeout" : e.message, current };
    }
  }
  return { latest, current, newer: newer(latest, current) };
}

// ---------- Команды ----------

const scriptDir = dirname(fileURLToPath(import.meta.url));
const defaultProject = () => (basename(scriptDir) === ".webuza-starter-kit" ? dirname(scriptDir) : process.cwd());

function kitLanguage(project) {
  const p = join(project, ".webuza-starter-kit", "LANGUAGE");
  if (existsSync(p)) return readFileSync(p, "utf8").trim();
  return readMemory(join(project, "webuza"))?.language;
}

const rel = (project, p) => slash(relative(project, p)) || ".";
const fmtProblem = (project, p) => `${p.level === "error" ? "✖" : "⚠"} ${p.code} ${rel(project, p.file)}: ${p.msg}`;

function describeSkill(project, e) {
  const where = e.path.startsWith(project) ? rel(project, e.path) : e.path;
  switch (e.kind) {
    case "created": return t(`создана копия ${where}`, `created copy ${where}`);
    case "updated": return t(`обновлена копия ${where}`, `updated copy ${where}`);
    case "replaced": return t(`копия ${where} заменена источником`, `copy ${where} replaced from the source`);
    case "removed": return t(`копия ${where} удалена`, `copy ${where} removed`);
    case "conflict": return t(`правка в копии ${where}: перенесите её в источник webuza/skills/${e.name} или подтвердите замену (skills --replace ${e.name})`,
      `edit in the copy ${where}: move it to the source webuza/skills/${e.name} or confirm replacing it (skills --replace ${e.name})`);
    case "orphan": return t(`источник скилла ${e.name} удалён или не active: копию ${where} убрать только с согласия пользователя (skills --remove ${e.name})`,
      `skill ${e.name} source was removed or is not active: remove the copy ${where} only with the user's consent (skills --remove ${e.name})`);
    case "foreign": return t(`${where} — папка без метки, это не наш скилл, не трогаю: переименуйте скилл ${e.name}`,
      `${where} is a folder without a label, not ours, left as is: rename skill ${e.name}`);
    case "bad-name": return t(`${where}: имя скилла — латиница в нижнем регистре, цифры и дефисы, до 64 знаков, и совпадает с полем name`,
      `${where}: a skill name is lowercase latin letters, digits and hyphens, up to 64 characters, equal to the name field`);
    default: return `${e.kind} ${where}`;
  }
}

function projectSkills(project, opts = {}) {
  return buildSkills({
    source: join(project, "webuza", "skills"), sourceLabel: "webuza/skills",
    targets: [join(project, ".claude", "skills"), join(project, ".agents", "skills")], ...opts,
  });
}

function globalSkills(home, lang, opts = {}) {
  const source = join(home, ".webuza", "skills");
  if (!existsSync(source)) return { events: [], problems: [] };
  const problems = indexGlobalSkills(source, lang, !opts.dryRun);
  const events = buildSkills({ source, sourceLabel: "~/.webuza/skills", targets: [join(home, ".claude", "skills"), join(home, ".agents", "skills")], ...opts });
  return { events, problems };
}

const HOME = () => process.env.WEBUZA_HOME || homedir();

async function cmdStart(project) {
  const out = [];
  const kitVersion = existsSync(join(project, ".webuza-starter-kit", "VERSION")) ? readFileSync(join(project, ".webuza-starter-kit", "VERSION"), "utf8").trim() : "?";
  const root = join(project, "webuza");
  out.push(t(`WebuZa Starter-kit ${kitVersion}: начало сессии.`, `WebuZa Starter-kit ${kitVersion}: session start.`));
  const memory = readMemory(root);
  if (!memory) {
    out.push(t("- Памяти webuza/memory.yaml нет. Если это проект Starter-kit, предложи пользователю START.", "- No webuza/memory.yaml. If this is a Starter-kit project, suggest START to the user."));
  } else if (Number(memory.format) > FORMAT) {
    out.push(t(`- Формат памяти ${memory.format} новее, чем знает эта версия (${FORMAT}). В webuza/ ничего не пишу. Предложи пользователю обновить Starter-kit (ОБНОВИТЬ STARTER KIT).`,
      `- Memory format ${memory.format} is newer than this version knows (${FORMAT}). Nothing is written to webuza/. Suggest UPGRADE KIT to the user.`));
  } else if (Number(memory.format) < FORMAT) {
    out.push(t(`- Формат памяти ${memory.format} старше ${FORMAT}. Предложи пользователю миграцию: только с его согласия и после резервной копии.`,
      `- Memory format ${memory.format} is older than ${FORMAT}. Offer the user a migration: only with consent and after a backup.`));
  } else {
    const changed = writeIndexes(root);
    const { problems } = run(root);
    const errors = problems.filter((p) => p.level === "error");
    out.push(t(`- Индексы: ${changed ? `пересобрано файлов — ${changed}` : "актуальны"}. Карта памяти — webuza/index.md: читай её первой.`,
      `- Indexes: ${changed ? `${changed} files rebuilt` : "up to date"}. Memory map: webuza/index.md, read it first.`));
    if (problems.length) {
      out.push(t(`- Проверка памяти: ошибок ${errors.length}, предупреждений ${problems.length - errors.length}. Файл с ошибкой не попадает в индекс — исправь шапку и запусти index:`,
        `- Memory check: ${errors.length} errors, ${problems.length - errors.length} warnings. A file with an error is left out of the index: fix its header and run index:`));
      for (const p of problems.slice(0, 10)) out.push(`  ${fmtProblem(project, p)}`);
      if (problems.length > 10) out.push(t(`  … и ещё ${problems.length - 10}: node .webuza-starter-kit/webuza.mjs check`, `  … and ${problems.length - 10} more: node .webuza-starter-kit/webuza.mjs check`));
    }
    const events = projectSkills(project);
    const g = globalSkills(HOME(), memory.language);
    const shown = [...events, ...g.events];
    if (shown.length) {
      out.push(t("- Скиллы:", "- Skills:"));
      for (const e of shown) out.push(`  ${describeSkill(project, e)}`);
    }
    for (const p of g.problems) out.push(`  ~/.webuza/skills: ${p.code} ${slash(relative(join(HOME(), ".webuza", "skills"), p.file))}: ${p.msg}`);
    const shadowed = skillLayers(project, HOME());
    if (shadowed.length) out.push(t(`- Скиллы проекта перекрывают глобальные с тем же именем: ${shadowed.join(", ")}.`, `- Project skills override global skills with the same name: ${shadowed.join(", ")}.`));
  }
  const u = await updateCheck(project);
  if (u.newer) out.push(t(`- Вышла новая версия Starter-kit ${u.latest} (у вас ${u.current}). Скажи об этом пользователю один раз. Обновление — командой ОБНОВИТЬ STARTER KIT и только с его согласия.`,
    `- A new Starter-kit version ${u.latest} is out (you have ${u.current}). Tell the user once. Upgrade only with UPGRADE KIT and the user's consent.`));
  console.log(out.join("\n"));
}

function cmdCheck(project, root, json) {
  const { problems } = run(root);
  const all = [...problems];
  if (existsSync(join(project, ".webuza-starter-kit"))) {
    for (const e of projectSkills(project, { dryRun: true }))
      if (["conflict", "orphan", "foreign", "bad-name"].includes(e.kind))
        all.push({ level: "warning", code: `W_SKILL_${e.kind.toUpperCase().replace("-", "_")}`, file: e.path, msg: describeSkill(project, e) });
  }
  if (json) console.log(JSON.stringify(all.map((p) => ({ ...p, file: slash(relative(root, p.file)) }))));
  else {
    for (const p of all) console.log(fmtProblem(project, p));
    const e = all.filter((p) => p.level === "error").length;
    console.log(t(`Формат памяти: ошибок ${e}, предупреждений ${all.length - e}.`, `Memory format: ${e} errors, ${all.length - e} warnings.`));
  }
  return all.some((p) => p.level === "error") ? 1 : 0;
}

function cmdSkills(project, args) {
  const pick = (flag) => new Set(args.flatMap((a, i) => (a === flag && args[i + 1] ? [args[i + 1]] : [])));
  const opts = { replace: pick("--replace"), remove: pick("--remove") };
  const global = args.includes("--global");
  const events = global ? globalSkills(HOME(), kitLanguage(project), opts).events : projectSkills(project, opts);
  for (const e of events) console.log(describeSkill(project, e));
  if (!events.length) console.log(t("Копии скиллов актуальны.", "Skill copies are up to date."));
  return events.some((e) => ["conflict", "bad-name"].includes(e.kind)) ? 1 : 0;
}

export async function cli(argv, project = defaultProject()) {
  setLanguage(kitLanguage(project));
  const [cmd, ...args] = argv;
  const pathArg = args.find((a) => !a.startsWith("--"));
  const root = resolve(pathArg ?? join(project, "webuza"));
  switch (cmd) {
    case "start":
      try { await cmdStart(project); } catch (e) { console.log(`WebuZa Starter-kit: ${e.message}`); }
      return 0;
    case "check":
      return cmdCheck(project, root, args.includes("--json"));
    case "index": {
      const n = writeIndexes(root);
      if (n < 0) { console.log(t("Формат памяти не 1: индексы не собраны. Запустите check.", "Memory format is not 1: indexes not built. Run check.")); return 1; }
      console.log(t(`Индексы собраны, записано файлов: ${n}.`, `Indexes built, files written: ${n}.`));
      return 0;
    }
    case "skills":
      return cmdSkills(project, args);
    case "update-check": {
      const u = await updateCheck(project, { force: true });
      if (u.skipped === "off") console.log(t("Проверка новой версии выключена: update_check=off в .webuza-starter-kit/config.", "New version check is off: update_check=off in .webuza-starter-kit/config."));
      else if (u.error) console.log(t(`Не удалось проверить новую версию: ${u.error}.`, `Could not check for a new version: ${u.error}.`));
      else if (u.newer) console.log(t(`Вышла новая версия ${u.latest} (у вас ${u.current}). Обновление — командой ОБНОВИТЬ STARTER KIT.`, `A new version ${u.latest} is out (you have ${u.current}). Upgrade with UPGRADE KIT.`));
      else if (u.latest) console.log(t(`У вас последняя версия: ${u.current}.`, `You have the latest version: ${u.current}.`));
      else console.log(t("Проверка пропущена.", "Check skipped."));
      return 0;
    }
    default:
      console.error("Usage: node .webuza-starter-kit/webuza.mjs start | check [path] [--json] | index [path] | skills [--global] [--replace <name>] [--remove <name>] | update-check");
      return 2;
  }
}

const isMain = () => { try { return pathToFileURL(realpathSync(process.argv[1])).href === pathToFileURL(realpathSync(fileURLToPath(import.meta.url))).href; } catch { return false; } };
if (process.argv[1] && isMain()) {
  process.exitCode = await cli(process.argv.slice(2));
}
