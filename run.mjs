// Bundles each experiment three ways and runs it in real Chromium:
//   dev+strict  development build, app wrapped in <StrictMode>
//   dev         development build, no <StrictMode>
//   prod        production build, no <StrictMode>
// Usage: npm run all            (everything, writes results/run-chromium.txt)
//        npm run all r03        (one experiment, prints only)
import { build } from "esbuild";
import { chromium } from "playwright";
import { readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(root, "experiments");
const only = process.argv[2];
const files = readdirSync(dir)
  .filter((f) => /^r\d\d-.*\.jsx$/.test(f) && (!only || f.startsWith(only)))
  .sort();
const runTypes = !only || "r22-typescript.tsx".startsWith(only);
if (!files.length && !runTypes) {
  console.error("No experiment matches " + only);
  process.exit(1);
}

const conditions = [
  { name: "dev + StrictMode", env: "development", strict: true },
  { name: "dev, no StrictMode", env: "development", strict: false },
  { name: "production build", env: "production", strict: false },
];
const browser = await chromium.launch();
const version = (p) =>
  createRequire(import.meta.url)(p + "/package.json").version;
const out = [
  `react ${version("react")} | react-dom ${version("react-dom")} | playwright ${version("playwright")} | Chromium ${browser.version()}`,
];
const say = (s) => {
  out.push(s);
  console.log(s);
};
console.log(out[0]);
let failed = false;

for (const f of files) {
  say(`\n==================== ${f} ====================`);
  for (const c of conditions) {
    const res = await build({
      entryPoints: [path.join(dir, f)],
      bundle: true,
      write: false,
      format: "iife",
      jsx: "automatic",
      minify: c.env === "production",
      logLevel: "error",
      define: { "process.env.NODE_ENV": JSON.stringify(c.env) },
    });
    const page = await browser.newPage({
      viewport: { width: 800, height: 600 },
    });
    const consoleLines = [];
    page.on("console", (m) => {
      if (["error", "warning"].includes(m.type()))
        consoleLines.push(
          m.type() + ": " + m.text().replace(/\s+/g, " ").slice(0, 320),
        );
    });
    page.on("pageerror", (e) => consoleLines.push("pageerror: " + e.message));
    await page.setContent("<!doctype html><html><body></body></html>");
    await page.evaluate((s) => {
      window.__STRICT = s;
    }, c.strict);
    say(`\n--- ${c.name}`);
    try {
      await page.addScriptTag({ content: res.outputFiles[0].text });
      const lines = await page.evaluate(() =>
        Promise.race([
          window.__done,
          new Promise((_, rej) =>
            setTimeout(() => rej(new Error("timed out after 20s")), 20000),
          ),
        ]),
      );
      for (const l of lines) say("  " + l);
    } catch (e) {
      failed = true;
      say("  FAILED: " + e.message);
    }
    if (!consoleLines.length) say("  [console] none");
    for (const l of [...new Set(consoleLines)]) say("  [console] " + l);
    await page.close();
  }
}
await browser.close();

if (runTypes) {
  const ts = (await import("typescript")).default;
  const typed = [
    path.join(root, "examples", "ItemsImplicit.tsx"),
    path.join(root, "examples", "ItemsBraces.tsx"),
    path.join(root, "examples", "ItemsCleanup.tsx"),
    path.join(dir, "r22-typescript.tsx"),
  ];
  const program = ts.createProgram(typed, {
    strict: true,
    noEmit: true,
    jsx: ts.JsxEmit.ReactJSX,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    lib: ["lib.es2022.d.ts", "lib.dom.d.ts"],
    types: [],
  });
  const diags = ts.getPreEmitDiagnostics(program);
  say(
    `\n==================== TypeScript (r22 and examples/Items*.tsx) ====================`,
  );
  say(
    `\n--- typescript ${ts.version}, @types/react ${version("@types/react")}, strict`,
  );
  for (const file of typed) {
    const sf = program.getSourceFile(file);
    const mine = diags.filter((d) => d.file === sf);
    say(
      `  ${mine.length ? "ERROR" : "ok   "} ${path.relative(root, file).split(path.sep).join("/")}`,
    );
    for (const d of mine) {
      const { line } = sf.getLineAndCharacterOfPosition(d.start);
      say(`         line ${line + 1}: ${sf.text.split("\n")[line].trim()}`);
      say(
        `         TS${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`,
      );
    }
  }
  const typedNorm = typed.map((f) => f.replace(/\\/g, "/"));
  const other = diags.filter(
    (d) => !typedNorm.includes(d.file?.fileName?.replace(/\\/g, "/")),
  );
  if (other.length) {
    failed = true;
    say(
      "  FAILED: " + ts.flattenDiagnosticMessageText(other[0].messageText, " "),
    );
  }
}
if (!only)
  writeFileSync(
    path.join(root, "results", "run-chromium.txt"),
    out.join("\n") + "\n",
  );
process.exit(failed ? 1 : 0);
