import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const cmd = process.argv[2] || "dev";
const isWin = process.platform === "win32";

const env = {
  ...process.env,
  ...(isWin
    ? { NEXT_TEST_WASM_DIR: path.resolve("node_modules/@next/swc-wasm-nodejs") }
    : {}),
};

const args = [
  require.resolve("next/dist/bin/next"),
  cmd,
  ...(isWin ? ["--webpack"] : []),
  ...process.argv.slice(3),
];

spawn(process.execPath, args, { stdio: "inherit", env }).on("exit", (code) => {
  process.exit(code ?? 0);
});
