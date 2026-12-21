// Lints lint/fixtures.jsx and prints which rule fired on which case.
// Usage: npm run lint-check   (writes results/lint-check.txt)
import { ESLint } from "eslint";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);
const require = createRequire(import.meta.url);
const version = (p) => require(p + "/package.json").version;

const file = path.join(here, "fixtures.jsx");
const source = readFileSync(file, "utf8");
const eslint = new ESLint({
  overrideConfigFile: path.join(here, "eslint.config.mjs"),
  cwd: here,
});
const [result] = await eslint.lintFiles([file]);

// Map each message to the fixture component that contains its line.
const lines = source.split("\n");
const names = lines
  .map((l, i) => [i + 1, (l.match(/^export function (\w+)/) || [])[1]])
  .filter(([, n]) => n);
const owner = (line) => names.filter(([n]) => n <= line).pop()?.[1];

const out = [
  `eslint ${version("eslint")} | eslint-plugin-react-hooks ${version("eslint-plugin-react-hooks")}`,
  "rules: react-hooks/exhaustive-deps = warn, react-hooks/refs = error",
  "",
];
for (const [, name] of names) {
  const hits = result.messages.filter((m) => owner(m.line) === name);
  out.push(`${hits.length ? "REPORTED" : "clean   "} ${name}`);
  for (const m of hits)
    out.push(
      `           line ${m.line}: ${m.ruleId}: ${m.message.split("\n")[0].slice(0, 160)}`,
    );
}
console.log(out.join("\n"));
writeFileSync(
  path.join(root, "results", "lint-check.txt"),
  out.join("\n") + "\n",
);
