# IRB proposal: decisions and changes

This goes with the filled-in proposal, [irb-proposal.md](irb-proposal.md). Part 1 lists what the team needs to decide. Part 2 lists every change (C1–C25): what it was, what it is now, and why.

The changes only fill gaps. The levels, the conditions and the procedure are unchanged. Text in [brackets] in the proposal is waiting on a team decision.

---

## Part 1: Decisions for the team

1. **L0: does the app need to change?** Not for the IRB. The new L0 wording describes how the app works today, so the study can run as is (C4). Changing L0 to work only when the writer asks is optional, and would need a system change.
2. **Topic: who picks it?** (C12) **Leaning: one topic set by the team, or a choice from a short list of team-chosen topics. Team to decide between the two.**
   - **One topic:** the easiest to control and compare.
   - **A short list:** gives some choice, which may help engagement, and is still controlled.
   - **Ruled out (proposed): participants bring their own topic.** It would raise engagement and effort, which is how the app is meant to be used, but:
     - Topics may get personal. The risk section assumes they won't, and everything typed goes to OpenAI.
     - People who care about their topic may rate ownership high at every level, which hides differences between levels.
     - Choosing a topic takes time out of the session.
3. **Draft at the start of Part 1** (C25). **Leaning: add about 5 minutes of writing alone, without the coach, before Part 1. Team to confirm.**
   - **The problem:** L1 differs from L0 only once there is draft text to quote. A writer who gets L1 in Part 1 starts with an empty draft, so for them L1 acts much like L0.
   - **The fix:** writing alone first gives every writer a draft before any level starts.
   - **The cost:** about 5 minutes; the main-study session goes from about 80 to about 85 minutes.
   - **The other options:** accept the problem, or have writers bring a short draft of their own, which runs into the same risks as bringing their own topic.
4. **Data kept after the study** (C16). The consent form's optional box keeps log data beyond the IRB approval. Decide whether to keep the option, what "log data" covers, and how long it's kept.
5. **Study title** (C19).
   - The proposed title follows the new claim.
   - Participants see the consent form's title, and the study deliberately doesn't tell them how the parts differ. A title that names the hypothesis could shape their ratings.
   - Option: use the proposed title for the protocol, and a neutral one on the consent form, such as "How writers work with an AI writing coach".
6. **Contact email** (C19).
7. **Incentive amount** (C14).
8. **Is the pilot interview required for pilot participants, or optional?** (C11)
9. **The experience multiple-choice questions** (C22).
10. **Keep or drop the Flower & Hayes "planning" framing** (C1). If dropped, also drop "during planning" from the title.

---

## Part 2: Changes

### 1.1 Goals
- **C1 · Addition (optional):** the goal now says the coach is limited "while a writer is planning (working out their ideas and how they connect…; Flower & Hayes, 1981)". Flower & Hayes divide writing into three processes: planning, translating (turning ideas into sentences) and reviewing. Mindmap limits the AI during planning. This ties the goal to the new claim, "constraining AI contributions in specific parts of the writing process". It can be deleted without affecting anything else.
- **C2 · Addition:** "…and how helpful they find the coach." The claim includes "while still finding the AI helpful".

### 1.2 Research Questions
- **C3 · Addition:** RQ3 (Helpfulness): does the level of constraint affect how helpful the writer finds the coach?

### 1.3 Experiment Design
- **C4 · Wording (L0)**
  - **Was:** "The coach can only make changes that the writer directly asks for."
  - **Now:** "It can only put on the map what the writer has said to it, taken word for word from the chat."
  - **Why:**
    - The app doesn't work the way the original says. At L0 the coach can propose a card from the writer's chat words without being asked. The writer still accepts or rejects it.
    - What the app checks is mechanical: is every word on the card copied from the writer's chat? It has no equivalent check for "did the writer ask for this?"
    - Answering that means interpreting the message. For example, "I think buses cut traffic" could be an opinion or a request to add a card, and right now the coach itself makes that call.
    - Making "only on request" a hard rule would need a system change, such as an "add to map" button the writer presses.
    - The new wording describes the app as it is, and fits the original intent.
- **C5 · Wording (L1)**
  - **Was:** "…suggest ideas using the writer's exact words… cannot introduce new ideas."
  - **Now:** "The coach can use any of the writer's own words, from the chat or the draft. It can suggest cards and connections built from those exact words…. It cannot add ideas of its own to the map."
  - **Why:**
    - It keeps the original's general principle: the writer's words, not the coach's ideas.
    - It names both places those words can come from.
    - "To the map" is needed because the coach can say anything in the chat.
  - The lead-in to the levels also gets a general framing: the levels differ in "how far [the coach] can go beyond the writer's own words".
- **C6 · Wording (L2):** "In addition to using the writer's words from the chat and the draft, the coach can add its own ideas and connections to the map…" Same meaning, phrased in parallel with L1.
- **C7 · Addition:** "At every level, the coach can talk freely in the chat; the levels limit only what it can add to the map." This way the levels don't promise more than the system does. Reviewers of the earlier paper raised exactly this.
- **C8 · Addition:** "The researcher switches the level between parts; participants are told the coach may behave differently, but not how." The study design draft already said this.

