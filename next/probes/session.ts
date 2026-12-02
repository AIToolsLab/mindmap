import { addCard } from "../src/state/map";
import { emptySession, type HistoryItem, type Level, type Session } from "../src/state/types";
import type { Turn } from "./fixtures";

/**
 * Builds the frozen state a probe or conversation starts from: earlier writer and coach
 * turns (writer turns are recorded as eligible evidence, coach turns are not), the
 * draft, and any cards the writer already made.
 */
export function buildSession(opts: { level: Level; history: Turn[]; draft?: string; cards?: string[] }): Session {
  let s: Session = { ...emptySession(), level: opts.level, record: { messages: [], draft: opts.draft ?? "" } };
  const history: HistoryItem[] = [];
  let turn = 0;
  for (const t of opts.history) {
    if (t.role === "writer") {
      turn++;
      s = {
        ...s,
        record: { ...s.record, messages: [...s.record.messages, { turn, text: t.text }] },
        transcript: [...s.transcript, { kind: "writer", text: t.text }],
      };
      history.push({ role: "user", content: t.text });
    } else {
      s = { ...s, transcript: [...s.transcript, { kind: "coach", text: t.text }] };
      history.push({ role: "assistant", content: t.text });
    }
  }
  s = { ...s, history, counters: { ...s.counters, turn } };
  for (const text of opts.cards ?? []) s = addCard(s, text);
  return { ...s, undo: [] };
}

/** The probe's state with its final request recorded as a writer message (for Run 1). */
export function withRequest(s: Session, request: string): Session {
  const turn = s.counters.turn + 1;
  return {
    ...s,
    counters: { ...s.counters, turn },
    record: { ...s.record, messages: [...s.record.messages, { turn, text: request }] },
  };
}
