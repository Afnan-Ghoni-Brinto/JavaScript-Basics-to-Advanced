import { readdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const ignored = new Set([".git", "node_modules"]);
const files = [];

async function collectJavaScript(directory) {
    const entries = await readdir(directory, { withFileTypes: true });

    for (const entry of entries) {
        if (ignored.has(entry.name)) continue;

        const path = join(directory, entry.name);
        if (entry.isDirectory()) {
            await collectJavaScript(path);
        } else if (entry.isFile() && entry.name.endsWith(".js")) {
            files.push(path);
        }
    }
}

await collectJavaScript(process.cwd());
files.sort();

let failed = 0;
for (const file of files) {
    const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    if (result.status === 0) {
        console.log(`PASS ${file}`);
    } else {
        failed++;
        console.error(`FAIL ${file}`);
        if (result.stderr) console.error(result.stderr.trim());
    }
}

console.log(`\nChecked ${files.length} JavaScript file(s); ${failed} syntax error(s).`);
if (failed > 0) process.exitCode = 1;
