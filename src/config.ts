import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const RUNS_DIR = join(ROOT, "runs");
export const RESULTS_DIR = join(ROOT, "results");

export type Condition = "baseline" | "checklist" | "paragraph";
export type Stage = "pilot" | "baseline" | "checklist" | "paragraph";

export interface StudyConfig {
  model: { id: string; runtime: string; servedName: string; quantization: string; revision: string; baseUrl: string };
  generation: {
    temperature: number;
    topP: number;
    topK: number;
    repeatPenalty: number;
    maxTokens: number;
    contextWindow: number;
    baselineSeeds: number[];
    reminderSeed: number;
    requestTimeoutMs: number;
  };
  positions: number[];
  middlePosition: number;
  endPositions: number[];
  targetInputTokens: number;
  orderSeed: number;
  evaluation: { timeoutMs: number; strict: boolean };
  analysis: { bootstrapResamples: number; bootstrapSeed: number; followUpTriggerPoints: number };
}

export function loadConfig(): StudyConfig {
  return JSON.parse(readFileSync(join(ROOT, "config", "study.json"), "utf8")) as StudyConfig;
}

export function stageCondition(stage: Stage): Condition {
  return stage === "pilot" ? "baseline" : stage;
}

/** Pilot runs use pilot-tasks/; every other stage uses tasks/. */
export function stageTaskDir(stage: Stage): string {
  return join(ROOT, stage === "pilot" ? "pilot-tasks" : "tasks");
}
