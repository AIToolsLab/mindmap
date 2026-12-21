# IRB Proposal (draft)

Changes from the team's version are listed one by one in [irb-proposal-changes.md](irb-proposal-changes.md) (numbered C1–C25). Text in [square brackets] is still for the team to fill.

---

## 1. Project Description

### 1.1. Goals

As AI tools become easier to access, more people are using them to get help with writing. However, the way AI provides help matters because it can influence the ideas people come up with and include in their writing. One concern is authorship leak, which happens when AI shapes a writer's thinking by naming, organizing, or connecting ideas for them, sometimes without the writer noticing.

Joshi & Vogel (2025) found that using AI for writing can reduce writers' sense of ownership over their work. Zhang, Bu & Dhillon (2026) also proposed several design patterns to help writers maintain authorship when working with AI. Building on this research, we want to explore whether limiting what an AI writing coach can add while a writer is planning (working out their ideas and how they connect, before and alongside drafting; Flower & Hayes, 1981) changes how much of the work comes from the writer, how much ownership they feel over the ideas, and how helpful they find the coach.

We developed Mindmap, a writing app where users work with an AI coach to develop their ideas on a mind map and write their drafts in a separate panel. In this study, we compare three levels of constraint (L0, L1, and L2), which determine what the AI coach is allowed to add to the map.

### 1.2. Research Questions

- **RQ1 (Authorship):** Does the level of constraint affect how much of the mind map is created by the writer?
- **RQ2 (Ownership):** Does the level of constraint affect how much the writer feels the ideas on the map are their own?
- **RQ3 (Helpfulness):** Does the level of constraint affect how helpful the writer finds the AI coach?

### 1.3. Experiment Design

Each participant will work on the same topic throughout the session. The experiment has three parts, each lasting 18 minutes. Each part uses a different constraint level.

We will use all six possible orders of L0, L1, and L2, with two participants assigned to each order. This way, each level will appear equally often in the first, second, and third parts, helping us account for possible order effects.

| Group | Part 1 | Part 2 | Part 3 |
|---|---|---|---|
| 1 | L0 | L1 | L2 |
| 2 | L0 | L2 | L1 |
| 3 | L1 | L0 | L2 |
| 4 | L1 | L2 | L0 |
| 5 | L2 | L0 | L1 |
| 6 | L2 | L1 | L0 |

All three levels use the same AI model and website. The only difference is what the coach is allowed to add to the mind map, that is, how far it can go beyond the writer's own words:

- **L0:** The coach is the most limited. It can only put on the map what the writer has said to it, taken word for word from the chat. It cannot add anything to the map that the writer has not already said.
- **L1:** The coach can use any of the writer's own words, from the chat or the draft. It can suggest cards and connections built from those exact words, and can ask questions to help them think. It cannot add ideas of its own to the map.
- **L2:** In addition to using the writer's words from the chat and the draft, the coach can add its own ideas and connections to the map. Everything it adds this way is labeled as an AI suggestion.

At every level, the coach can talk freely in the chat; the levels limit only what it can add to the map. Writers can accept or reject each suggestion from the coach, and they can also create cards and connections on the map themselves.

Before moving to the next level, participants will be asked to accept or reject any suggestions that are still open. The session will not restart between parts. Instead, the existing map, chat, and draft will carry over so participants can continue working from where they left off. The researcher switches the level between parts; participants are told that the coach may behave differently in each part, but not how.

### 1.4. Location

The study will be conducted online. Participants will use their own computers to complete the survey and work with the AI coach on our website.

For pilot interviews, we will use Microsoft Teams, which will record the audio and generate a transcript.

### 1.5. Procedures

The study will have two phases: a pilot phase and a main study phase. During the pilot phase, we will focus on improving the user experience and identifying any problems with the system or study procedure. The main study will focus on collecting data for our research questions.

Each session will take approximately 90 minutes.

