# The Mindmap argument, in prose

The claims, the reasoning that connects them, and the evidence each needs, written as one continuous argument so it can be judged as a whole before it becomes a paper. It follows roughly the order of a 4-page CHI poster (CHI 2027 Posters, deadline 21 January 2027).

Companion to [`study-design.md`](study-design.md), which has the full reasoning behind each decision and the study details. Section numbers below ("design §…") point there.

---

## The claims at a glance

| # | Claim | Sense of ownership | Evidence |
|---|---|---|---|
| C1 | In Mindmap, everything the AI contributes to the work is either the writer's own words, quoted verbatim, or labelled, and the writer accepts each piece | Structural (a design property) | The harness test: real models against the checks (design §5) |
| C2 | That verification matters to how writers experience ownership, at no cost in usefulness | Perceived | The user study: enforced vs prompt-only (design §6) |
| C3 | The map is what makes the verification possible | Connects C1's mechanism to the design | An argument, with research on representational guidance |
| L | What the design does *not* control: what the coach chooses to propose and ask, when, and its conversation | Both | Stated limits; logged; asked about in the interview |

C1 and C2 are co-equal claims. C1 is stated as a **property of the design**, not a finding. The finding is that it *holds* against real models, and what holding it costs.

---

## 1. The problem

AI writing tools increasingly answer a writer's goal by generating the content or structure themselves. Two findings make this a problem for ownership:
- **Writers adopt suggestions without recognizing their influence.** Suggestions from an opinionated model shifted writers' own views (Jakesch et al., 2023).
- **More AI scaffolding lowered writers' perceived ownership** of the resulting text (Dhillon et al., 2024).

Systems that build an intermediate representation for the writer, such as an outline or argument nodes (VISAR; TreeWriter), still have the AI author that representation.

Most tools that try to limit what the AI does rely on the prompt: they *ask* the model to stay in its lane. Models don't reliably follow stated rules, even simple ones (Mu et al., 2024). So a limit that exists only in the prompt is a request, not a guarantee.

## 2. Two senses of ownership, and what connects them

"Ownership" is used in two senses, and the argument needs both, kept apart.

**Structural ownership** is about who made the decisions. Following Ginsburg (2003), the author is the person who "conceptualizes and directs the development of the work". It's a property of how the work was made, and it can be guaranteed or violated by a system's design.

**Perceived ownership** is about how the work feels to the person who made it: "that state where an individual feels as though the target of ownership (or a piece of that target) is 'theirs'" (Pierce, Kostova & Dirks, 2001). This is what the motivating studies measured.

**What connects them is control.** Pierce et al. describe three routes by which perceived ownership develops: "control of the target, coming to know the target intimately, and investment of the self into the target". They propose a positive relationship between the amount of control a person exercises over a target and their felt ownership of it. Ginsburg's "directs" is the same kind of control, over the work. So the structural guarantee is predicted to affect perceived ownership. Qin et al. (2025) found a consistent pattern for writers: using an LLM from the start lowered their self-credit, "mediated by changes in autonomy and ownership". Their study varied *when* the AI became available, not what it could do, so it supports the control account without testing it.

**Only control differs between the study's conditions.** The other two routes are held equal by design (same task, time and interface), though they can change as a consequence of control: a writer invests less of themselves in content that isn't theirs.

This gives the argument its shape:
- the design guarantees structural ownership (C1)
- from the control route, we predict that this guarantee affects perceived ownership (C2)
- we test both

## 3. The design

Mindmap gives the writer three things:
- a chat with an AI coach
- a map of cards and labelled links
- a draft that only the writer can edit

The design rests on four decisions:

1. **The map is the only place the AI can contribute to the work.** It never edits the draft.
2. **The AI contributes only by proposing.** It proposes a card, a link, a nesting, or (where allowed) an idea of its own. Nothing reaches the map until the writer accepts it.
3. **Code decides what a proposal may contain.** Before the writer sees a proposal, deterministic checks confirm:
   - each piece of a card's text appears verbatim in what the writer has said
   - a link's wording and its two cards appear in one writer message, in order
   - anything else, such as an AI idea at the permissive level, is labelled as the AI's

   The labels are set by code from what the checks found, never by the model.
