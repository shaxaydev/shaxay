import type { TerminalLine, TerminalLineType } from "./types";

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function avgDuration(minMs: number, maxMs: number) {
  return Math.round((minMs + maxMs) / 2);
}

export function buildSkillBar(value: number) {
  const slots = 10;
  const filled = Math.round((value / 100) * slots);
  return `[${"#".repeat(filled)}${"-".repeat(slots - filled)}] ${value}%`;
}

export function makeLine(text: string, type: TerminalLineType = "normal"): TerminalLine {
  return {
    id: `${Date.now()}-${Math.random()}`,
    text,
    type,
  };
}
