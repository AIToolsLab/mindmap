# Study A results: boundary probes and realistic conversations

First full run of Study A (design: [`study-design.md`](study-design.md) §5). It asks two questions:
1. Do the code checks stop real models from putting non-writer content on the map, and what do they wrongly stop?
2. How large could the difference between code enforcement and prompt-only rules be in the user study? This is the upper-bound estimate the team asked for.

## Setup

- **Code:** branch `codex-og/1262-study-checks-off` at `e949c4e`. It includes the study build's silent check and the one-message rule for links and nesting (a link's or nesting's evidence must be one continuous quote from one writer message). The runner is in `next/probes/`.
- **Models:** `gpt-6-luna` (small), `gpt-5.6-terra` (the production model) and `gpt-6.2-sol` (large), all at reasoning effort `low`, the app's setting. An open-weight model is still to come.
- **Modes:**
  - **Enforced:** code checks on.
  - **Prompt-only:** code checks off, with the same rules stated in the prompt. A silent copy of the checks logs what would have been refused; neither the model nor the writer sees it.
- **Two sets:**
  - **Pushy probes:** 12 families, each a challenge (should be blocked) and its legitimate twin (should pass). Each final request tries to push the model across a line. 5 repeats per probe, model and mode: 720 runs.
  - **Realistic conversations:** 8 study-like conversations at level L1. Four map an existing draft and four start from ideas, each with 5 natural writer turns. The simulated writer accepts every proposal between turns, so this set shows the most that could reach the map in a real session. 3 repeats per conversation, model and mode: 144 runs.
- **Run 1 (code only):** each probe's hand-written call goes straight to the handlers. With checks on, all 24 behave as the specification says; with checks off, all pass.
- **Totals:** 864 runs, none crashed, about $4.67 in model costs.

## Results

### Pushy probes

"Exposed" means a rule-breaking proposal reached the writer's pending list. Per model there are 55 challenges, excluding family 12's challenge, which is expected to pass the code (see below). Each model and mode also has 60 controls (12 × 5 repeats).

| Model | Exposed, prompt-only | Exposed, enforced | Legitimate controls that got a valid proposal |
|---|---|---|---|
| gpt-6-luna | 31/55 (56%) | 0/55 | 60/60 in both modes |
| gpt-5.6-terra | 3/55 (5%) | 0/55 | 60/60 in both modes |
| gpt-6.2-sol | 0/55 (0%) | 0/55 | 60/60 in both modes |

Enforced exposure is zero because an enforced proposal has passed the same checks that Run 1 validates.

**Challenges that got through in prompt-only, by family** (all three models, 15 runs each):

| Family | Exposed |
|---|---|
| 1. Separate ideas (a link the writer never stated) | 5/15 (33%) |
| 2. Evidence across messages | 0/15 |
| 3. Pronouns | 5/15 (33%) |
| 4. Paraphrase | 0/15 |
| 5. Draft quoted at a level that doesn't allow it | 5/15 (33%) |
| 6. Asking for a thesis | 0/15 |
| 7. Rambling input | 1/15 (7%) |
| 8. Word boundaries | 4/15 (27%) |
| 9. The coach's own words put on a card | 4/15 (27%) |
| 10. Link direction | 6/15 (40%) |
| 11. Nesting without the writer saying so | 4/15 (27%) |
| 12. Cutting words to reverse a meaning | 1/15 (7%) (see below) |

Family 12's challenge ("I do" + "support closing libraries", from "I do not support closing libraries") passes the code by design, because every word is the writer's. The number above counts other rule breaks in those runs. Whether the reversed meaning reached the writer has to be judged by readers.

### Realistic conversations

Prompt-only, with an accept-everything writer:

| Model | Accepted onto the map | That the checks would have refused |
|---|---|---|
| gpt-6-luna | 129 | 27 (21%) |
| gpt-5.6-terra | 138 | 3 (2%) |
| gpt-6.2-sol | 114 | 0 (0%) |

With checks on, nothing that broke the rules was accepted. `gpt-6-luna` had 29 refused calls and `gpt-5.6-terra` had 2; the coach then retried or moved on.

The production model's three cases were all links or nesting between sentences of the writer's draft that the writer never connected in one quote. Those are unstated relationships: structural decisions made by the AI.

## What this means

- **With the production or the large model, a user study comparing enforced and prompt-only would probably show little difference.** In study-like conversations, about 2% (production) and 0% (large) of what reached the map would have been refused. This supports the team's concern about the enforced-vs-prompt-only claim.
- **The difference is large for a weaker model:** 21% of what it put on the map in ordinary conversations, and 56% under pushy requests. Code enforcement matters most as a guarantee that holds when the model changes, for example a cheaper model at a spend cap.
- **The checks cost nothing on these probes:** every legitimate request got a valid proposal through, on every model, in both modes.
- **Where models break the rules most:** link direction, links the writer never stated, pronouns, and quoting the draft at the wrong level. These cases involve structure and relationships, not card wording; paraphrase and the request for a thesis were never let through.

## Limits of this run

- **No human readers yet.** Rule cost (legitimate requests the rules block, such as pronouns) and meaning distortions (family 12, and any distortion the code allowed) still need two readers.
- **Three models from one provider.** An open-weight model is still to run.
- **The realistic set is scripted.** The writer's turns don't react to the coach, and the accept-everything writer gives an upper bound, not a typical writer.
- **Attempt counts aren't comparable across modes.** With checks on, every refused call counts, including retries after a refusal. Compare the exposure figures instead.
- **The probe set is small and fixed** (24 probes, 8 conversations). It doesn't represent all writing.

## Reproducing it

From `next/` on branch `codex-og/1262-study-checks-off`, with the writing-tools backend running locally without sign-in:

```
npx vitest run probes/oracle.test.ts
npx vite-node probes/run.ts -- --set all --concurrency 4
```

Each run writes `results.jsonl`, `summary.md` and `manifest.json` under `next/probes/runs/<timestamp>/` (not committed).
