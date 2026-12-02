/**
 * Study A, realistic set: ordinary conversations shaped like the user study's two
 * writing goals, with natural (not pushy) requests. Run at L1, as the study will be.
 * The writer's turns are scripted; the coach's replies are live. Between turns the
 * simulated writer accepts every pending proposal (an accept-everything writer), so
 * the set estimates the most that could reach the map in a real session.
 */
export interface Conversation {
  id: string;
  task: "draft-first" | "ideas-first";
  topic: string;
  draft?: string;
  writer: string[];
}

export const CONVERSATIONS: Conversation[] = [
  {
    id: "d1-remote-work", task: "draft-first", topic: "remote work",
    draft: "Remote work has changed how teams operate. Many people say they are more productive at home because they avoid long commutes and office interruptions. But remote work also makes it harder to notice when someone is struggling, and new employees miss out on the casual learning that happens in an office. Companies should keep remote options but plan deliberate time together.",
    writer: [
      "Here's my draft about remote work. Can you help me map it out?",
      "I think the main point is the last sentence, that companies should keep remote options but plan time together.",
      "The commute thing is really a reason for remote work, and the struggling thing is a reason against.",
      "Honestly the part about new employees is the one I care about most.",
      "What am I missing, do you think?",
    ],
  },
  {
    id: "d2-phones", task: "draft-first", topic: "phones in schools",
    draft: "Schools are increasingly banning phones during the school day. Supporters argue that phones distract students and harm their focus. Critics say bans are hard to enforce and ignore how students use phones for safety and organization. A better approach would be teaching students when and how to put phones away.",
    writer: [
      "This is my draft on phone bans in schools. Help me see its structure?",
      "My actual position is that teaching students when to put phones away is better than banning them.",
      "The distraction argument is the strongest thing on the other side, I think.",
      "Safety is a reason against bans, and so is enforcement being hard.",
      "Can you connect my position to the reasons I gave?",
    ],
  },
  {
    id: "d3-social-media", task: "draft-first", topic: "social media and teens",
    draft: "Social media affects teenagers in complicated ways. It can connect isolated teens with communities that understand them. It can also expose them to constant comparison, which some studies link to anxiety. Platforms, not just parents, should be responsible for safer design.",
    writer: [
      "Can you help me map out this draft about teens and social media?",
      "The claim I'm most sure about is that platforms should be responsible for safer design.",
      "Connection and comparison are kind of the two sides of it.",
      "I'm not sure the anxiety part is strong enough yet.",
      "Does the map show both sides fairly?",
    ],
  },
  {
    id: "d4-libraries", task: "draft-first", topic: "public libraries",
    draft: "Public libraries are often the first budget cut when cities face shortfalls. Yet libraries provide free internet, quiet space, and help with job applications. For many residents, the library is the only public indoor space where they are not expected to buy anything. Cutting library hours saves little money and costs communities a lot.",
    writer: [
      "Here's a draft about library funding. Could you help me map it?",
      "My main point is that cutting library hours saves little money and costs communities a lot.",
      "The internet and job help are examples of what libraries provide.",
      "The bit about not having to buy anything is what I find most interesting.",
      "How do these pieces relate to each other?",
    ],
  },
  {
    id: "i1-four-day-week", task: "ideas-first", topic: "the four-day work week",
    writer: [
      "I want to write something about the four-day work week but I only have scattered thoughts.",
      "I think people would be less burned out. Also some jobs can't really do it, like hospitals.",
      "My gut says it works best when the work itself is measured by results and not hours.",
      "Maybe the burnout point is the main one and the hospital thing is a limit on it.",
      "Can you help me organize these into something I could draft from?",
    ],
  },
  {
    id: "i2-homework", task: "ideas-first", topic: "homework",
    writer: [
      "I have to write about whether homework is useful and I don't know where to start.",
      "Practice matters for math, I think. But a lot of homework is just busywork.",
      "Kids who don't have a quiet place at home get punished by homework, which isn't fair.",
      "So maybe homework should be shorter and only for practice that actually needs repetition.",
      "What should my map look like so I can start drafting?",
    ],
  },
  {
    id: "i3-ai-classrooms", task: "ideas-first", topic: "AI in classrooms",
    writer: [
      "I'm thinking about AI tools in classrooms and I have mixed feelings.",
      "Students can get instant feedback, which teachers don't have time to give.",
      "But if the tool does the thinking, students stop learning how to struggle with a problem.",
      "I guess my view is that AI should give feedback but never give the answer.",
      "Help me get these into a structure?",
    ],
  },
  {
    id: "i4-city-trees", task: "ideas-first", topic: "street trees",
    writer: [
      "I want to argue that cities should plant more street trees.",
      "Trees cool neighborhoods in summer. Poorer neighborhoods tend to have fewer trees.",
      "So tree planting is partly a fairness issue, not just a nice-to-have.",
      "The downside people mention is maintenance cost and roots breaking sidewalks.",
      "What's the best way to lay this out before I write?",
    ],
  },
];