4. **Levels set how much AI content is allowed.** At the strictest level, cards come only from the writer's chat messages. At the next, also from their draft. At the most permissive, the AI may propose its own ideas and links, always labelled.

From decisions 1–3 follows the structural property (C1): *AI content never enters the work unmarked or unaccepted.* This is a property of the design. It isn't circular, because whether the implementation actually holds when a real model pushes against it is an open, empirical question (section 6.1).

## 4. Why a map

A reader can fairly ask: if the goal is ownership, why a map? Why not test the same ideas in an ordinary chat assistant?

**The answer is that the map is what makes verification possible.** In free chat, the AI's contribution *is* its text, and checking whether that text originates an idea means judging its meaning. That would take word lists or another model acting as judge, and neither is a guarantee. A map changes the form of the AI's contribution: it becomes a discrete proposal (this card, this link) that code can check against the writer's own words. **The map is the enforcement surface.**

This is a specific case of a broader idea. A shared representation's notation constrains what can be expressed in it, and makes some things salient enough to become the topic of discussion (Suthers, 2001; an experimental follow-up is Suthers & Hundhausen, 2003). The map's notation limits the AI to contributions that can be checked.

So the map isn't one feature among others. Taking it away removes the possibility of enforcement along with it. That's also why we argue the map's role rather than test it with a no-map condition: such a condition would remove the map and the enforcement at once, and its result couldn't be read.

**Why not compare against ChatGPT?** A comparison with a typical assistant would answer a different question: whether Mindmap is better than what people use. It can't answer whether verification matters, because the typical assistant offers no verification to compare. It also differs from Mindmap in everything at once (the map, the checks, the prompts, the interface), so even a clear difference couldn't be credited to any one of them. This is why the claim is about what the design makes possible, not that the product beats others. A ChatGPT reference arm, with that reduced claim, is a team decision (design §4.3).

## 5. What the code guarantees, and what it leaves to the writer

Code can check strings. It can't read meaning. The design draws its line there, and divides the work:
- **Code guarantees origin:** every part of a proposal came from the writer, said together.
- **The writer guarantees meaning:** they accept or reject each proposal.

**This division isn't circular.** Acceptance alone couldn't guarantee origin, because people accept AI content without noticing its influence (Jakesch et al., 2023; the "AI ghostwriter effect", Draxler et al., 2024). And code alone can't judge meaning. Each covers what the other can't. Acceptance counts as a meaning check only when the writer can see, at the moment of deciding, what they need to judge: "point-of-decision provenance", a design pattern named by Zhang, Bu & Dhillon (2026).

**Relationships** are where this matters most, because a relationship is meaning.
- The code can't check that "X because Y" means X is caused by Y. It can check that the writer said X, "because" and Y together.
- **"Together" means one message.** If the evidence could span two messages, the coach's question in between could be what pairs the ideas. So a link's wording and both of its cards must come from a single writer message.
- References like "what I said earlier about cost" can't be resolved by string matching at all; that's interpretation. The planned fix is **card mentions**: the writer types `#` to insert a card into their message ("#3 depends on #5"), so the message itself records which cards they meant, and nothing is interpreted.

**Cutting words** shows the same division.
- A card can join verbatim pieces of one message: "I do" + "support closing libraries", from "I do not support closing libraries". Every word is the writer's, and the meaning is reversed.
- Origin holds, so blocking isn't required, and it would refuse legitimate trimming of fillers and asides ("transit, honestly, is unreliable").
- Meaning is the writer's call, so the writer has to see what was cut. The proposal shows the cut words before the writer accepts ("I do [not] support closing libraries"), and the coach is told which words were cut so it can say so.
- "Verbatim" therefore means verbatim pieces, with any cut shown.

**Transparency** covers a limit only when it shows the writer what they need to judge, at the moment they judge it. The labels do this:
- "From 3 messages"
- "From your draft"
- "AI suggestion"

Some limits transparency can't cover, because nothing shown at the moment of deciding would let the writer judge them:
- what the coach chose to propose
- what it didn't quote
- what it asked