### 1.5 Procedures
- **C9 · Addition:** times for consent (about 5 min), the tutorial (about 10) and the survey (about 10), so the steps add up to 90 minutes. Each part stays at 18 minutes.
- **C10 · Addition:** the survey now asks participants to "rate how helpful the coach was in each of the three parts" (Appendix D). This measures RQ3 without changing the procedure: participants rate Part 1, 2 and 3 at the end, and we match each part to its level.
- **C11 · Fix**
  - **Was:** "Interview (optional…): Pilot participants will take part…"
  - **Now:** "Interview (pilot only…)."
  - **Why:** the heading said optional, but the sentence says pilot participants *will* take part. We went with the sentence. Main-study participants keep their separate optional follow-up interview.
- **C12 · Placeholder:** a Topic paragraph: "an everyday, non-personal topic [team to decide: one topic set by the team, or a choice from a short list of team-chosen topics]", plus a practice topic for the tutorial. The risk section relies on the topic being non-personal. See decision 2.
- **C25 · Addition (proposed, decision 3):** a new step before Part 1: "[Proposed, team to confirm] Writing alone (about 5 minutes): Participants will start a draft on the main topic without the coach." The consent form's procedure gets a matching bracketed phrase. The steps after it are renumbered.

### 1.6 Data Collection
- **C13 · Addition:** the record now includes which level was active when each element was added, and says each session's record is exported under the participant ID. Pilot interview recordings are listed too. The level comparison needs both, and the app has to export the data before it can be stored on SharePoint. Also fixes "rejected.We".

### 2.4 Incentives
- **C14 · Placeholder:** "TBD" becomes "[amount]", here, in Appendix A §8, and in Appendix B.

### 3 Data Analysis
- **C15 · Addition:** helpfulness is added to the comparison, and one sentence says the analysis is exploratory (descriptive statistics, plus within-subject non-parametric tests such as Friedman). Card ratings are compared by the level at which each card was added. The whole-map answers are reported.
  - **Why the card ratings matter:**
    - At the end, writers rate each card: "How much ownership do you feel over this idea?" (1–7). This was already in the team's procedure.
    - The four whole-map questions are asked once, after all three parts, so they can't tell the levels apart. Each card, though, was added during a known level and in a known way (A, B1, B2 or C).
    - So card ratings show **ownership by level** (RQ2) and **ownership by how the card was made**. For example: does a card made from the writer's exact words (B1) feel as much theirs as one they made by hand (A)? That's the most direct test of the claim.

### 4 Security and Confidentiality
- **C16 · Fix + decision 4:** "All data will be deleted…" now adds "…except the app log data of participants who choose, on the consent form, to keep it for future studies". This removes a contradiction with the consent form's optional box. Whether to keep that box is still the team's decision.

### 5 Risks and Benefits
- **C17 · Addition:** "…and how helpful they find the AI" (matches RQ3).

### References
- **C18 · Addition:** Flower & Hayes (1981), Joshi & Vogel (2025), Liu et al. (2026) for the helpfulness item, and Zhang, Bu & Dhillon (2026).

### Appendix A: Consent
- **C19 · Fixes:**
  - **Title:** the original, "…that embed writers to perceived ownership", reads as garbled. The proposed title is "Constraining AI contributions during planning: writers' perceived ownership and the AI's helpfulness" (decision 5).
  - **Typos:** "an topic" becomes "a topic", and a missing period is added.
  - **§3:** adds the helpfulness rating.
  - **§7:** adds the log-data exception from C16.
  - **§10:** removes the stray second email (ka37@calvin.edu) and keeps ken.arnold@calvin.edu (decision 6).

### Appendix B: Recruitment
- **C20 · Placeholder:** [amount] only.

### Appendix C: Debrief
- **C21 · Wording:**
  - The level descriptions now match C4–C6.
  - Adds the chat sentence from C7.
  - Adds "and whether they still find the AI helpful".
  - The four survey questions move to Appendix D.

### Appendix D: Survey (new)
- **C22 · Addition:** the per-card item, the four whole-map ownership questions, one helpfulness item per part, and proposed experience questions.
  - **Whole-map questions (checked):**
    - They match their published source, Zhang, Bu & Dhillon (2026, Appendix E.3), in wording, 7-point scale and end labels. "The content of your writing" becomes "the ideas on your map".
    - That source follows Joshi & Vogel (2025), whose own wording sits in supplementary materials that aren't publicly available. So the IRB cites Zhang et al. for the wording.
  - **Experience questions (decision 9):**
    - "How often do you use AI systems like ChatGPT during the week?" Never to Daily. This is the AI-use background question from Maier et al.'s (CHI 2026) published questionnaire, chosen during earlier planning. It describes participants' AI experience, which the inclusion criteria require, and allows comparison with their sample.
    - "Did the coach seem to behave differently across the parts?" Did writers notice the levels?
    - "Which part was most helpful?" It backs up the helpfulness ratings.

### Appendix E: Pilot Interview Guide (new)
- **C23 · Addition:** nine starting questions, adapted from our earlier interview draft. The IRB describes the interview but didn't attach questions.

### Throughout
- **C24 · Wording:** the "Participant" heading becomes "Participants", plus small punctuation fixes.

---

## Build work the IRB implies (not IRB text)

None of this changes the study.
- Record the level active when each card, link and nesting is added (C13).
- Export each session (map, chat, draft, accepted and rejected proposals, levels) under a participant ID (C13).
- A researcher-only way to switch levels between parts (C8).
- Keep enough per card to tell B1 from B2 (C15).
