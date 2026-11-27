import { spawn } from "node:child_process";
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./config.ts";
import type { Task } from "./tasks.ts";

const TSC = join(ROOT, "node_modules", ".bin", "tsc");

export interface SuiteResult {
  pass: boolean;
  passed: number;
  failed: number;
  timedOut: boolean;
  output: string;
}

export interface EvalResult {
  compiled: boolean;
  compileOutput: string;
  general: SuiteResult | null;
  key: SuiteResult | null;
}

interface ProcResult {
  code: number | null;
  timedOut: boolean;
  output: string;
}

function run(cmd: string, args: string[], cwd: string, timeoutMs: number): Promise<ProcResult> {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd, detached: true, env: { PATH: process.env.PATH ?? "", NODE_ENV: "test" } });
    let output = "";
    child.stdout.on("data", (d) => (output += d));
    child.stderr.on("data", (d) => (output += d));
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      try {
        process.kill(-child.pid!, "SIGKILL");
      } catch {}
    }, timeoutMs);
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code, timedOut, output: output.slice(-20_000) });
    });
  });
}

/** Network off; writes allowed only inside the run directory. */
function sandboxProfile(runDir: string): string {
  return `(version 1)(allow default)(deny network*)(deny file-write* (require-not (require-any (subpath "${runDir}") (literal "/dev/null") (literal "/dev/dtracehelper"))))`;
}

function tsconfig(strict: boolean) {
  return {
    compilerOptions: {
      target: "es2023",
      module: "nodenext",
      moduleResolution: "nodenext",
      strict,
      rewriteRelativeImportExtensions: true,
      outDir: "dist",
      rootDir: ".",
      noEmitOnError: true,
      skipLibCheck: true,
      types: ["node"],
    },
    include: ["*.ts"],
  };
}

function parseTap(output: string): { passed: number; failed: number } {
  const num = (label: string) => Number(output.match(new RegExp(`^# ${label} (\\d+)`, "m"))?.[1] ?? 0);
  return { passed: num("pass"), failed: num("fail") };
}

/**
 * Fresh working directory per evaluation: solution.ts + the task's test files, type-checked with the
 * pinned tsc, then each suite run separately under node --test in the sandbox with a hard timeout.
 */
export async function evaluate(
  task: Task,
  solutionSource: string,
  runDir: string,
  opts: { timeoutMs: number; strict: boolean },
): Promise<EvalResult> {
  rmSync(runDir, { recursive: true, force: true });
  mkdirSync(runDir, { recursive: true });
  writeFileSync(join(runDir, "solution.ts"), solutionSource);
  copyFileSync(task.testFiles.general, join(runDir, "general.test.ts"));
  copyFileSync(task.testFiles.key, join(runDir, "key.test.ts"));
  // Tests take their *types* from the reference (type-only imports, erased at runtime) so a model that
  // does not export its interfaces is not failed for that; only the function comes from solution.ts.
  copyFileSync(task.referencePath, join(runDir, "reference.ts"));
  writeFileSync(join(runDir, "package.json"), JSON.stringify({ type: "module" }));
  writeFileSync(join(runDir, "tsconfig.json"), JSON.stringify(tsconfig(opts.strict), null, 2));

  const tsc = await run(TSC, ["-p", "tsconfig.json"], runDir, 60_000);
  if (tsc.code !== 0 || tsc.timedOut) {
    return { compiled: false, compileOutput: tsc.output, general: null, key: null };
  }

  const suite = async (name: "general" | "key"): Promise<SuiteResult> => {
    const r = await run(
      "sandbox-exec",
      ["-p", sandboxProfile(runDir), process.execPath, "--test", "--test-reporter=tap", `dist/${name}.test.js`],
      runDir,
      opts.timeoutMs,
    );
    const { passed, failed } = parseTap(r.output);
    return { pass: r.code === 0 && !r.timedOut && failed === 0 && passed > 0, passed, failed, timedOut: r.timedOut, output: r.output };
  };
  return { compiled: true, compileOutput: tsc.output, general: await suite("general"), key: await suite("key") };
}
