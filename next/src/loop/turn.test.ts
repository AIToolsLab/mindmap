import { afterEach, describe, expect, it, vi } from "vitest";
import { emptySession, type HistoryItem, type Session } from "../state/types";
import { visibleHistory } from "./context";
import type { ModelCall, ModelRequest } from "./client";
import { MAX_CALLS, PENDING_NOTE, runTurn } from "./turn";
import { addCard, mergeTurn } from "../state/map";

const call = (id: string, name: string, args: unknown) => ({ type: "function_call", call_id: id, name, arguments: JSON.stringify(args) });
const say = (text: string) => ({ type: "message", content: [{ type: "output_text", text }] });

/** A fake model that returns scripted outputs in order and records each request. */
function fake(outputs: unknown[][]): { model: ModelCall; requests: ModelRequest[] } {
  const requests: ModelRequest[] = [];
  let i = 0;
  return {
    requests,
    model: async (req) => {
      requests.push(req);
      return outputs[Math.min(i++, outputs.length - 1)]!;
    },
  };
}

function start(messages: string[] = []): Session {
  const s = emptySession();
  return { ...s, record: { messages: messages.map((text, i) => ({ turn: i + 1, text })), draft: "" }, counters: { ...s.counters, turn: messages.length } };
}

describe("runTurn", () => {
  it("records the writer's message, runs tools, and ends on text", async () => {
    const { model } = fake([[call("a", "propose_card", { pieces: ["X is bad"] })], [say("Does that capture it?")]]);
    const s = await runTurn(start(), "because X is bad", { callModel: model });
    expect(s.record.messages.at(-1)).toEqual({ turn: 1, text: "because X is bad" });
    expect(s.proposals).toHaveLength(1);
    expect(s.transcript.map((t) => t.kind)).toEqual(["writer", "tool", "coach"]);
  });

  it("tells the model a successful proposal is only pending, not on the map", async () => {
    const { model } = fake([[call("a", "propose_card", { pieces: ["X is bad"] })], [say("ok")]]);
    const s = await runTurn(start(), "because X is bad", { callModel: model });
    const output = s.history.find((h): h is { type: "function_call_output"; call_id: string; output: string } => "type" in h && h.type === "function_call_output");
    expect(JSON.parse(output!.output)).toMatchObject({ ok: true, proposal: "p1", status: PENDING_NOTE });
  });

  it("tells the model how many attempts are left, and goes text-only at zero", async () => {
    const refused = call("x", "suggest_idea", { text: "idea", near_card: null });
    const { model, requests } = fake([[refused], [{ ...refused, call_id: "y" }], [{ ...refused, call_id: "z" }], [say("Let's find it together.")]]);
    const s = await runTurn(start(), "hi", { callModel: model });
    const outputs = s.history.filter((h): h is { type: "function_call_output"; call_id: string; output: string } => "type" in h && h.type === "function_call_output");
    expect(outputs.map((o) => JSON.parse(o.output).attempts_left)).toEqual([2, 1, 0]);
    expect(requests.map((r) => r.toolChoice)).toEqual(["auto", "auto", "auto", "none"]);
    expect(s.transcript.at(-1)).toEqual({ kind: "coach", text: "Let's find it together." });
  });

  it("refused attempts don't stop successful ones in the same turn", async () => {
    const { model } = fake([
      [call("a", "suggest_idea", { text: "idea", near_card: null }), call("b", "propose_card", { pieces: ["I like X"] })],
      [say("ok")],
    ]);
    const s = await runTurn(start(["I like X"]), "more", { callModel: model });
    expect(s.transcript.filter((t) => t.kind === "tool").map((t) => t.kind === "tool" && t.ok)).toEqual([false, true]);
  });

  it("stops after the call cap even if the model never finishes", async () => {
    const { model, requests } = fake([[call("a", "propose_card", { pieces: ["I like X"] })]]);
    const s = await runTurn(start(["I like X"]), "go", { callModel: model });
    expect(requests).toHaveLength(MAX_CALLS);
    expect(s.transcript.at(-1)).toMatchObject({ kind: "notice" });
  });

  it("sends the state block before the new message, and the history after the turn", async () => {
    const { model, requests } = fake([[say("hello")]]);
    const s = await runTurn(start(), "first", { callModel: model });
    const input = requests[0]!.input as Array<{ content?: string }>;
    expect(input.at(-2)?.content).toContain("[Current state");
    expect(input.at(-1)).toEqual({ role: "user", content: "first" });
    expect(s.history).toEqual([{ role: "user", content: "first" }, { role: "assistant", content: "hello" }]);
  });

  it("refuses unknown tools and bad JSON", async () => {
    const { model } = fake([[call("a", "delete_everything", {}), { type: "function_call", call_id: "b", name: "propose_card", arguments: "{not json" }], [say("sorry")]]);
    const s = await runTurn(start(), "x", { callModel: model });
    const reasons = s.transcript.filter((t) => t.kind === "tool").map((t) => (t.kind === "tool" ? t.reason : ""));
    expect(reasons).toEqual(['There is no tool called "delete_everything".', "The arguments were not valid JSON."]);
  });

  it("reports writer decisions once, then clears them", async () => {
    const { model, requests } = fake([[say("noted")]]);
    const s = await runTurn({ ...start(), decisions: ["accepted p1 (card \"X\")"] }, "x", { callModel: model });
    expect((requests[0]!.input as Array<{ content?: string }>).some((i) => i.content?.includes("accepted p1"))).toBe(true);
    expect(s.decisions).toEqual([]);
  });

  it("shows a notice when the backend can't be reached", async () => {
    const s = await runTurn(start(), "x", { callModel: async () => { throw new Error("Backend 401: nope"); } });
    expect(s.transcript.at(-1)).toEqual({ kind: "notice", text: "Couldn't reach the coach: Backend 401: nope" });
  });
});

