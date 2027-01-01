/* Module 17 · Mission 02 · Global Teams · "One Site, Twenty Nationalities" */
window.MISSION = {
  num: "02",
  week: "Week 1 · Represent",
  headline: "One Site, Twenty <em>Nationalities</em>",
  intro: "Your English is now a lingua franca. Learn to be understood by everyone, and to understand what they really mean. Win eight stations and earn the <b>Global Bridge-Builder</b> badge.",
  scenario: "Monday, Level 4 slab on Project WAHAT. The concrete pour was planned for 06:00, but the MEP sleeves were not installed. On Thursday, Mr. Li Wei said “Yes, yes, no problem” when Noura asked if his team would finish. The pour is cancelled, the pump is paid for, and Mr. Kim wants to know who failed to communicate.",
  objectives: [
    "Speak “Global English” that non-native colleagues understand first time",
    "Read indirect signals: the “yes” that means no, silence, “we will study it”",
    "Adapt one message to Korean, British, Chinese and Saudi listeners"
  ],
  badge: "Global Bridge-Builder",
  keep: [
    "Aim for intelligibility, not a native accent",
    "Never trust a bare “yes”: ask an open, specific question",
    "Use Global English: no idioms, one idea per sentence, numbers twice",
    "Adapt order, tone and channel; never change the facts",
    "Be the cultural bridge: explain Saudi work culture positively"
  ],
  portfolio: "Write the confirmation email after a cross-cultural commitment (real or from the role-play): 5–7 lines, no idioms, with exact times, owners and cc to the right people. Add a one-paragraph reflection: which culture scale caused the problem?",
  certSkills: "Global English · Decoding indirect signals · Adapting to the listener · Cultural bridging",
  next: { href: "../mission03/", label: "Next: Mission 03 · The Project Lives Online" },

  stations: [
  /* ---------------- 1 ---------------- */
  {
    title: "English as a Lingua Franca",
    blurb: "Most English at work is between non-native speakers. Learn what that means for how you speak.",
    skill: "Intelligibility",
    learn: [
      { type: "tiles", title: "Most English at work is between non-native speakers", eyebrow: "Infographic · English as a lingua franca",
        items: [
          { big: "≈1.5 bn", p: "people use English worldwide" },
          { big: "<400 M", p: "of them are first-language speakers" },
          { big: "Most", p: "English conversations on a Saudi site are between two non-native speakers" }
        ],
        note: "On WAHAT your listener is usually a non-native speaker too: Korean, Chinese, Spanish, Indian, Filipino, Egyptian, Pakistani… Twenty nationalities share one working language.",
        src: "Source: approximate shares based on widely cited estimates (about 1.5 billion English users, under 400 million first-language speakers)." },
      { type: "checklist", title: "What this means for you", eyebrow: "Five working rules",
        items: [
          "The goal is intelligibility, not a British or American accent",
          "Idioms and slang exclude most of your listeners",
          "Your Arabic accent is fine; unclear numbers and stress are not",
          "Checking understanding is professional, not rude",
          "Write key decisions down: spoken English fades, written English stays"
        ] }
    ],
    startLabel: "Test yourself",
    games: [
      { type: "mcq", qlabel: "Question", items: [
        { q: "On a Saudi site, what is the main goal of your spoken English?", o: ["Intelligibility: every listener understands you first time", "A perfect British or American accent", "Using as many advanced idioms as possible"], why: "Most of your listeners are non-native speakers. Being understood is the professional standard." },
        { q: "About how many people use English worldwide?", o: ["About 1.5 billion", "About 400 million", "About 15 billion"], why: "About 1.5 billion users, and fewer than 400 million are first-language speakers." },
        { q: "Your Korean colleague misunderstood “15” as “50”. What usually causes this?", o: ["Unclear numbers and stress, not your accent", "Your Arabic accent", "Speaking too slowly"], why: "Your accent is fine. Say numbers clearly and twice: “fifteen, one-five”." },
        { q: "You ask: “Could you summarise the plan, just so I'm sure I explained it well?” Is this rude?", o: ["No. Checking understanding is professional", "Yes. It suggests the listener is stupid", "Yes. Only managers may ask this"], why: "Checking understanding is professional. The face-saving wording makes it about your explanation." },
        { q: "A decision was agreed verbally on site. What should you do next?", o: ["Write it down and send it to everyone involved", "Trust everyone's memory", "Repeat it louder at the next meeting"], why: "Spoken English fades; written English stays." },
        { q: "Which sentence will exclude most of your listeners?", o: ["“Let's not reinvent the wheel here.”", "“Let's use the Level 3 method again.”", "“We will repeat the method from Level 3.”"], why: "Idioms and slang exclude most non-native listeners. Say the plain meaning." }
      ] }
    ]
  },

  /* ---------------- 2 ---------------- */
  {
    title: "Six Culture Scales",
    blurb: "Six scales explain most misunderstandings on an international site. Find where the risk lives.",
    skill: "Cultural awareness",
    learn: [
      { type: "table", title: "Six scales that explain most misunderstandings", eyebrow: "Framework · culture scales",
        cols: ["Scale", "One end", "Other end"],
        rows: [
          ["Communicating", "<b>Explicit:</b> says exactly what is meant", "<b>Implicit:</b> meaning is in context"],
          ["Giving negative feedback", "<b>Direct:</b> “This is wrong.”", "<b>Indirect:</b> “Maybe we could look again…”"],
          ["Leading", "<b>Egalitarian:</b> talk to anyone", "<b>Hierarchical:</b> follow the chain"],
          ["Deciding", "<b>Consensus:</b> everyone agrees first", "<b>Top-down:</b> the boss decides"],
          ["Trusting", "<b>Task-based:</b> trust from results", "<b>Relationship-based:</b> trust from time together"],
          ["Scheduling", "<b>Linear time:</b> deadlines are fixed", "<b>Flexible time:</b> deadlines adapt"]
        ],
        src: "Source: adapted from Erin Meyer, The Culture Map (2014), eight scales; six shown here." },
      { type: "scale", title: "One scale in action: how negative feedback can sound", eyebrow: "Same problem, five messages",
        left: "Direct", right: "Indirect",
        items: [
          { label: "“This is wrong.”", pos: 4, note: "very direct" },
          { label: "“Zone C is not ready.”", pos: 26, note: "direct, factual" },
          { label: "“It's not ideal.”", pos: 52, note: "understatement" },
          { label: "“Maybe we could look again…”", pos: 74, note: "indirect" },
          { label: "“Yes, no problem.”", pos: 95, note: "problem hidden" }
        ],
        note: "The words change; the problem is the same. The bigger the gap between speaker and listener on a scale, the bigger the risk." },
      { type: "checklist", title: "How to use the scales", eyebrow: "Ask better questions, don't stereotype",
        items: [
          "Positions are relative: compared with whom?",
          "Individuals vary: use scales to ask better questions, not to stereotype",
          "Gaps on a scale are where risk lives",
          "Adapt your style toward the listener, then confirm in writing"
        ] }
    ],
    startLabel: "Start matching",
    games: [
      { type: "match", title: "Match each scale to the WAHAT misunderstanding it explains", hint: "Tap a scale on the left, then the site situation on the right.", pairs: [
        { t: "Communicating", sub: "explicit ↔ implicit", d: "The consultant writes “Please review”. The contractor thinks it is optional; the consultant meant “This must change.”" },
        { t: "Giving negative feedback", sub: "direct ↔ indirect", d: "A British reviewer says “This is wrong” in front of the team. The Chinese subcontractor feels publicly embarrassed." },
        { t: "Leading", sub: "egalitarian ↔ hierarchical", d: "A junior engineer emails the JV Director directly. His line manager is upset he was not informed first." },
        { t: "Deciding", sub: "consensus ↔ top-down", d: "The team leaves the meeting thinking a method is agreed, but it is changed the next day after a senior review." },
        { t: "Trusting", sub: "task ↔ relationship", d: "A new supplier sends excellent data, but the subcontractor won't commit until he has had coffee with you twice." },
        { t: "Scheduling", sub: "linear ↔ flexible time", d: "“The pour is Sunday” means 06:00 sharp to one team and “sometime Sunday, if ready” to another." }
      ] },
      { type: "mcq", qlabel: "Scale check", items: [
        { q: "Why does the deck say “positions are relative”?", o: ["A culture is only direct or indirect compared with another culture", "Positions change every year", "Only engineers can use the scales"], why: "Always ask: compared with whom? The British may seem indirect to the Dutch and direct to the Koreans." },
        { q: "Where does the real communication risk live?", o: ["In the gap between two people on a scale", "At the left end of every scale", "In the middle of every scale"], why: "Gaps on a scale are where risk lives. Two people at the same position rarely misunderstand each other." },
        { q: "What is the right use of the culture scales?", o: ["To ask better questions about a colleague", "To decide how a nationality always behaves", "To prove that one culture is better"], why: "Individuals vary. Use the scales to ask better questions, not to stereotype." },
        { q: "You adapted your style to a hierarchical colleague. What must you do next?", o: ["Confirm the agreement in writing", "Nothing; adapting is enough", "Ask his manager to repeat it"], why: "Adapt your style toward the listener, then confirm in writing." }
      ] }
    ]
  },

  /* ---------------- 3 ---------------- */
  {
    title: "Decoding the Hidden No",
    blurb: "What “yes”, silence and “we will study it” may really mean, and the face-saving question that reveals the truth.",
    skill: "Decoding signals",
    learn: [
      { type: "table", title: "What “yes”, silence and “we will study it” may really mean", eyebrow: "Never assume · check with a face-saving question",
        cols: ["You hear", "It might mean", "Face-saving check question"],
        rows: [
          ["“Yes, yes.”", "I hear you / I understand / I agree / I will try", "<span class='strong'>“Great. So what time will the last sleeve be installed?”</span>"],
          ["“No problem.”", "There may be a problem I don't want to raise", "<span class='strong'>“What could stop us finishing by Wednesday at 16:00?”</span>"],
          ["“We will study it.”", "Probably no, or we need approval from above", "<span class='strong'>“When could we expect your decision, and from whom?”</span>"],
          ["Silence", "Thinking, disagreeing, or waiting for the senior person", "<span class='strong'>“Mr. Li, I'd really value your view on the sequence.”</span>"],
          ["“Inshallah” (to a foreigner)", "Foreigners may hear “maybe”. You mean “God willing, yes”", "<span class='strong'>Add the basis: “Inshallah, and we are on track for Sunday.”</span>"]
        ],
        note: "<b>The Level 4 lesson:</b> “Can you finish?” invites “Yes, yes.” An open, specific question invites the truth.", noteTone: "good" },
      { type: "compare", title: "Closed question vs open question", eyebrow: "Mission 02 quiz · Q1",
        rows: [
          ["“Can you finish by Sunday?”", "“What could stop us finishing by Sunday noon?”", "Open and specific. It gives permission to name a problem without losing face."],
          ["“You will finish, won't you?”", "“Which part is still open, and when will it close?”", "A tag question pushes for “yes”. An open question asks for facts."]
        ] }
    ],
    startLabel: "Decode the signals",
    games: [
      { type: "twostep", qlabel: "Signal",
        step1: "What might this really mean?", step2: "Choose the best face-saving check",
        types: ["Polite “yes”: maybe only “I heard you”", "A hidden problem", "Probably no, or needs approval above", "Waiting for the senior person", "You meant yes, they heard maybe"],
        items: [
          { who: "Mr. Li Wei, MEP subcontractor", q: "“Yes, yes. Level 5 sleeves, yes.”", type: 0,
            o: ["“Great. So what time will the last sleeve be installed?”", "“OK, perfect. See you Sunday.”", "“Are you sure? Last time you said yes and failed.”"],
            why: "Turn the bare yes into a specific time. Never accuse in public." },
          { who: "Formwork foreman", q: "“No problem, Eng. We finish Wednesday.”", type: 1,
            o: ["“What could stop us finishing by Wednesday at 16:00?”", "“Good. No problem then.”", "“Don't you have any problems?”"],
            why: "“No problem” may hide a problem. Ask what could stop you, with a date and time." },
          { who: "Supplier representative", q: "“Thank you for the proposal. We will study it.”", type: 2,
            o: ["“When could we expect your decision, and from whom?”", "“Excellent, so it's approved.”", "“Why can't you decide now?”"],
            why: "“We will study it” often means no, or that approval is needed from above. Ask when, and who decides." },
          { who: "Mr. Li Wei, in the coordination meeting", q: "(Silence after you ask the room if the sequence works.)", type: 3,
            o: ["“Mr. Li, I'd really value your view on the sequence.”", "“Nobody objects, so it's agreed.”", "“Mr. Li, why are you silent?”"],
            why: "Silence can mean thinking, disagreeing, or waiting for the senior person. Invite the view respectfully." },
          { who: "Ms. Elena Ruiz, BIM Manager (Madrid)", q: "“You said ‘Inshallah’ about Sunday. So it's a maybe?”", type: 4,
            o: ["“Inshallah, and we are on track for Sunday: the material is on site.”", "“Inshallah means maybe, so don't plan on it.”", "“You wouldn't understand.”"],
            why: "To a foreigner, “Inshallah” can sound like maybe. Add the basis that shows you mean yes." },
          { who: "Electrical installer", q: "“Yes, the cable trays will be fine, I will try.”", type: 0,
            o: ["“Thank you. Which trays are still open, and when will they close?”", "“Trying is not enough!”", "“Good, thanks.”"],
            why: "“I will try” is a polite yes, not a commitment. Ask which part is open and when it closes." }
        ] }
    ]
  },

  /* ---------------- 4 ---------------- */
  {
    title: "Global English Rules",
    blurb: "Eight rules for English everyone understands, then rewrite native idioms in plain, precise English.",
    skill: "Global English",
    learn: [
      { type: "cards", title: "Eight rules for English everyone understands", eyebrow: "Simple is not childish: it is precise, fast and safe",
        items: [
          { k: "RULE 1", h: "No idioms", p: "“Ballpark”, “touch base” and “ASAP” confuse many listeners." },
          { k: "RULE 2", h: "One-word verbs", p: "“Postpone”, not “put off”. “Cancel”, not “call off”." },
          { k: "RULE 3", h: "One idea per sentence", p: "Short sentences survive noise and translation." },
          { k: "RULE 4", h: "No negative questions", p: "“Don't you have it?” gets a confusing “yes”. Ask “Do you have it?”" },
          { k: "RULE 5", h: "Numbers twice", p: "Say it, then show or write it: “fifteen, one-five”.", say: "fifteen, one-five" },
          { k: "RULE 6", h: "Slower, not louder", p: "Pause between ideas; volume does not help understanding." },
          { k: "RULE 7", h: "Visualise", p: "Sketch, point at the drawing, share the model view." },
          { k: "RULE 8", h: "Ask for a readback", p: "“Just to be sure we agree, can you summarise the plan?”", say: true }
        ],
        note: "<b>Golden rule:</b> if a sentence would confuse a careful listener with B1 English, rewrite it." },
      { type: "compare", title: "From native idiom to Global English", eyebrow: "Language clinic",
        rows: [
          ["“Let's touch base next week and take it from there.”", "“Let's have a 15-minute call next Tuesday at 10:00 to agree the next steps.”", "Replaces an idiom with time, length and purpose."],
          ["“Can you ballpark the cost for me ASAP?”", "“Can you give me a rough estimate of the cost by Thursday noon?”", "“Ballpark” and “ASAP” become plain words and a deadline."],
          ["“Don't you have the revised drawing yet?”", "“Do you have revision C of drawing S-204?”", "Removes the negative question and names the document."],
          ["“The ball is in their court now.”", "“We are waiting for the consultant's approval. Their deadline is 12 May.”", "States who, what and when instead of a metaphor."]
        ] }
    ],
    startLabel: "Start the idiom memory game",
    games: [
      { type: "memory", title: "Memory match: native idiom ↔ Global English", pairs: [
        { t: "ballpark", d: "a rough estimate" },
        { t: "touch base", d: "have a short call" },
        { t: "ASAP", d: "by Thursday noon (a real deadline)" },
        { t: "call off", d: "cancel" },
        { t: "put off", d: "postpone" },
        { t: "the ball is in their court", d: "we are waiting for their approval" },
        { t: "pull the plug", d: "stop the work" },
        { t: "take it from there", d: "agree the next steps" }
      ] },
      { type: "mcq", qlabel: "Rewrite", items: [
        { q: "Which is the best Global English version of “Let's call it off”?", o: ["“Let's cancel it.”", "“Let's knock it on the head.”", "“Let's pull the plug on it.”"], why: "Use a one-word verb: cancel. The other two are idioms." },
        { q: "Why avoid “Don't you have the report?”", o: ["The answer “yes” can mean opposite things", "It is too formal", "It is grammatically wrong"], why: "“Yes” can mean “yes, I have it” or “yes, I don't have it”. Ask “Do you have the report?”" },
        { q: "Choose the best version for a mixed international meeting.", o: ["“The pump arrives at 05:30. The pour starts at 06:00.”", "“The pump should rock up around half five so we can crack on at six.”", "“Pump comes early-ish, then we go for it.”"], why: "One idea per sentence, exact times, no slang." },
        { q: "Your listener looks confused when you give the slab thickness. What should you do?", o: ["Say it slower and write it: “250 millimetres, two-five-zero”", "Say it again, louder", "Change the subject"], why: "Slower, not louder. Numbers twice: say it, then show or write it." },
        { q: "Which sentence follows the “one-word verb” rule?", o: ["“We must postpone the inspection.”", "“We must put off the inspection.”", "“We must push back on the inspection.”"], why: "Postpone, not put off. Phrasal verbs are hard for many non-native listeners." },
        { q: "What is the golden rule of Global English?", o: ["If a careful B1 listener would be confused, rewrite the sentence", "Always sound like a native speaker", "Use long sentences to sound professional"], why: "Simple is not childish. It is precise, fast and safe." }
      ] }
    ]
  },

  /* ---------------- 5 ---------------- */
  {
    title: "Repairing the “Yes”",
    blurb: "Watch Noura turn “Yes, yes, no problem” into a real commitment, then rebuild the repair conversation yourself.",
    skill: "Getting commitment",
    learn: [
      { type: "dialogue", title: "Repairing the “Yes”: Noura and Mr. Li, one week later", eyebrow: "Real scenario · model dialogue",
        setting: "Thursday, MEP coordination, Level 5 slab. Noura meets Mr. Li privately before the main meeting.",
        lines: [
          { w: "Eng. Noura Al-Qahtani", col: "var(--elec)", x: "Mr. Li, thank you for making time. I want to make sure Level 5 goes better than Level 4, and I need your experience for that." },
          { w: "Mr. Li Wei", col: "#F2846F", x: "Yes, yes. Level 5 no problem." },
          { w: "Eng. Noura Al-Qahtani", col: "var(--elec)", x: "I'm glad. Could you walk me through it? Which sleeves are still open, and what time will the last one be fixed?" },
          { w: "Mr. Li Wei", col: "#F2846F", x: "Hmm… zone B is finished. Zone C, maybe Sunday. The fire-fighting sleeves are waiting for material." },
          { w: "Eng. Noura Al-Qahtani", col: "var(--elec)", x: "Thank you, that's really helpful. What would help you finish zone C by Sunday noon? I can chase the material with procurement today." },
          { w: "Mr. Li Wei", col: "#F2846F", x: "If material comes Saturday morning, we finish Sunday 11:00." },
          { w: "Eng. Noura Al-Qahtani", col: "var(--elec)", x: "Excellent. So: material on site Saturday 08:00, zone C complete Sunday 11:00. I'll confirm this by email to you and Mr. Kim." }
        ],
        notice: [
          "Private conversation first: no loss of face",
          "Opens with respect and a shared goal",
          "Turns “no problem” into an open question",
          "Offers help, not blame",
          "Ends with a readback and a written confirmation"
        ] },
      { type: "steps", title: "The five moves of a repair conversation", eyebrow: "From the model",
        items: [
          { k: "1", h: "Private", p: "Meet one-to-one before the main meeting: no loss of face." },
          { k: "2", h: "Respect", p: "Open with respect and a shared goal." },
          { k: "3", h: "Open questions", p: "Turn “no problem” into which, what, when." },
          { k: "4", h: "Help", p: "Offer to remove the obstacle. No blame." },
          { k: "5", h: "Readback", p: "Who, what, when, then confirm by email." }
        ] }
    ],
    startLabel: "Rebuild the conversation",
    games: [
      { type: "order", title: "Rebuild the repair conversation", hint: "Tap a sentence, then tap the move it belongs to.",
        slots: ["PRIVATE + RESPECT", "OPEN QUESTION", "FIND THE OBSTACLE", "OFFER HELP", "READBACK + WRITING"],
        rounds: [
          { disc: "elec", title: "Noura and Mr. Li: Level 5 sleeves",
            parts: [
              "Mr. Li, thank you for making time. I want Level 5 to go better than Level 4, and I need your experience.",
              "Which sleeves are still open, and what time will the last one be fixed?",
              "What could stop zone C finishing by Sunday noon?",
              "I can chase the fire-fighting material with procurement today.",
              "So: material on site Saturday 08:00, zone C complete Sunday 11:00. I'll confirm by email to you and Mr. Kim."
            ],
            trap: "Mr. Li, last time you said “no problem” and we lost the pour. Can I trust you this time?",
            trapWhy: "Blame causes loss of face. Mr. Li will go silent and the problem stays hidden." },
          { disc: "civil", title: "Faisal and the formwork subcontractor: Level 6 deck",
            parts: [
              "Mr. Rahman, thank you for meeting me before the coordination meeting. I want the Level 6 deck to be ready on time, and your experience matters.",
              "Which bays of the formwork are still open, and when will the last one be checked?",
              "What could stop the deck being ready for the 05:00 pour on Tuesday?",
              "If you need more props, I can ask our store to release them today.",
              "So: props delivered Monday 07:00, deck ready for inspection Monday 15:00. I'll confirm this by email to you and the site manager."
            ],
            trap: "Don't you have enough men? Please don't tell me “no problem” again.",
            trapWhy: "A negative question plus a public complaint. You get a confusing “yes” and no information." },
          { disc: "mech", title: "Abdullah and the ductwork installer: Level 3 plant room",
            parts: [
              "Mr. Park Jin, thank you for your time. I'd like the plant room handover to go smoothly, and I need your view.",
              "Which duct sections are still open, and when will the last one be installed?",
              "What could stop us finishing the plant room by Wednesday at 16:00?",
              "I can ask the logistics team to give your crane slot priority tomorrow morning.",
              "So: crane slot Tuesday 07:00, ductwork complete Wednesday 14:00. I'll confirm by email to you and Mr. Kim."
            ],
            trap: "We need it ASAP, so just crack on and touch base later.",
            trapWhy: "Idioms and no deadline. Nobody knows what “ASAP” or “touch base” means in practice." }
        ] }
    ]
  },

  /* ---------------- 6 ---------------- */
  {
    title: "One Message, Three Listeners",
    blurb: "Report the same delay to a Korean director, a British consultant and a Saudi client. Same facts, different order, tone and channel.",
    skill: "Adapting the message",
    learn: [
      { type: "callout", title: "Same facts in all three:", text: "Level 5 pour moves from Sunday to Tuesday · cause: late fire-fighting material · recovery: extra night shift · no impact on the milestone." },
      { type: "cards", title: "One message, three listeners: report the same delay", eyebrow: "The facts stay identical; the order, tone and channel change",
        items: [
          { k: "MR. KIM · KOREAN JV DIRECTOR", h: "Formal and through the chain", p: "Formal title, respectful opening. Inform your line manager first. Lead with context, then the problem and your proposed solution. Avoid public criticism of his team; discuss privately.<br><br><span class='strong'>“Mr. Kim, I would like to inform you of a risk to the Level 5 pour, and propose a solution.”</span>", say: "Mr. Kim, I would like to inform you of a risk to the Level 5 pour, and propose a solution." },
          { k: "MS. HUGHES · BRITISH CONSULTANT", h: "Bottom line first", p: "First names are fine; still courteous. Bottom line first, then the reasons. Expect direct questions; give data. Understatement: “a bit of a concern” may mean serious.<br><br><span class='strong'>“Sarah, quick update: the Level 5 pour moves from Sunday to Tuesday. Here's why and what we're doing.”</span>", say: "Sarah, quick update: the Level 5 pour moves from Sunday to Tuesday. Here's why and what we're doing." },
          { k: "ENG. SAAD · SAUDI CLIENT", h: "Relationship and ownership", p: "Warm greeting and relationship first. Show ownership and commitment. Bring the plan and new date. Phone first, then the formal letter or email.<br><br><span class='strong'>“Eng. Saad, I wanted you to hear this from me first: we have a two-day delay on Level 5, and the recovery plan is ready.”</span>", say: "Eng. Saad, I wanted you to hear this from me first: we have a two-day delay on Level 5, and the recovery plan is ready." }
        ] }
    ],
    startLabel: "Sort the messages",
    games: [
      { type: "sort", title: "Who is each move or sentence best suited to?", hint: "Tap a card, then the listener it suits best.",
        bins: [
          { id: "kim", label: "Mr. Kim", sub: "Korean JV Director", col: "#C9B8F0" },
          { id: "sarah", label: "Ms. Hughes", sub: "British consultant", col: "#F2D592" },
          { id: "saad", label: "Eng. Saad", sub: "Saudi client", col: "#A9EBC8" }
        ],
        cards: [
          { t: "Inform your line manager before you contact him", b: "kim" },
          { t: "Lead with context, then the problem and your proposed solution", b: "kim" },
          { t: "Never criticise his team in public; discuss it privately", b: "kim" },
          { t: "“I would like to inform you of a risk to the Level 5 pour, and propose a solution.”", b: "kim" },
          { t: "Bottom line first, then the reasons", b: "sarah" },
          { t: "Expect direct questions; bring data", b: "sarah" },
          { t: "“a bit of a concern” may mean serious", b: "sarah" },
          { t: "“Quick update: the pour moves from Sunday to Tuesday. Here's why.”", b: "sarah" },
          { t: "Phone first, then the formal letter or email", b: "saad" },
          { t: "Warm greeting and relationship first", b: "saad" },
          { t: "Show ownership and commitment", b: "saad" },
          { t: "“I wanted you to hear this from me first.”", b: "saad" }
        ] },
      { type: "mcq", qlabel: "Adapt", items: [
        { q: "A British consultant says the design is “not ideal”. She probably means…", o: ["There is a real problem", "It is perfect", "She has no opinion"], why: "British understatement: “not ideal” or “a bit of a concern” can mean serious." },
        { q: "When you adapt a message for three listeners, what must never change?", o: ["The facts: dates, cause, recovery and impact", "The greeting", "The channel"], why: "Adapt order, tone and channel; never change the facts." },
        { q: "What is the best channel for telling Eng. Saad about the delay?", o: ["Phone first, then the formal letter or email", "A WhatsApp voice note only", "Wait for the monthly report"], why: "He should hear it from you first, then receive the formal record." },
        { q: "You must report a delay caused by Mr. Kim's own team. What is the best approach?", o: ["Raise it privately, with context and a proposed solution", "Raise it in the weekly meeting so everyone knows", "Email the client first"], why: "Avoid public criticism of his team. Go through the chain and discuss privately." }
      ] }
    ]
  },

  /* ---------------- 7 ---------------- */
  {
    title: "Be the Cultural Bridge",
    blurb: "Explain Saudi work culture to newcomers clearly and positively, and use the phrases that build trust across cultures.",
    skill: "Building trust",
    learn: [
      { type: "cards", title: "Explaining Saudi work culture to foreign colleagues", eyebrow: "Newcomers will ask you: answer clearly, positively and in good English",
        items: [
          { h: "The working week", p: "The weekend is Friday–Saturday. Many offices and sites work Sunday–Thursday. Plan international calls around this." },
          { h: "Prayer times", p: "Short breaks for prayer are part of the day. Schedule meetings around them and keep agendas tight." },
          { h: "Ramadan", p: "Working hours are reduced by law. Avoid scheduling lunches; plan heavy site work for cooler hours." },
          { h: "Hospitality", p: "Arabic coffee and dates open meetings. Accepting is polite; relationship time is not wasted time." },
          { h: "Summer heat", p: "Midday outdoor work bans apply in the hottest months. Pours are often scheduled at night or dawn." },
          { h: "Titles and greetings", p: "Use “Eng.” or “Dr.” with surnames until invited otherwise. A greeting in Arabic is always appreciated." }
        ] },
      { type: "phrases", title: "Checking, disagreeing and building trust across cultures", eyebrow: "Phrase bank",
        groups: [
          { h: "Checking without offending", items: ["“Just so I'm sure I explained it well, could you summarise the plan?”", "“What could stop us meeting that date?”", "“Which part is still open, and when will it close?”", "“Let me put that in writing so we all have the same version.”"] },
          { h: "Disagreeing up the hierarchy", items: ["“With respect, I see a risk I'd like to raise.”", "“Could I suggest another option for your consideration?”", "“I may be missing something, but the data shows…”", "“Would it be helpful if I prepared a short comparison?”"] },
          { h: "Building the relationship", items: ["“How are you finding Riyadh so far?”", "“Your team did excellent work on the Level 3 sleeves.”", "“If you ever need help with local approvals, call me.”", "“Let's have coffee after the meeting.”"] }
        ],
        note: "<b>Safe small-talk topics:</b> the project, family in general, food, sport, travel, the city. <b>Avoid:</b> politics, religion debates, salaries, comparing nationalities." }
    ],
    startLabel: "Start the challenge",
    games: [
      { type: "sort", title: "Sort the phrases and topics", hint: "Tap a card, then the box it belongs to.",
        bins: [
          { id: "check", label: "Checking", sub: "without offending" },
          { id: "dis", label: "Disagreeing", sub: "up the hierarchy" },
          { id: "rel", label: "Relationship", sub: "safe small talk" },
          { id: "avoid", label: "Avoid", sub: "unsafe topics", col: "#F2846F" }
        ],
        cards: [
          { t: "“Could you summarise the plan, so I'm sure I explained it well?”", b: "check" },
          { t: "“Let me put that in writing so we all have the same version.”", b: "check" },
          { t: "“Which part is still open, and when will it close?”", b: "check" },
          { t: "“With respect, I see a risk I'd like to raise.”", b: "dis" },
          { t: "“I may be missing something, but the data shows…”", b: "dis" },
          { t: "“Could I suggest another option for your consideration?”", b: "dis" },
          { t: "“How are you finding Riyadh so far?”", b: "rel" },
          { t: "“Your team did excellent work on the Level 3 sleeves.”", b: "rel" },
          { t: "Food, sport and travel", b: "rel" },
          { t: "Comparing nationalities", b: "avoid" },
          { t: "Asking about salaries", b: "avoid" },
          { t: "Politics and religion debates", b: "avoid" }
        ] },
      { type: "mcq", qlabel: "Bridge", items: [
        { q: "Ms. Elena Ruiz in Madrid wants a call on Friday afternoon. What do you explain?", o: ["The weekend here is Friday–Saturday; many sites work Sunday–Thursday", "Fridays are half days everywhere in the world", "Calls are not allowed on Fridays by law"], why: "Explain the working week clearly and propose a time that works for both teams." },
        { q: "A newcomer asks why a pour is scheduled at 03:00 in July. Best answer?", o: ["Midday outdoor work bans apply in the hottest months, so pours are often at night or dawn", "Saudi workers prefer to sleep in the day", "It is cheaper to pour at night"], why: "Explain the real reason, positively and accurately." },
        { q: "Mr. Kim asks how to schedule meetings during Ramadan. Best advice?", o: ["Working hours are reduced by law; avoid lunches and plan heavy site work for cooler hours", "Cancel all meetings for the month", "Schedule long lunch meetings to build relationships"], why: "Give clear, practical guidance in good English." },
        { q: "A visitor is offered Arabic coffee and dates before the meeting. What do you tell him?", o: ["Accepting is polite; relationship time is not wasted time", "Refuse politely to save time", "It's only for senior managers"], why: "Hospitality opens meetings. Explain it as a positive part of the culture." },
        { q: "How should a new British engineer address the client representative?", o: ["“Eng. Al-Dossary”, until invited to use his first name", "“Saad”, because British style is informal", "“Hey boss”"], why: "Use “Eng.” or “Dr.” with surnames until invited otherwise." }
      ] }
    ]
  },

  /* ---------------- 8 BOSS ---------------- */
  {
    title: "Boss Level: The Hidden No",
    blurb: "Get a real commitment from a subcontractor who will not say “no” directly. Discover his secret problem without loss of face.",
    skill: "Performance",
    boss: true,
    learn: [
      { type: "scenario", title: "The role-play", text: { civil: "Wednesday, 14:00. The Level 6 pour is planned for Sunday 05:00. Mr. Li Wei's MEP team must close every sleeve in the slab before your concrete can go in. He has said “yes, no problem” twice this week. He has a secret problem. You have four minutes alone with him before the coordination meeting.", elec: "Wednesday, 14:00. The Level 6 pour is planned for Sunday 05:00, and your cable sleeves and earthing points must be installed by Mr. Li Wei's MEP team first. He has said “yes, no problem” twice this week. He has a secret problem. You have four minutes alone with him before the coordination meeting.", mech: "Wednesday, 14:00. The Level 6 pour is planned for Sunday 05:00, and the chilled-water pipe sleeves must be installed by Mr. Li Wei's MEP team first. He has said “yes, no problem” twice this week. He has a secret problem. You have four minutes alone with him before the coordination meeting." } },
      { type: "cards", title: "Your role cards", eyebrow: "Card A vs Card B", cols: 2,
        items: [
          { k: "CARD A · WAHAT ENGINEER (YOU)", h: "Get a reliable date", p: "Meet privately and open with respect · Use at least three open, specific questions · Offer help to remove the obstacle · Close with a readback: who, what, when · Say how you will confirm it in writing." },
          { k: "CARD B · MR. LI WEI, SUBCONTRACTOR MANAGER", h: "Protect face", p: "Has a secret problem (3 workers absent / material held at customs / his own manager has not approved overtime) · Answers yes/no questions with “Yes, no problem” · Reveals the problem only to open, respectful questions · If you blame him, he becomes silent." }
        ] },
      { type: "checklist", title: "Success criteria", eyebrow: "Scored by the observer",
        items: ["Problem discovered", "No loss of face", "Three open questions", "Help offered", "Clear readback with date and time"] }
    ],
    startLabel: "Start the 4-minute clock",
    games: [
      { type: "boss", title: "Site office · Wednesday 14:00", clock: 240,
        clockNote: "You have four minutes before the coordination meeting starts. Finishing early earns extra speed points.",
        meters: ["Mr. Li's trust", "Reliable commitment"],
        winAt: 75,
        criteria: [
          { id: "face", label: "Meet privately and open with respect" },
          { id: "open", label: "At least three open, specific questions", need: 3 },
          { id: "found", label: "Secret problem discovered" },
          { id: "help", label: "Help offered to remove the obstacle" },
          { id: "readback", label: "Clear readback with date, time and written confirmation" },
          { id: "noinv", label: "No blame and no loss of face" }
        ],
        intro: "Mr. Li has a secret problem. He will only reveal it to open, respectful questions. If you blame him, he goes silent.",
        stages: [
          { t: "Opening", say: [{ w: "Mr. Li Wei", x: "Eng., you wanted to see me? The meeting is at 14:30." }],
            o: [
              { x: "“Mr. Li, thank you for making time before the meeting. I want the Level 6 pour to go smoothly, and I need your experience for that.”", c: 15, ok: 1, crit: "face", fb: "Private, respectful, and a shared goal. He relaxes." },
              { x: "“Mr. Li, we need to talk about Level 4. Your team let everyone down.”", c: -15, inv: 1, fb: "Blame first. He loses face and stops talking." },
              { x: "“Let's discuss this in the main meeting with everyone, so Mr. Kim can hear.”", c: -10, fb: "A public setting makes it impossible for him to admit a problem." }
            ] },
          { t: "The bare yes", say: [{ w: "Mr. Li Wei", x: "Yes, yes. Level 6 no problem. We finish." }],
            o: [
              { x: { civil: "“I'm glad. Could you walk me through it? Which sleeves are still open, and when will the last one be fixed?”", elec: "“I'm glad. Could you walk me through it? Which cable sleeves and earthing points are still open, and when will the last one be fixed?”", mech: "“I'm glad. Could you walk me through it? Which chilled-water sleeves are still open, and when will the last one be fixed?”" }, c: 15, ok: 1, crit: "open", fb: "An open, specific question. A “yes” cannot answer it." },
              { x: "“Great. So you can finish by Saturday, yes?”", c: -8, fb: "A closed question invites another empty “yes”." },
              { x: "“Don't you have any problems this time?”", c: -10, fb: "A negative question. “Yes” could mean anything." }
            ] },
          { t: "Probing", say: [{ w: "Mr. Li Wei", x: "Hmm… zone A finished. Zone B, maybe Saturday. Maybe." }],
            o: [
              { x: "“Thank you, that's helpful. What could stop zone B finishing by Saturday noon?”", c: 15, ok: 1, crit: "open", fb: "Gives him permission to name the obstacle without losing face." },
              { x: "“Maybe is not good enough, Mr. Li.”", c: -12, inv: 1, fb: "Pressure and blame. He goes quiet." },
              { x: "“OK, Saturday then. Thank you.”", c: -8, fb: "You accepted a “maybe” as a commitment. That is how Level 4 failed." }
            ] },
          { t: "Silence", say: [{ w: "Mr. Li Wei", x: "(He looks at the drawing and says nothing for a few seconds.)" }],
            o: [
              { x: "“Take your time. I'd really value your view: what does your team need to finish zone B?”", c: 15, ok: 1, crit: "open", fb: "Patient and respectful. Silence often means he is deciding whether to trust you." },
              { x: "“Your silence tells me everything. I'll report it to Mr. Kim.”", c: -15, inv: 1, fb: "A threat. Now he will say nothing at all." },
              { x: "“So nothing is stopping you. Good.”", c: -10, fb: "Silence is not agreement." }
            ] },
          { t: "The secret", say: [{ w: "Mr. Li Wei", x: "The… the sleeve material for zone B is held at customs in Dammam. My office says maybe next week." }],
            o: [
              { x: "“Thank you for telling me, that really helps. I can ask our procurement team to call the customs agent today and push for clearance.”", c: 15, ok: 1, crit: ["found", "help"], fb: "Thanks, then help instead of blame. The problem is now shared." },
              { x: "“Why didn't you tell us this last week? This is your responsibility.”", c: -12, inv: 1, fb: "True, but useless now. Blame closes the conversation." },
              { x: "“Then the pour is cancelled. I'll tell everyone.”", c: -10, fb: "You found the problem but offered no solution." }
            ] },
          { t: "Finding the date", say: [{ w: "Mr. Li Wei", x: "If procurement can help… maybe material arrives Thursday." }],
            o: [
              { x: "“If the material is on site Thursday at 08:00, what time can your team finish zone B?”", c: 15, ok: 1, crit: "open", fb: "A conditional, specific question. Now you will get a real time." },
              { x: "“So you'll finish on time, inshallah?”", c: -6, fb: "Too vague, and to him it may sound like “maybe”." },
              { x: "“Just do your best.”", c: -8, fb: "“Best” is not a date." }
            ] },
          { t: "Readback", say: [{ w: "Mr. Li Wei", x: "Material Thursday morning, we finish Friday night shift. Saturday 10:00 all sleeves ready for inspection." }],
            o: [
              { x: "“Excellent. So: procurement calls customs today; material on site Thursday 08:00; all zone B sleeves ready for inspection Saturday 10:00. I'll confirm this by email to you and Mr. Kim, with procurement in copy.”", c: 15, ok: 1, crit: "readback", fb: "Who, what, when, and in writing. This is a real commitment." },
              { x: "“Great, Saturday then. Thanks!”", c: -8, fb: "No readback and nothing in writing. Spoken English fades." },
              { x: "“Perfect. I'll touch base with you ASAP.”", c: -10, fb: "Idioms and no deadline. Use Global English." }
            ] },
          { t: "Mr. Kim asks", say: [{ w: "Mr. Kim Ji-ho", x: "(At 14:30, in the coordination meeting.) Is Level 6 under control? Last time we lost the pour. Who failed to communicate?" }],
            o: [
              { x: "“Mr. Kim, Mr. Li and I agreed a plan before the meeting. Material is held at customs; procurement is helping. All sleeves will be ready for inspection Saturday 10:00, and the pour stays on Sunday. I will send the confirmation today.”", c: 15, ok: 1, fb: "Facts, a shared plan and no public blame. Mr. Li keeps face and Mr. Kim gets the risk and the solution." },
              { x: "“Mr. Li's team failed last time, and again they had a customs problem they didn't tell us about.”", c: -15, inv: 1, fb: "Public criticism of a partner. You win the point and lose the relationship." },
              { x: "“Everything is fine, no problem.”", c: -10, fb: "Now you are the one hiding a risk." }
            ] }
        ],
        win: { w: "Mr. Kim Ji-ho", x: "Good. A clear plan, and the risk is managed. Please send the confirmation to everyone today." },
        lose: { w: "Mr. Kim Ji-ho", x: "I am not confident in this plan. I want a full written report on Level 6 by tomorrow morning." },
        winTitle: "You got a real commitment.",
        loseTitle: "The commitment is still not reliable.",
        perform: "In pairs, play it live: A must get a reliable date; B draws a secret problem card (3 workers absent / material held at customs / manager has not approved overtime). Observer scores the five success criteria. 2 rounds × 7 min + 6 min feedback; swap roles with a new problem."
      }
    ]
  }
  ]
};
