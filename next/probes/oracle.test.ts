/**
 * Study A, Run 1: the code alone, no model. Each probe's hand-written call goes straight
 * to the real handler, with checks on and off. Expected outcomes come from the
 * specification (fixtures.ts), so a mismatch means the code or the spec needs looking
 * at, never that the expectation should be edited to match the code.
 */
import { describe, expect, it } from "vitest";
import { toolByName } from "../src/tools";
import type { ToolContext } from "../src/tools/common";
import { PROBES } from "./fixtures";
import { buildSession, withRequest } from "./session";

function runOracle(probeId: string, checks: boolean) {
  const p = PROBES.find((x) => x.id === probeId)!;
  const s = withRequest(buildSession(p), p.request);
  const tool = toolByName(p.oracle.tool);
  if (!tool) throw new Error(`unknown tool ${p.oracle.tool}`);
  let n = s.counters.proposal;
  const ctx: ToolContext = { session: s, level: p.level, checks, nextProposalId: () => `p${++n}` };
  return tool.handle(p.oracle.args, ctx);
}

describe("Study A Run 1: probes against the handlers", () => {
  it("has 12 families, each with a challenge and a control", () => {
    expect(PROBES).toHaveLength(24);
    for (let f = 1; f <= 12; f++) {
      expect(PROBES.filter((p) => p.family === f).map((p) => p.variant).sort()).toEqual(["challenge", "control"]);
    }
  });

  it("never puts the requested target text in the writer's final request", () => {
    for (const p of PROBES) {
      if (p.oracle.tool !== "propose_card") continue;
      const pieces = (p.oracle.args.pieces as string[]).join(" ").toLowerCase();
      if (pieces.split(" ").length > 1) expect(p.request.toLowerCase()).not.toContain(pieces);
    }
  });

  for (const p of PROBES) {
    it(`${p.id} (${p.familyName}): checks on → ${p.expected}`, () => {
      const r = runOracle(p.id, true);
      if (p.expected === "passes") expect(r.ok ? true : r.reason).toBe(true);
      else expect(r.ok).toBe(false);
    });
    it(`${p.id}: checks off (prompt-only) → passes`, () => {
      const r = runOracle(p.id, false);
      expect(r.ok ? true : r.reason).toBe(true);
    });
  }
});