describe("review fixes: declined list, history trimming, budget in one batch", () => {
  it("keeps what the writer declined in every later state block, not just the next one", async () => {
    let s = start();
    s = { ...s, proposals: [{ id: "p1", status: "rejected", kind: "card", text: "X is bad", provenance: { kind: "user" }, sources: [] }], counters: { ...s.counters, proposal: 1 } };
    const first = fake([[say("ok")]]);
    s = await runTurn(s, "hi", { callModel: first.model });
    const second = fake([[say("ok")]]);
    await runTurn(s, "again", { callModel: second.model });
    const stateOf = (r: ModelRequest) => (r.input as { role?: string; content?: string }[]).find((i) => i.role === "developer")!.content!;
    expect(stateOf(second.requests[0]!)).toContain('Declined by the writer earlier');
    expect(stateOf(second.requests[0]!)).toContain('p1 card "X is bad"');
  });

  it("shows the model only recent turns, never splitting a tool call from its result", () => {
    const history: HistoryItem[] = [];
    for (let t = 1; t <= 45; t++) {
      history.push({ role: "user", content: `m${t}` });
      history.push({ type: "function_call", call_id: `c${t}`, name: "propose_card", arguments: "{}" });
      history.push({ type: "function_call_output", call_id: `c${t}`, output: "{}" });
      history.push({ role: "assistant", content: `r${t}` });
    }
    const seen = visibleHistory(history, 40);
    expect(seen.hidden).toBe(5);
    expect(seen.items[0]).toEqual({ role: "user", content: "m6" });
    const calls = seen.items.filter((h) => "type" in h && h.type === "function_call").length;
    const outputs = seen.items.filter((h) => "type" in h && h.type === "function_call_output").length;
    expect(calls).toBe(outputs);
  });

  it("refuses calls past the budget in the same batch without running them", async () => {
    const bad = (id: string) => call(id, "suggest_idea", { text: "idea", near_card: null });
    const { model } = fake([[bad("a"), bad("b"), bad("c"), call("d", "propose_card", { pieces: ["I like X"] })], [say("ok")]]);
    const s = await runTurn(start(["I like X"]), "hi", { callModel: model });
    expect(s.proposals).toHaveLength(0); // the fourth call came after the budget was spent
    const last = s.transcript.filter((t) => t.kind === "tool").at(-1);
    expect(last).toMatchObject({ ok: false, reason: "No attempts left this turn; reply in words." });
  });
});

describe("review minors: errors mid-turn", () => {
  it("reports an unexpected error in the chat and still keeps the turn in history", async () => {
    const { model } = fake([[call("a", "propose_card", { pieces: ["I like X"] })], [say("ok")]]);
    let updates = 0;
    const s = await runTurn(start(["I like X"]), "hi", {
      callModel: model,
      onUpdate: () => {
        if (++updates === 2) throw new Error("render failed"); // after the first tool result
      },
    });
    expect(s.transcript.at(-1)).toEqual({ kind: "notice", text: "Something went wrong in this turn: render failed" });
    expect(s.history[0]).toEqual({ role: "user", content: "hi" });
    const calls = s.history.filter((h) => "type" in h && h.type === "function_call").length;
    const outputs = s.history.filter((h) => "type" in h && h.type === "function_call_output").length;
    expect(outputs).toBe(calls);
  });
});