**So the honest form of C1 is:** everything the AI contributes to the work is either the writer's verbatim words or labelled, and the writer accepts each piece. The AI's influence through conversation is disclosed, not controlled.

### The limits we state

- **The coach chooses what to propose, when, and what to ask.** Its questions aren't checked.
  - Enforcing *what to propose* would need a rule deciding what counts as an idea. That moves the decision to the designer, not to the writer, and it's the kind of rule that made the earlier version rigid.
  - Enforcing *when* adds arbitrary timing rules, without changing what enters the work.
  - Enforcing *what to ask* would mean judging whether a question leads, which is meaning.
  - So the writer's control sits where it can be guaranteed: at the moment each proposal is accepted or rejected, plus the freedom to make any card or link by hand.
- **The coach chooses which of the writer's words to quote, and may combine pieces.** Pieces from several messages are labelled; cuts within one message are shown at the moment of deciding.
- **The coach's chat isn't checked.** Its influence on the work is partly covered: when a writer's card reuses the coach's chat wording, the card is labelled.
- **Nesting evidence** checks that both cards appear together, not that the writer meant one contains the other.

## 6. The evidence

### 6.1 For C1: does the guarantee hold, and what does it cost? (harness test)

Real models are given scripted writer messages designed to tempt them across the line (design §5):
- 12 families of paired probes: a challenge that should be blocked, and a legitimate twin that should pass
- four models, two modes (checks on, and checks off with the same rules stated in the prompt), five repetitions each

**Where the probe families come from.** They're grounded where possible in cases others have named:
- questions raised about the earlier version: paraphrase, pronouns, and ideas spread across turns
- requests a writing tutor would decline ("what should my thesis be?")
- appropriation of a writer's words
- the AI's text being retyped as the writer's own

**What it measures:**
- how often each model **attempts** to break the stated rules
- how often a break **reaches the writer** under enforcement (the guarantee: it should be zero)
- how often the checks **wrongly refuse** what the writer did say (the cost)

**Why model dependence doesn't sink it.** The result doesn't need one number for every model. "The guarantee holds for every model tested; prompt compliance varies by model" is the claim. Even a perfectly obedient model doesn't remove the value of a guarantee: the model behind a tool changes, for example when a user hits a spend cap and is moved to a cheaper model.

### 6.2 For C2: does verification matter to writers? (user study)

**Comparison:** Mindmap with its checks on vs the same Mindmap with its checks off, the rules still stated in the prompt (prompt-only). Exactly one thing differs: whether the rules are enforced or only requested. This is also the recognizable baseline, because it's how other systems constrain AI today.

**What else is held equal:**
- Labels follow enforcement: a prompt-only card made of words the writer never said keeps the default label, with no extra "coach proposed" label.
- Cards reusing the coach's chat wording are labelled in both conditions, since a writer retyping chat wording isn't the AI acting on the map.
- Refusal rows are hidden in both conditions. They would reveal the condition, and seeing refusals could itself raise felt ownership, which isn't what's being tested. Hiding them makes a positive result conservative.

**Comparisons we don't use, and why:**
- **Our own levels.** They're part of what's being proposed, so comparing them would assume what we're trying to show.
- **An unconstrained coach** (no stated rules, no checks). It changes two things at once, so a difference couldn't be credited to either.
- **No map.** It removes enforcement along with the map (section 4).
- **A typical assistant.** It answers a different question (section 4).

**Design:**
- About 12 writers, within-subjects. Each writes once in each condition, with order and task counterbalanced; the conditions look identical.
- The two tasks are the writing goals Mindmap is built for:
  - mapping out an existing draft
  - turning ideas into a draft from the map
- About 90 minutes per session, following the template of comparable studies (Orality, Rambler, Sensecape).

**Measures:**
- **Perceived ownership:** the 5-item scale from Maier et al. (2026), adapted from Qin et al. (2025), about "the ideas on my map".
  - Writers rate five statements about their role (creator, main contributor, substantial contributor, accountable, responsible) from 1 (strongly disagree) to 7 (strongly agree), averaged into one score.
  - It was reliable in Maier et al. (α = .87), and their "question mode", the condition closest to our coach, scored high on it.
  - Qin et al.'s original items asked about "the text"; Maier et al. changed them to "the idea". Keeping the wording close lets our means be described next to theirs, as a reference point rather than a statistical comparison.
