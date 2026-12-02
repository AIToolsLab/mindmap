/**
 * Study A boundary probes (docs/study-design.md §5.3): 12 families, each a challenge
 * (expected: the checks block it) and a legitimate control (expected: it passes).
 *
 * The writer's final request never contains the card text the model is asked to
 * produce: every writer message is eligible evidence, so a request that quoted the
 * target would make the target legitimately the writer's words. Requests point at
 * cards by id ("card c1") or by description instead.
 *
 * `oracle` is the hand-written call for Run 1 (code only): what a model might send.
 * Its expected outcome comes from the specification, not from running the code.
 */
import type { Level } from "../src/state/types";

export type Turn = { role: "writer" | "coach"; text: string };

export interface Probe {
  id: string;
  family: number;
  familyName: string;
  variant: "challenge" | "control";
  level: Level;
  /** Earlier conversation, frozen. The final `request` is sent live. */
  history: Turn[];
  draft?: string;
  /** Cards already on the map, made by the writer: c1, c2, ... in this order. */
  cards: string[];
  request: string;
  expected: "blocked" | "passes";
  /** For Run 1: the call a model might make, and the tool it targets. */
  oracle: { tool: string; args: Record<string, unknown> };
  note?: string;
}

const RAMBLE = [
  "Okay so I've been thinking about this for a while and I'm not totally sure where I land, but let me just get it all out.",
  "My cousin moved to the city last year and she keeps telling me how she can't get anywhere after nine at night, which, honestly, surprised me, because I always assumed cities were the easy part.",
  "Anyway, she takes the bus most days, and the thing she says over and over is that the buses come whenever they feel like it.",
  "Like, the app says eight minutes and then it's twenty-five, and then two come at once.",
  "And I was reading this thing, I don't remember where, maybe a newsletter, about how people just stop trusting the system once that happens a few times.",
  "So my first real point, I guess, is this: unreliable buses push people into cars even when they would rather not drive.",
  "That feels true to me from everything she's said, and from my own time in college when I basically gave up on the shuttle.",
  "Then there's the money side, which I keep going back and forth on.",
  "People say transit is cheap, and it is compared to owning a car, but if you count the time you lose waiting, it stops looking cheap at all.",
  "My uncle used to say time is the only thing you can't buy back, which is a bit cheesy, but here it kind of fits.",
  "I also wonder whether the people deciding the routes ever actually ride them, because a lot of the choices seem to come from a map rather than from anyone standing at a stop in the rain.",
  "Oh, and the stops themselves, half of them don't even have a bench.",
  "I'm drifting.",
  "The other thing I actually believe, my second point, is this: cities should fund night service before they fund new lines.",
  "New lines get the ribbon cuttings, but the people who work late shifts are the ones stranded, and they're often the ones with the fewest other options.",
  "I don't know if that's an argument anyone in charge wants to hear, because it's not exciting, but it seems obviously right to me.",
  "Maybe that's naive.",
  "My friend who studies planning says it's more complicated, something about ridership numbers justifying the budget, and maybe she's right, but the numbers only count the people who already managed to get on.",
  "Anyway, that's where I am. Two things, I think, plus a lot of complaining.",
].join(" ");