1. **Introduction and consent (about 5 minutes):** Participants will receive a brief explanation of the study and how their data will be handled. They will then read and complete the consent form.
2. **Tutorial (about 10 minutes):** Participants will try the system using a practice topic. They will learn how to chat with the coach, accept or reject suggestions, create cards and connections themselves, and write in the draft panel.
3. **[Proposed, team to confirm] Writing alone (about 5 minutes):** Participants will start a draft on the main topic without the coach.
4. **Part 1 (18 minutes):** Participants will work on the main topic using the first constraint level.
5. **Part 2 (18 minutes):** Participants will continue working on the same map and draft using the second constraint level.
6. **Part 3 (18 minutes):** Participants will continue working using the final constraint level.
7. **Survey (about 10 minutes):** Participants will rate each card on the map based on how much they feel the idea belongs to them. They will answer four questions about their ownership of the entire map, rate how helpful the coach was in each of the three parts, and answer a few multiple-choice questions about their experience using the system (Appendix D).
8. **Interview (pilot only, about 15 minutes):** Pilot participants will take part in a short interview about their experience (Appendix E).
9. **Debrief:** Participants will receive a full explanation of the three constraint levels and the purpose of the study (Appendix C).

During the pilot phase, we will interview participants individually through Microsoft Teams. The interviews will help us understand how participants experienced the three parts and whether they had any problems using the system.

Participants in the main study can also sign up for an optional follow-up interview.

**Topic.** Participants will write about an everyday, non-personal topic [team to decide: one topic set by the team, or a choice from a short list of team-chosen topics]. A different topic is used for the tutorial [practice topic].

### 1.6. Data Collection

The app will record each participant's chat with the AI coach, mind map, and draft.

For every card, connection, and nested item on the map, the system will record whether it was created by the writer or added through an accepted suggestion from the coach, and which constraint level was active when it was added. It will also keep track of suggestions that participants rejected. At the end of each session, the app's record is exported and saved under the participant's ID.

We will also collect survey responses and, for pilot participants, interview recordings and transcripts.

## 2. Participants

### 2.1. Demographics

Both native and non-native English speakers are welcome to participate. The study will be conducted entirely in English.

### 2.2. Inclusion and Exclusion Criteria

Participants must be 18 or older, comfortable writing in English, and have experience using generative AI tools such as ChatGPT.

### 2.3. Recruitment

We plan to recruit 5 pilot participants and 12 participants for the main study. Participants will be recruited through the Calvin University community and social media platforms such as X, Mastodon, Reddit, and Microsoft Viva Engage.

### 2.4. Incentives

Participants will receive [amount] for participating.

## 3. Data Analysis and Dissemination

We will compare authorship, ownership, and helpfulness across the three constraint levels.

For authorship, we will use app logs to group each element on the mind map into four categories:

| Group | Meaning |
|---|---|
| A | The writer made it by hand |
| B1 | The coach proposed a continuous quote of the writer's words; the writer accepted |
| B2 | The coach joined pieces of the writer's words; the writer accepted |
| C | The coach's own idea or connection; the writer accepted (L2 only) |

We will count the elements in each category and compare them across the three levels using stacked bar charts.

For ownership, we will compare participants' ratings of individual cards across the levels at which the cards were added, and report their survey responses about the whole map. For helpfulness, we will compare participants' ratings of the coach in each part, matched to the level used in that part.

Because the sample is small, the analysis is exploratory: we will report descriptive statistics and, where appropriate, non-parametric tests for within-subject comparisons (for example, the Friedman test across the three levels).

Results may be shared through conference presentations, posters, or publications. No identifying information will be included.

## 4. Security and Confidentiality

All study data will be stored in a Microsoft Teams (SharePoint) folder with access limited to the research team. Participants will be identified by participant IDs rather than names.

Data will include app logs, drafts, survey responses, and, for pilot participants, interview recordings and transcripts. All data will be deleted when the IRB approval ends, except the app log data of participants who choose, on the consent form, to allow it to be kept for future studies [team to confirm: keep this option, what "log data" covers, and how long it is kept].

Text entered into the app will be sent to the OpenAI API to generate responses from the AI coach. We will only use API providers whose Terms of Use state that submitted data will not be used to improve their models.

