#!/usr/bin/env node
// Checks every command against the rules in CONTRIBUTING.md. No dependencies: run with `node scripts/validate.mjs`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SKILLS = join(ROOT, "skills");
const MAX_BYTES = 6 * 1024;
const CATEGORIES = ["git", "quality", "refactor", "upkeep"];
// Tier key → label used in the README's Safety column.
const TIERS = {
  "read-only": "read-only",
  scoped: "scoped edit",
  broad: "broad edit",
  git: "git",
};

const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);

/** Parses the flat frontmatter these files use: `key: value` lines, plus one level of nesting. */
function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  const data = {};
  let parent = null;
  for (const line of match[1].split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const nested = line.match(/^ {2}([\w-]+):\s*(.*)$/);
    const top = line.match(/^([\w-]+):\s*(.*)$/);
    if (nested && parent) data[parent][nested[1]] = scalar(nested[2]);
    else if (top && top[2] === "") data[(parent = top[1])] = {};
    else if (top) {
      parent = null;
      data[top[1]] = scalar(top[2]);
    } else return null;
  }
  return data;
}

function scalar(raw) {
  const value = raw.replace(/\s+#.*$/, "").trim();
  if (value.startsWith('"')) return JSON.parse(value);
  if (value === "true" || value === "false") return value === "true";
  return value;
}

const readme = readFileSync(join(ROOT, "README.md"), "utf8");
const readmeRows = new Map(
  [...readme.matchAll(/^\| `\/([\w-]+)`\s*\|.*\|\s*([\w -]+?)\s*\|$/gm)].map(
    (m) => [m[1], m[2]],
  ),
);

const names = readdirSync(SKILLS).filter((entry) =>
  statSync(join(SKILLS, entry)).isDirectory(),
);
if (names.length === 0) fail("skills/", "no commands found");

for (const name of names) {
  const dir = join(SKILLS, name);
  const where = `skills/${name}`;
  const skillPath = join(dir, "SKILL.md");
  if (!existsSync(skillPath)) {
    fail(where, "missing SKILL.md");
    continue;
  }

  const text = readFileSync(skillPath, "utf8");
  const bytes = Buffer.byteLength(text);
  if (bytes > MAX_BYTES)
    fail(where, `SKILL.md is ${bytes} bytes; keep it under ${MAX_BYTES}`);

  const fm = parseFrontmatter(text);
  if (!fm) {
    fail(where, "SKILL.md needs a frontmatter block this script can read");
    continue;
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name))
    fail(where, "folder name must be kebab-case");
  if (fm.name !== name)
    fail(where, `name is "${fm.name}" but the folder is "${name}"`);
  if (typeof fm.description !== "string" || !fm.description.trim())
    fail(where, "description is missing");
  if (fm["disable-model-invocation"] !== true)
    fail(where, "set disable-model-invocation: true");

  const meta = fm.metadata ?? {};
  if (!meta.title) fail(where, "metadata.title is missing");
  if (!CATEGORIES.includes(meta.category))
    fail(where, `metadata.category must be one of ${CATEGORIES.join(", ")}`);
  if (!(meta.safety in TIERS))
    fail(
      where,
      `metadata.safety must be one of ${Object.keys(TIERS).join(", ")}`,
    );

  const headings = [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  const order = ["Steps", "Safety", "Output"].map((h) => headings.indexOf(h));
  if (order.includes(-1))
    fail(where, "needs ## Steps, ## Safety and ## Output sections");
  else if (!(order[0] < order[1] && order[1] < order[2]))
    fail(where, "sections must run Steps → Safety → Output");

  const openai = join(dir, "agents", "openai.yaml");
  if (
    !existsSync(openai) ||
    !/allow_implicit_invocation:\s*false/.test(readFileSync(openai, "utf8"))
  ) {
    fail(
      where,
      "agents/openai.yaml must set allow_implicit_invocation: false (copy it from another command)",
    );
  }

  const row = readmeRows.get(name);
  if (!row) fail(where, "add a row for it to the README command table");
  else if (meta.safety in TIERS && row !== TIERS[meta.safety]) {
    fail(
      where,
      `README lists safety "${row}" but metadata.safety is "${meta.safety}" ("${TIERS[meta.safety]}")`,
    );
  }
}

for (const row of readmeRows.keys()) {
  if (!names.includes(row))
    fail("README.md", `lists /${row}, but skills/${row} doesn't exist`);
}

if (errors.length) {
  console.error(
    `${errors.length} problem${errors.length === 1 ? "" : "s"}:\n${errors.map((e) => `  - ${e}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(`All ${names.length} commands pass.`);