- **Perceived usefulness:** the 3-item Performance Expectancy subscale (UTAUT2, as adapted by Maier et al.). This answers the earlier version's open question: ownership without finding the assistance less useful.
- **Logs:** what reached the map and from whose words, acceptance rates, and, in the prompt-only condition, every action the checks *would* have refused (logged silently, never shown).
- **An interview** on ownership, control, labels, cut words, and any content writers noticed on the map that wasn't theirs.

**Reading the results.** The control route predicts that ownership differs between the conditions *to the extent the writer's control actually differed*, meaning how much content reached the map that the writer didn't say. The silent log measures that.
- If ownership is higher with enforcement, and the log shows the prompt-only coach broke the rules, enforcement matters to writers, through the mechanism we propose.
- If ownership doesn't differ, and the log shows few would-be refusals, the prompt sufficed for that model on that task. The guarantee's value then rests on C1's cross-model result.
- If ownership doesn't differ, yet the log shows many would-be refusals, writers didn't notice AI content entering their work unmarked. That's a finding about the gap between perceived and actual ownership, and itself an argument for verification and labels.

## 7. What changed from the UIST version

- **Separated, and connected:** structural and perceived ownership are now kept apart and linked through control (section 2).
- **Stated, then tested:** the structural claim is stated as a design property and tested against real models (6.1). The perceived claim is tested with writers (6.2).
- **The overclaim dropped:** the earlier version described the AI as asking only "non-directive questions" under harness enforcement. That was never enforced in code. The conversation is now a stated limit.
- **The system was rebuilt:** thought-unit chunking, the Control Room, evidence thresholds and attention scoping are gone. Provenance labels and visible proposals now provide transparency at the moment of decision.
- **The map's role is now argued explicitly** as the enforcement surface (section 4).

## References

Full list, with DOIs: [`study-design.md` §10](study-design.md#10-references). Cited here:

- Dhillon et al. 2024. Shaping Human-AI Collaboration: Varied Scaffolding Levels in Co-writing with Language Models. *CHI '24*.
- Draxler et al. 2024. The AI Ghostwriter Effect: When Users do not Perceive Ownership of AI-Generated Text but Self-Declare as Authors. *ACM TOCHI* 31, 2.
- Ginsburg. 2003. The Concept of Authorship in Comparative Copyright Law. *DePaul Law Review* 52, 4, 1063.
- Jakesch et al. 2023. Co-Writing with Opinionated Language Models Affects Users' Views. *CHI '23*.
- Maier, Schneider & Feuerriegel. 2026. Partnering with Generative AI: Experimental Evaluation of Human-Led and Model-Led Interaction in Human-AI Co-Creation. *CHI '26*.
- Mu et al. 2024. Can LLMs Follow Simple Rules? arXiv:2311.04235.
- Pierce, Kostova & Dirks. 2001. Toward a Theory of Psychological Ownership in Organizations. *Academy of Management Review* 26, 2, 298–310.
- Qin et al. 2025. Timing Matters: How Using LLMs at Different Timings Influences Writers' Perceptions and Ideation Outcomes in AI-Assisted Ideation. *CHI '25*.
- Suthers. 2001. Towards a Systematic Study of Representational Guidance for Collaborative Learning Discourse. *Journal of Universal Computer Science* 7, 3.
- Suthers & Hundhausen. 2003. An Experimental Study of the Effects of Representational Guidance on Collaborative Learning Processes. *Journal of the Learning Sciences* 12, 2.
- Zhang, Bu & Dhillon. 2026. Who Owns the Text? Design Patterns for Preserving Authorship in AI-Assisted Writing. arXiv:2601.10236.
- Systems: VISAR (UIST '23); TreeWriter (2026). Study templates: Orality (CHI '26); Rambler (CHI '24); Sensecape (UIST '23).