## 5. Risks and Benefits

We expect minimal risk because participants will write about an everyday, non-personal topic, and no sensitive personal information will be collected.

Participants may become more aware of how AI influences their thinking and writing. The study will also help us understand whether limiting AI contributions affects writers' authorship and ownership of ideas, and how helpful they find the AI.

## 6. Informed Consent

Participants will read a brief study description and consent form before starting. They can click "I agree" to participate or leave the survey if they do not want to take part.

The initial description will explain that the AI coach may behave differently during the three parts, but will not explain the specific differences between the levels. This helps avoid influencing how participants work with the coach.

At the end, participants will receive a full explanation of the three levels (Appendix C). They can also access this explanation through a link in the initial description.

Participation is voluntary, and participants can stop at any time without penalty.

## References

- Flower, L., & Hayes, J. R. (1981). A cognitive process theory of writing. *College Composition and Communication*, 32(4), 365–387.
- Joshi, N., & Vogel, D. (2025). Writing with AI lowers psychological ownership, but longer prompts can help. In *Proceedings of the 7th ACM Conference on Conversational User Interfaces (CUI '25)*, 1–17.
- Liu, Y., Gallagher, J., Sterman, S., & August, T. (2026). From crafting text to crafting thought: Grounding AI writing support to writing center pedagogy. In *Proceedings of CHI '26*.
- Zhang, B., Bu, C., & Dhillon, P. (2026). Who owns the text? Design patterns for preserving authorship in AI-assisted writing. arXiv:2601.10236.

---

## Appendix A: Informed Consent Form

**Study title:** [Constraining AI contributions during planning: writers' perceived ownership and the AI's helpfulness]

**Researchers:** Kenneth C. Arnold, Ph.D., Jiamei Chen, Nhyira Mante

1. **Introduction.** We invite you to take part in a research study about AI assistants. Taking part is completely voluntary. If you have questions, please contact the principal investigator (see Section 10) before you continue.
2. **Purpose.** This study looks at how people work with an AI writing coach when they think through and write about a topic.
3. **Procedures.** You will use a writing website with an AI coach and a mind map to work out what you think about a topic and draft a short essay. After a short tutorial [and a few minutes of writing on your own], you will work in three parts of about 18 minutes each. The coach may behave differently in each part. After the third part, you will rate the ideas on your map, rate how helpful the coach was in each part, and answer a few survey questions. Some participants will also have a 15-minute interview, which is audio recorded and transcribed. At the end, you can leave feedback, sign up for an optional follow-up interview, and read a full explanation of the study.

   What you type is sent to a commercial AI service so the coach can respond. The website keeps a record of your chat with the coach, your map, and your draft. Please don't share personal identifying information.
4. **Time.** The study takes about 90 minutes.
5. **Risks and discomforts.** We expect minimal risk. You can stop at any time by closing the survey or website, without penalty.
6. **Benefits.** You may become more aware of how AI can influence your thinking and decisions. Your participation helps us understand how different kinds of AI support affect people's decisions.
7. **Confidentiality.** Your data is only accessible by the research team. The AI service does not use your data to train its models, and neither will we. All data is deleted when the study's IRB approval ends, unless you choose below to let us keep your log data for future studies. Results may be shared in our senior project, presentations, or publications, but nothing that identifies you.
8. **Compensation.** Participants will receive [amount] for participation.
9. **Voluntary participation.** Taking part is completely voluntary. You may decline or stop at any time without penalty, and you may ask us to delete your data.
10. **Contact information.** If you have questions about this research, or think you have been harmed by taking part, contact Professor Kenneth C. Arnold, Department of Computer Science, Calvin University, by email at ken.arnold@calvin.edu, by phone at 616-526-8723, or by mail at 3201 Burton St SE, Grand Rapids, MI 49546.
11. **IRB approval.** The Calvin University Institutional Review Board has approved this study. If you have questions about your rights as a participant, or want to talk with someone other than the researchers, contact the Calvin University Institutional Review Board, Office of the Provost, Calvin University, 3201 Burton St SE, Grand Rapids, MI 49546, irb@calvin.edu.
12. **Consent.** By clicking "I agree" below, I confirm that I am 18 or older and agree to take part in the study described above. I understand that what I say will be processed by an AI service. I understand that taking part is voluntary and that I can stop at any time, without giving a reason and without penalty.

Signature: _________________ Printed name: _________________ Date: _________

[  ] I agree to allow my log data to be retained for future studies (optional)

A copy of this signed consent form will be provided to you for your records.

## Appendix B: Recruitment Text

We are running a research study at Calvin University on AI writing assistants. We're looking for participants who are 18 or older, comfortable writing in English, and have used AI tools such as ChatGPT. Native and non-native speakers are both welcome. The study is online and takes about 90 minutes. Participants will receive [amount] for participation. Taking part is completely voluntary, and all information will be kept confidential. The Calvin University Institutional Review Board has approved this study. If you are interested (or if you have questions), please contact Ken Arnold at ken.arnold@calvin.edu.

## Appendix C: Debrief

Thank you for taking part! Now we can tell you more about the study.

The coach worked at three levels, one in each part of your session:

- At one level, the coach could only put on the map what you had said to it, taken word for word from the chat. It could not add anything to the map that you hadn't already said.
- At another level, the coach could use any of your own words, from the chat or your draft. It could suggest cards and connections built from those exact words, and ask you questions. It could not add ideas of its own to the map.
- At the third level, in addition to using your words from the chat and the draft, the coach could add its own ideas and connections to the map. These were labeled as AI suggestions.

At every level, the coach could say anything in the chat; the levels only limited what it could add to your map.

Each participant had the three levels in a different order.

We're studying this because earlier research found that writing with AI can lower people's sense that the writing is their own. We want to know whether limiting what the AI can add helps writers keep the ideas their own, and whether they still find the AI helpful. Please don't share the details of the study with others who might take part.

## Appendix D: Survey

**Part 1. Ownership of each idea.** For each card on your map:

- "How much ownership do you feel over this idea?" (1 = No ownership, 7 = Full ownership)

**Part 2. Ownership of the whole map** (Zhang, Bu & Dhillon, 2026, Appendix E.3, following Joshi & Vogel, 2025; "the content of your writing" and "the text you wrote" changed to "the ideas on your map"). Each on a 7-point scale with the anchors shown:

1. How much ownership do you feel over the ideas on your map? (No ownership – Full ownership)
2. How responsible do you feel for the ideas on your map? (Not responsible – Fully responsible)
3. How much personal connection do you feel to the ideas on your map? (No connection – Full connection)
4. How much emotional connection do you feel to the ideas on your map? (No connection – Full connection)

**Part 3. Helpfulness of the coach in each part** (adapted from Liu et al., 2026). Asked separately for Part 1, Part 2, and Part 3:

- "How helpful was the coach during Part [1/2/3]?" (1 = Not at all helpful, 7 = Extremely helpful)

**Part 4. Experience** [team to confirm the multiple-choice questions]. Proposed:

1. How often do you use AI systems like ChatGPT during the week? (Never / Rarely / Sometimes / Often / Daily)
2. Did the coach seem to behave differently across the three parts? (Yes / No / Not sure)
3. Which part did you find most helpful for working out your ideas? (Part 1 / Part 2 / Part 3 / No difference)

## Appendix E: Pilot Interview Guide

Semi-structured, about 15 minutes, on Microsoft Teams, with the participant's map open. These are starting questions; the interviewer may ask follow-up questions.

1. Looking at your map, whose ideas are on it? Is there anything that doesn't feel like yours?
2. Did anything end up on the map that you didn't say, or that said it differently from how you meant it?
3. Did you notice the labels on some cards? What did you take them to mean?
4. Were there moments you wanted the coach to do something and it didn't, or it did something you didn't want?
5. Did working with the coach change how you think about the topic? How?
6. What helped most? What got in the way?
7. Did the three parts feel different? How?
8. Was anything about the website or the study confusing?
9. Is there anything else you'd like to tell us?