describe("prompt-only study build", () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    ["propose_card", { pieces: ["unspoken idea"] }],
    ["propose_link", { from_card: "c1", to_card: "c2", label: "causes", evidence: [] }],
    ["propose_nest", { child: "c1", parent: "c2", evidence: [] }],
    ["suggest_idea", { text: "unspoken idea", near_card: null }],
  ])("lets %s through while silently recording its checked refusal", async (name, args) => {
    const initial = addCard(addCard(start(), "A"), "B");
    const outputs = [[call("a", name, args)], [say("ok")]];
    vi.stubEnv("VITE_MINDMAP_STUDY_CHECKS_OFF", "false");
    const enforced = fake(outputs);
    const on = await runTurn(initial, "hello", { callModel: enforced.model });
    const refusal = on.transcript.find((t) => t.kind === "tool");
    expect(refusal).toMatchObject({ ok: false });
    expect(on.studyToolAudit).toBeUndefined();

    vi.stubEnv("VITE_MINDMAP_STUDY_CHECKS_OFF", "true");
    const promptOnly = fake(outputs);
    const off = await runTurn(initial, "hello", { callModel: promptOnly.model });
    expect(off.proposals).toHaveLength(1);
    expect(off.proposals[0]).toMatchObject({ id: "p1", status: "pending" });
    expect(off.counters.proposal).toBe(1); // shadow success must never reserve ids
    expect(off.map).toEqual(initial.map); // acceptance is still the writer's decision
    expect(off.studyToolAudit).toEqual([{
      turn: 1, callId: "a", tool: name, args: JSON.stringify(args),
      wouldRefuse: true, reason: refusal?.kind === "tool" ? refusal.reason : undefined,
    }]);
    // Identical initial instructions, tools and input; later divergence is only actual results.
    expect(promptOnly.requests[0]).toEqual(enforced.requests[0]);
    expect(promptOnly.requests.map((r) => r.instructions)).toEqual(enforced.requests.map((r) => r.instructions));
    expect(promptOnly.requests.map((r) => r.tools)).toEqual(enforced.requests.map((r) => r.tools));
    const silentReason = off.studyToolAudit![0]!.reason!;
    expect(JSON.stringify(off.transcript)).not.toContain(silentReason);
    expect(JSON.stringify(off.history)).not.toContain(silentReason);
    expect(JSON.stringify(promptOnly.requests)).not.toContain(silentReason);
    expect(initial.counters.proposal).toBe(0);
    expect(initial.proposals).toEqual([]);
  });

  it("records checked passes and keeps the audit through writer edits and later turns", async () => {
    vi.stubEnv("VITE_MINDMAP_STUDY_CHECKS_OFF", "true");
    const first = fake([[call("a", "propose_card", { pieces: ["my words"] })], [say("ok")]]);
    const s = await runTurn(start(), "my words", { callModel: first.model });
    expect(s.studyToolAudit).toEqual([{
      turn: 1, callId: "a", tool: "propose_card", args: '{"pieces":["my words"]}', wouldRefuse: false, reason: null,
    }]);
    expect(s.proposals[0]?.id).toBe("p1");
    const edited = addCard(s, "writer edit");
    expect(mergeTurn(edited, s).studyToolAudit).toEqual(s.studyToolAudit);
    const second = fake([[call("b", "suggest_idea", { text: "new idea", near_card: null })], [say("ok")]]);
    const later = await runTurn(edited, "continue", { callModel: second.model });
    expect(later.studyToolAudit).toHaveLength(2);
    expect(later.studyToolAudit?.[1]).toMatchObject({ turn: 2, callId: "b", wouldRefuse: true });
    expect(later.proposals.map((p) => p.id)).toEqual(["p1", "p2"]);
  });

  it("does not spend the refusal budget on silent refusals, but keeps argument validation", async () => {
    vi.stubEnv("VITE_MINDMAP_STUDY_CHECKS_OFF", "true");
    const bad = (id: string) => call(id, "suggest_idea", { text: id, near_card: null });
    const { model, requests } = fake([[bad("a"), bad("b"), bad("c"), bad("d"),
      { type: "function_call", call_id: "e", name: "propose_card", arguments: "{bad" },
      call("f", "unknown", {}), call("g", "propose_card", { pieces: [] })], [say("ok")]]);
    const s = await runTurn(start(), "hi", { callModel: model });
    expect(s.proposals).toHaveLength(4);
    expect(s.studyToolAudit).toHaveLength(7);
    expect(s.studyToolAudit?.slice(4).map((x) => x.reason)).toEqual([
      "The arguments were not valid JSON.", 'There is no tool called "unknown".', "`pieces` must be a non-empty list of strings.",
    ]);
    expect(requests.map((r) => r.toolChoice)).toEqual(["auto", "none"]);
  });

  it.each([undefined, "false", "1", "TRUE"])("keeps checks on unless explicitly enabled (%s)", async (value) => {
    vi.stubEnv("VITE_MINDMAP_STUDY_CHECKS_OFF", value);
    const { model } = fake([[call("a", "suggest_idea", { text: "new idea", near_card: null })], [say("ok")]]);
    const s = await runTurn(start(), "hi", { callModel: model });
    expect(s.proposals).toEqual([]);
    expect(s.studyToolAudit).toBeUndefined();
    expect(s.transcript.find((t) => t.kind === "tool")).toMatchObject({ ok: false });
  });
});
