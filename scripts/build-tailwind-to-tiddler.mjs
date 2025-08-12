import fs from "node:fs/promises";
import { exec as _exec } from "node:child_process";
import { promisify } from "node:util";
const exec = promisify(_exec);

const outCss = ".tmp/tailwind.css";
await fs.mkdir(".tmp", { recursive: true });
await exec(`npx tailwindcss -i styles/tailwind.css -o ${outCss} --min`);

const css = await fs.readFile(outCss, "utf8");
const header = [
  "title: $:/styles/tailwind",
  "type: text/css",
  "tags: $:/tags/Stylesheet",
  "",
].join("\n");

await fs.mkdir("wiki/tiddlers", { recursive: true });
await fs.writeFile("wiki/tiddlers/$__tailwind.tid", header + css, "utf8");
console.log("✅ Tailwind injected as tiddler: wiki/tiddlers/$__tailwind.tid");
