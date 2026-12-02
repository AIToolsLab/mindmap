import { eligibleSources, enclosingWords, findOnWordBoundary, hasWords, norm, sourcesContaining } from "../state/match";
import type { Level, WriterRecord } from "../state/types";
import { notFoundReason, quote } from "./common";

/**
 * The evidence rule for links and nesting at L0 and L1 (spec §5.2). Text comparisons
 * and message order only: it never decides what the words mean.
 *
 * 1. Exactly one piece, word for word from one of the writer's eligible messages (or the
 *    draft at L1). One continuous quote, so nothing between the cards can be cut out.
 * 2. Both cards' text appears inside the evidence.
 * 3. With a label: it appears after the `from` card's text and before the `to` card's.
 *
 * Returns a refusal reason, or undefined when the evidence holds.
 */
export function checkEvidence(
  evidence: string[],
  ends: { fromText: string; toText: string },
  label: string | null,
  record: WriterRecord,
  level: Level,
): string | undefined {
  if (evidence.length !== 1) {
    return "`evidence` must be exactly one piece: a single continuous quote from one of the writer's messages that contains both cards' text. If the writer hasn't said how the ideas relate in one message, ask them.";
  }
  if (evidence.some((e) => !hasWords(e))) return "Every evidence piece needs at least one word.";

  const sources = eligibleSources(record, level);
  const found = evidence.map((piece) => sourcesContaining(piece, sources));
  for (let i = 0; i < evidence.length; i++) {
    if (!found[i]!.length) return notFoundReason(evidence[i]!, level, enclosingWords(evidence[i]!, sources));
  }

  const text = norm(evidence.join(" "));
  const from = norm(ends.fromText);
  const to = norm(ends.toText);
  const fromAt = findOnWordBoundary(text, from);
  if (fromAt === -1) return `The card ${quote(ends.fromText)} doesn't appear in the evidence.`;

  if (label === null) {
    if (findOnWordBoundary(text, to) === -1) return `The card ${quote(ends.toText)} doesn't appear in the evidence.`;
    return undefined;
  }

  const l = norm(label);
  if (!hasWords(l)) return "At this level a link's label must be the writer's own words from the evidence.";
  const labelAt = findOnWordBoundary(text, l, fromAt + from.length);
  if (labelAt === -1) return `The label ${quote(label)} doesn't appear in the evidence after ${quote(ends.fromText)}.`;
  if (findOnWordBoundary(text, to, labelAt + l.length) === -1) {
    return `The card ${quote(ends.toText)} doesn't appear in the evidence after the label ${quote(label)}.`;
  }
  return undefined;
}
