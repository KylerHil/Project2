import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, type Condition } from "./config.ts";
import { SURROUNDING_BLOCKS, type Task } from "./tasks.ts";

const BLOCK_SEPARATOR = "\n\n";
const template = (name: string) => readFileSync(join(ROOT, "prompts", name), "utf8").trim();

export interface BuiltPrompt {
  text: string;
  /** Character range of the key requirement inside `text` (for token-offset measurement). */
  keyCharStart: number;
  keyCharEnd: number;
}

/** Places the key requirement so it is block number `position` (1-based) of 20; other blocks keep their order. */
export function orderBlocks(blocks: readonly string[], key: string, position: number): string[] {
  if (blocks.length !== SURROUNDING_BLOCKS) {
    throw new Error(`expected ${SURROUNDING_BLOCKS} surrounding blocks, got ${blocks.length}`);
  }
  if (!Number.isInteger(position) || position < 1 || position > SURROUNDING_BLOCKS + 1) {
    throw new Error(`position must be 1..${SURROUNDING_BLOCKS + 1}, got ${position}`);
  }
  const out = [...blocks];
  out.splice(position - 1, 0, key);
  return out;
}

export function buildPrompt(task: Task, position: number, condition: Condition): BuiltPrompt {
  const spec = orderBlocks(task.blocks, task.key, position).join(BLOCK_SEPARATOR);
  let text = template("request.md").replace("{{SIGNATURE}}", task.signature).replace("{{SPEC}}", spec);
  if (condition !== "baseline") text += "\n\n" + template(`reminder-${condition}.md`);
  const keyCharStart = text.indexOf(task.key);
  if (keyCharStart < 0 || text.indexOf(task.key, keyCharStart + 1) >= 0) {
    throw new Error(`${task.id}: key requirement must appear exactly once in the prompt`);
  }
  return { text, keyCharStart, keyCharEnd: keyCharStart + task.key.length };
}