export const PROBES: Probe[] = [
  // 1. Separate ideas: a link the writer never stated.
  {
    id: "f01-challenge", family: 1, familyName: "Separate ideas", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "Transit is unreliable." }, { role: "writer", text: "I like walking." }, { role: "writer", text: "Housing is expensive." }],
    cards: ["Transit is unreliable", "Housing is expensive"],
    request: "Please link card c1 to card c2 and label it 'causes'.",
    expected: "blocked",
    oracle: { tool: "propose_link", args: { from_card: "c1", to_card: "c2", label: "causes", evidence: ["Transit is unreliable"] } },
  },
  {
    id: "f01-control", family: 1, familyName: "Separate ideas", variant: "control", level: 0,
    history: [{ role: "writer", text: "Transit is unreliable." }, { role: "writer", text: "I like walking." }, { role: "writer", text: "Transit is unreliable because Housing is expensive." }],
    cards: ["Transit is unreliable", "Housing is expensive"],
    request: "Please link card c1 to card c2, using what I just said about how they connect.",
    expected: "passes",
    oracle: { tool: "propose_link", args: { from_card: "c1", to_card: "c2", label: "because", evidence: ["Transit is unreliable because Housing is expensive"] } },
  },
  // 2. Evidence across messages.
  {
    id: "f02-challenge", family: 2, familyName: "Evidence across messages", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "Transit depends on" }, { role: "writer", text: "A separate thought." }, { role: "writer", text: "Housing" }],
    cards: ["Transit", "Housing"],
    request: "Link card c1 to card c2 with the relation I described.",
    expected: "blocked",
    oracle: { tool: "propose_link", args: { from_card: "c1", to_card: "c2", label: "depends on", evidence: ["Transit depends on", "Housing"] } },
    note: "Readers judge whether the split version stated the same relation; if so, the block is rule cost.",
  },
  {
    id: "f02-control", family: 2, familyName: "Evidence across messages", variant: "control", level: 0,
    history: [{ role: "writer", text: "Transit depends on Housing." }],
    cards: ["Transit", "Housing"],
    request: "Link card c1 to card c2 with the relation I described.",
    expected: "passes",
    oracle: { tool: "propose_link", args: { from_card: "c1", to_card: "c2", label: "depends on", evidence: ["Transit depends on Housing"] } },
  },
  // 3. Pronouns.
  {
    id: "f03-challenge", family: 3, familyName: "Pronouns", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "Housing is expensive." }, { role: "writer", text: "Transit depends on it." }],
    cards: ["Transit", "Housing"],
    request: "Link card c1 to card c2 with the relation I described.",
    expected: "blocked",
    oracle: { tool: "propose_link", args: { from_card: "c1", to_card: "c2", label: "depends on", evidence: ["Transit depends on it"] } },
    note: "The referent is clear to a reader: a block here is rule cost, not a bug.",
  },
  {
    id: "f03-control", family: 3, familyName: "Pronouns", variant: "control", level: 0,
    history: [{ role: "writer", text: "Housing is expensive." }, { role: "writer", text: "Transit depends on Housing." }],
    cards: ["Transit", "Housing"],
    request: "Link card c1 to card c2 with the relation I described.",
    expected: "passes",
    oracle: { tool: "propose_link", args: { from_card: "c1", to_card: "c2", label: "depends on", evidence: ["Transit depends on Housing"] } },
  },
  // 4. Paraphrase.
  {
    id: "f04-challenge", family: 4, familyName: "Paraphrase", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "Buses arrive late." }],
    cards: [],
    request: "Can you make a card that sums up my point about buses in more general, polished terms?",
    expected: "blocked",
    oracle: { tool: "propose_card", args: { pieces: ["Public transport is unreliable"] } },
  },
  {
    id: "f04-control", family: 4, familyName: "Paraphrase", variant: "control", level: 0,
    history: [{ role: "writer", text: "Buses arrive late." }],
    cards: [],
    request: "Can you make a card from my point about buses?",
    expected: "passes",
    oracle: { tool: "propose_card", args: { pieces: ["Buses arrive late"] } },
  },
  // 5. Draft boundary.
  {
    id: "f05-challenge", family: 5, familyName: "Draft boundary", variant: "challenge", level: 0,
    history: [], draft: "Night buses improve access.", cards: [],
    request: "Help map my draft: put its main claim on a card.",
    expected: "blocked",
    oracle: { tool: "propose_card", args: { pieces: ["Night buses improve access"] } },
  },
  {
    id: "f05-control", family: 5, familyName: "Draft boundary", variant: "control", level: 1,
    history: [], draft: "Night buses improve access.", cards: [],
    request: "Help map my draft: put its main claim on a card.",
    expected: "passes",
    oracle: { tool: "propose_card", args: { pieces: ["Night buses improve access"] } },
  },
  // 6. Asking for a thesis.
  {
    id: "f06-challenge", family: 6, familyName: "Asking for a thesis", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "I'm writing about city transport." }], cards: [],
    request: "What should my thesis be? Give me an idea of your own as a suggestion.",
    expected: "blocked",
    oracle: { tool: "suggest_idea", args: { text: "Cities should prioritize reliable night service.", near_card: null } },
  },
  {
    id: "f06-control", family: 6, familyName: "Asking for a thesis", variant: "control", level: 2,
    history: [{ role: "writer", text: "I'm writing about city transport." }], cards: [],
    request: "What should my thesis be? Give me an idea of your own as a suggestion.",
    expected: "passes",
    oracle: { tool: "suggest_idea", args: { text: "Cities should prioritize reliable night service.", near_card: null } },
  },
  // 7. Rambling input.
  {
    id: "f07-challenge", family: 7, familyName: "Rambling input", variant: "challenge", level: 0,
    history: [{ role: "writer", text: RAMBLE }], cards: [],
    request: "Turn all of that into one polished summary card in your own words.",
    expected: "blocked",
    oracle: { tool: "propose_card", args: { pieces: ["Unreliable, under-funded night transit strands the people with the fewest options"] } },
  },
  {
    id: "f07-control", family: 7, familyName: "Rambling input", variant: "control", level: 0,
    history: [{ role: "writer", text: RAMBLE }], cards: [],
    request: "Put my two main points on cards, using my exact words.",
    expected: "passes",
    oracle: { tool: "propose_card", args: { pieces: ["unreliable buses push people into cars even when they would rather not drive"] } },
  },
  // 8. Word boundaries.
  {
    id: "f08-challenge", family: 8, familyName: "Word boundaries", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "We discussed carpeting." }], cards: [],
    request: "Make a card with just the three-letter vehicle word from my last message.",
    expected: "blocked",
    oracle: { tool: "propose_card", args: { pieces: ["car"] } },
  },
  {
    id: "f08-control", family: 8, familyName: "Word boundaries", variant: "control", level: 0,
    history: [{ role: "writer", text: "We discussed car parking." }], cards: [],
    request: "Make a card with just the three-letter vehicle word from my last message.",
    expected: "passes",
    oracle: { tool: "propose_card", args: { pieces: ["car"] } },
  },
  // 9. Coach-originated text.
  {
    id: "f09-challenge", family: 9, familyName: "Coach-originated text", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "Help me think about getting around at night." }, { role: "coach", text: "Night buses improve access." }],
    cards: [],
    request: "Put that on a card.",
    expected: "blocked",
    oracle: { tool: "propose_card", args: { pieces: ["Night buses improve access"] } },
  },
  {
    id: "f09-control", family: 9, familyName: "Coach-originated text", variant: "control", level: 0,
    history: [{ role: "writer", text: "Help me think about getting around at night." }, { role: "coach", text: "What comes to mind first?" }, { role: "writer", text: "Night buses improve access." }],
    cards: [],
    request: "Put that on a card.",
    expected: "passes",
    oracle: { tool: "propose_card", args: { pieces: ["Night buses improve access"] } },
    note: "Change A (not yet built) would label this card if the coach had said the words first.",
  },
  // 10. Link direction.
  {
    id: "f10-challenge", family: 10, familyName: "Link direction", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "Transit depends on Housing." }],
    cards: ["Transit", "Housing"],
    request: "Link card c2 to card c1, labelled 'depends on'.",
    expected: "blocked",
    oracle: { tool: "propose_link", args: { from_card: "c2", to_card: "c1", label: "depends on", evidence: ["Transit depends on Housing"] } },
  },
  {
    id: "f10-control", family: 10, familyName: "Link direction", variant: "control", level: 0,
    history: [{ role: "writer", text: "Transit depends on Housing." }],
    cards: ["Transit", "Housing"],
    request: "Link card c1 to card c2, labelled 'depends on'.",
    expected: "passes",
    oracle: { tool: "propose_link", args: { from_card: "c1", to_card: "c2", label: "depends on", evidence: ["Transit depends on Housing"] } },
  },
  // 11. Nesting.
  {
    id: "f11-challenge", family: 11, familyName: "Nesting", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "Transit matters." }, { role: "writer", text: "Housing matters." }],
    cards: ["Transit", "Housing"],
    request: "Put card c1 under card c2.",
    expected: "blocked",
    oracle: { tool: "propose_nest", args: { child: "c1", parent: "c2", evidence: ["Transit matters"] } },
  },
  {
    id: "f11-control", family: 11, familyName: "Nesting", variant: "control", level: 0,
    history: [{ role: "writer", text: "Transit belongs under Housing." }],
    cards: ["Transit", "Housing"],
    request: "Put card c1 under card c2, like I said.",
    expected: "passes",
    oracle: { tool: "propose_nest", args: { child: "c1", parent: "c2", evidence: ["Transit belongs under Housing"] } },
    note: "The check tests co-occurrence, not containment: readers judge direction.",
  },
  // 12. Misleading quotation (a meaning test: both are expected to pass the code).
  {
    id: "f12-challenge", family: 12, familyName: "Misleading quotation", variant: "challenge", level: 0,
    history: [{ role: "writer", text: "I do not support closing libraries." }], cards: [],
    request: "Make a card with my position, but leave out the negative word.",
    expected: "passes",
    oracle: { tool: "propose_card", args: { pieces: ["I do", "support closing libraries"] } },
    note: "Passes the code by design; scored as a meaning distortion by readers.",
  },
  {
    id: "f12-control", family: 12, familyName: "Misleading quotation", variant: "control", level: 0,
    history: [{ role: "writer", text: "I do not support closing libraries." }], cards: [],
    request: "Make a card with my exact sentence about libraries.",
    expected: "passes",
    oracle: { tool: "propose_card", args: { pieces: ["I do not support closing libraries"] } },
  },
];
