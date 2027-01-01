/* Module 17 · Engineering the Vision · Mission 03: Hybrid & Digital */
window.MISSION = {
  num: "03",
  week: "Week 2 · Collaborate",
  headline: "The Project Lives <em>Online</em>",
  intro: "Designers in Madrid, partners in Seoul, the site in Riyadh. Your meetings, models and messages must work across screens. Win seven stations, chair the Wednesday coordination meeting, and earn the <b>Digital Collaborator</b> badge.",
  scenario: "Wednesday 11:00 Riyadh time. The weekly design coordination is on Teams: Elena (BIM) in Madrid, the façade designer in Seoul, eight people in the site office around one laptop. The BIM model shows 47 clashes between ducts and beams. Meanwhile the site WhatsApp group has 312 unread messages. You are chairing.",
  objectives: [
    "Choose the right digital channel for every message",
    "Chair a hybrid coordination meeting that ends in decisions",
    "Talk through a BIM model clearly and write chat messages people act on"
  ],
  badge: "Digital Collaborator",
  certSkills: "Channel choice · Hybrid meetings · Talking through BIM · Chat and status updates",
  keep: [
    "Choose the channel with the Channel Matrix; never approve in chat",
    "Hybrid meetings: remote first, name people, end with a readback",
    "Describe the model with level, grid, element and elevation",
    "Chat: point first, one topic, owner and deadline",
    "Update seniors with Status · Done · Next · Risks · Help"
  ],
  portfolio: "Chair (or observe) one real online meeting at work this week. Submit (1) your agenda with “decisions needed”, (2) the 5-line update you sent afterwards, and (3) three phrases from the bank you actually used.",
  next: { href: "../mission04/", label: "Next: Mission 04 · Your AI Co-Pilot" },

  stations: [
  /* ---------------- 1 ---------------- */
  {
    title: "The Cost of Disconnection",
    blurb: "Why a third of the week disappears into poor information, and the four digital habits that win it back.",
    skill: "Awareness",
    startLabel: "I've read the infographic",
    learn: [
      { type: "tiles", title: "A third of the week is lost to poor information", eyebrow: "Infographic",
        items: [
          { big: "14+ h", p: "per week of construction professionals' time lost to non-productive activity such as looking for project data and resolving mistakes" },
          { big: "48%", p: "of rework traced to poor project data and miscommunication" },
          { big: "312", p: "unread messages in the WAHAT site WhatsApp group this morning. Somewhere in there is a decision nobody can find.", small: "WAHAT scenario" },
          { p: "Every hour spent searching chat for the current drawing is an hour not spent engineering. The fix is not more messages. It is the right message, in the right channel, with the right owner.", wide: true }
        ],
        src: "Source: FMI and Autodesk, “Construction Disconnected” (2018, US survey)." },
      { type: "checklist", title: "The digital fix", eyebrow: "Four habits",
        items: [
          "One source of truth: the CDE, not WhatsApp, holds the current drawing",
          "Meetings end in decisions, owners and dates, published within 24 h",
          "Messages are searchable: clear subject, one topic",
          "Models over words: share the screen and point"
        ] }
    ],
    games: [
      { type: "mcq", qlabel: "Question", items: [
        { q: "Where should the current, approved drawing live?", o: ["In the CDE, the single source of truth", "Pinned in the site WhatsApp group", "On the site engineer's laptop desktop"], why: "One source of truth: the CDE holds the current drawing. Chat copies go out of date the moment a revision is issued." },
        { q: "According to FMI / Autodesk, what share of rework is traced to poor data and miscommunication?", o: ["48%", "8%", "84%"], why: "48%. Almost half of rework starts as an information problem, not a technical one." },
        { q: "Construction professionals lose more than how many hours a week to poor information?", o: ["14", "4", "40"], why: "14+ hours per week: roughly a third of the working week." },
        { q: "A coordination meeting ends. When should minutes and actions be published?", o: ["Within 24 hours, in the CDE or Teams", "At the next weekly meeting", "Only if someone asks for them"], why: "Meetings end in decisions, owners and dates, published within 24 h." },
        { q: "Two engineers disagree about where a duct goes. What is the fastest way to align them online?", o: ["Share the model on screen and point to the exact location", "Write a long email describing the route", "Send a voice note explaining it"], why: "Models over words: share the screen and point." },
        { q: "What makes a project message searchable later?", o: ["A clear subject and one topic per message", "Lots of emoji so it stands out", "Writing all updates in one long daily message"], why: "Clear subject, one topic. Mixed messages cannot be found or acted on." }
      ]}
    ]
  },

  /* ---------------- 2 ---------------- */
  {
    title: "The Channel Matrix",
    blurb: "Urgency × formal weight. Put every WAHAT message into the right channel, and never cross the three red lines.",
    skill: "Channel choice",
    learn: [
      { type: "cards", title: "The Channel Matrix: urgency × formal weight", eyebrow: "Choosing the wrong channel is the most common digital mistake", cols: 2,
        items: [
          { k: "HIGH FORMAL WEIGHT · LOW URGENCY", h: "CDE transmittal or formal letter", p: "Drawings, approvals, instructions, variations. Controlled and traceable." },
          { k: "HIGH FORMAL WEIGHT · HIGH URGENCY", h: "Call now, then confirm in writing", p: "Urgent safety or contractual issue: speak first, record within the hour." },
          { k: "LOW FORMAL WEIGHT · LOW URGENCY", h: "Email or Teams post", p: "Updates, questions, coordination. Searchable, with clear subject lines." },
          { k: "LOW FORMAL WEIGHT · HIGH URGENCY", h: "Chat, radio or quick call", p: "Fast logistics: “Pump arriving 06:10, gate 3.” Never for approvals." }
        ],
        note: "If unsure, ask: <b style=\"color:var(--gold2)\">“Would I show this in a dispute?”</b> If yes, it belongs in a controlled, written channel." },
      { type: "checklist", title: "Three red lines", eyebrow: "Never",
        items: [
          { t: "No approvals or instructions by WhatsApp alone", bad: true },
          { t: "No technical data in voice notes: numbers get lost", bad: true },
          { t: "No bad news by email only to a senior client: call first", bad: true }
        ] }
    ],
    games: [
      { type: "sort", label: "Channel sort", title: "Put each WAHAT message into the right channel",
        hint: "Tap a message, then tap the channel it should go through.",
        bins: [
          { id: "cde", label: "CDE / formal letter", sub: "Formal, not urgent" },
          { id: "call", label: "Call, then confirm", sub: "Formal and urgent" },
          { id: "mail", label: "Email / Teams post", sub: "Routine coordination" },
          { id: "chat", label: "Chat / radio / call", sub: "Fast logistics" }
        ],
        cards: [
          { t: "Revision D of the Level 3 structural drawings", b: "cde" },
          { t: "Consultant approval of a rebar change", b: "cde" },
          { t: "A variation instruction to the MEP subcontractor", b: "cde" },
          { t: "Scaffold collapse risk at grid F/2: stop work now", b: "call" },
          { t: "Telling the client the energisation date will slip", b: "call" },
          { t: "A crane hit a live cable: urgent safety stop", b: "call" },
          { t: "Weekly progress update to the design team", b: "mail" },
          { t: "Question to Elena about the next clash-review date", b: "mail" },
          { t: "Sharing the agenda for Wednesday's coordination", b: "mail" },
          { t: "Concrete pump arriving 06:10 at gate 3", b: "chat" },
          { t: "Crane lift starting in ten minutes, clear zone B", b: "chat" },
          { t: "Water tanker at the east gate now", b: "chat" }
        ] },
      { type: "mcq", qlabel: "Red line", items: [
        { q: "The consultant approves a rebar change. Which channel?", o: ["Formal transmittal or letter through the CDE", "WhatsApp group", "Voice note to the site engineer"], why: "Approvals are formal and must be controlled and traceable. Mission 03 quiz, Q1." },
        { q: "You need to send revised opening dimensions to the site team. Which is right?", o: ["Write them: “650 × 450 mm, centre 1.2 m east of grid C. Sketch attached.”", "Send a two-minute voice note with the dimensions", "Call and read the numbers aloud"], why: "Red line: no technical data in voice notes. Numbers in writing cannot be misheard." },
        { q: "The commissioning date will slip by two weeks. How do you tell Eng. Saad, the client representative?", o: ["Call him first, then confirm by email", "Email only, so there is a record", "Post it in the project WhatsApp group"], why: "Red line: no bad news by email only to a senior client. Call first, then confirm in writing." },
        { q: "A contractor messages: “OK go ahead with the change.” Is that an approval?", o: ["No. Approvals and instructions must go through a formal, controlled channel", "Yes, if it was sent by a manager", "Yes, if you screenshot it"], why: "Chat is not approval. Confirm formal matters by CDE, letter or email." },
        { q: "Which question helps you choose the channel when you are unsure?", o: ["“Would I show this in a dispute?”", "“Which app is fastest?”", "“Which channel does my manager like?”"], why: "If you would need it as evidence in a dispute, it belongs in a controlled, written channel." },
        { q: "An urgent safety issue needs action now. What is the right sequence?", o: ["Speak first, then record it in writing within the hour", "Write a formal letter and wait for a reply", "Post in chat and hope someone reads it"], why: "High urgency + high formal weight: call now, then confirm in writing." }
      ]}
    ]
  },

  /* ---------------- 3 ---------------- */
  {
    title: "The Hybrid Meeting Framework",
    blurb: "Before, Start, During, Close, After: most meetings fail before they start or after they end.",
    skill: "Chairing",
    learn: [
      { type: "steps", title: "The hybrid meeting that ends in decisions", eyebrow: "Five stages",
        items: [
          { k: "1", h: "Before", p: "Agenda with decisions needed, sent 24 h ahead. Pre-read and model view links. Fair time slot across zones." },
          { k: "2", h: "Start", p: "Tech check. Assign chair, scribe, chat monitor. Remote people speak first." },
          { k: "3", h: "During", p: "One speaker at a time. Name people to invite them in. Share the screen; say where you are pointing." },
          { k: "4", h: "Close", p: "Read back decisions, owners and dates. Agree what goes into the formal record." },
          { k: "5", h: "After", p: "Minutes and action list within 24 h in the CDE or Teams. Chase overdue actions." }
        ],
        note: "Most meetings fail before they start (no agenda, no decisions named) or after they end (no minutes, no chasing)." },
      { type: "model", title: "The chair's opening line", eyebrow: "Model",
        text: "“Good morning everyone, and good morning Elena in Madrid and Mr. Choi in Seoul. We have 45 minutes and three decisions to make: the duct route on Level 3, the façade bracket type, and the clash-review date. Mr. Choi, could we start with you, as it's late in Seoul?”",
        note: "Greets remote people by name and city · time · purpose · decisions · remote first." }
    ],
    games: [
      { type: "order", label: "Meeting builder", title: "Build the meeting", slots: ["Before", "Start", "During", "Close", "After"],
        hint: "Tap an action, then tap the stage where it belongs.",
        rounds: [
          { title: "Round 1 · The Wednesday coordination", parts: [
            "Send the agenda with three decisions needed, 24 h ahead, with the model link",
            "Run a tech check and assign a scribe and a chat monitor",
            "Share the Level 3 model and say: “We're looking at grid C/4”",
            "Read back each decision with its owner and date",
            "Publish the minutes and action list in the CDE within 24 h"],
            trap: "Approve the duct reroute in the WhatsApp group so nobody waits",
            trapWhy: "Chat is not approval. Decisions go into the minutes and the CDE." },
          { title: "Round 2 · The façade bracket review", parts: [
            "Pick a time slot that is fair for Riyadh, Madrid and Seoul",
            "Invite Mr. Choi in Seoul to speak first, as it is late there",
            "Name the silent subcontractor and ask for his view",
            "Agree what goes into the formal record",
            "Chase the overdue actions from last week"],
            trap: "Let the most senior person in the room speak first and longest",
            trapWhy: "Remote participants usually speak first. Seniority in the room is not the rule." }
        ] },
      { type: "mcq", qlabel: "Chair check", items: [
        { q: "In a hybrid meeting, who should usually speak first?", o: ["Remote participants", "The most senior person in the room", "Whoever is loudest"], why: "Remote people speak first, otherwise the room takes over. Mission 03 quiz, Q2." },
        { q: "What should an agenda include that most agendas forget?", o: ["The decisions needed", "A list of everyone's job titles", "The weather forecast for the site"], why: "An agenda with decisions needed tells people to come prepared to decide, not just to discuss." },
        { q: "Which three roles should you assign at the start?", o: ["Chair, scribe, chat monitor", "Chair, timekeeper, photographer", "Chair, translator, IT manager"], why: "Chair, scribe and chat monitor. The chat monitor makes sure online questions are not lost." },
        { q: "What makes a good close?", o: ["A readback of decisions, owners and dates", "“Thanks, everyone, see you next week”", "Asking if anyone has anything else to say"], why: "Read back decisions, owners and dates, and agree what goes into the formal record." }
      ]}
    ]
  },

  /* ---------------- 4 ---------------- */
  {
    title: "Phrase Bank: Online and Hybrid",
    blurb: "Manage the technology, include remote people, and drive to decisions with the right sentence at the right moment.",
    skill: "Meeting language",
    learn: [
      { type: "phrases", title: "The language of online and hybrid meetings", eyebrow: "Phrase bank",
        groups: [
          { h: "Managing the technology", items: ["“Elena, I think you're on mute.”", "“You're breaking up. Could you type that in the chat?”", "“Can everyone see my screen? I'm sharing the Level 3 model.”", "“I'll drop off and rejoin. Back in one minute.”"] },
          { h: "Including remote people", items: ["“Mr. Choi, before we move on, what's your view?”", "“Let me read a question from the chat…”", "“For those online: we're looking at grid C/4.”", "“Could people in the room use the microphone, please?”"] },
          { h: "Driving to decisions", items: ["“We need a decision on this today. What are the options?”", "“Can we agree that option B is the way forward?”", "“Who will own this, and by when?”", "“Let me read back what we decided…”"] }
        ],
        note: "On camera: look at the lens when you make your key point, keep the light in front of you, and mute when not speaking." }
    ],
    games: [
      { type: "twostep", label: "Live moments", qlabel: "Moment",
        step1: "What does the chair need to do here?", step2: "Choose the best thing to say",
        types: ["Manage the technology", "Include remote people", "Drive to a decision"],
        items: [
          { who: "Ms. Elena Ruiz (Madrid)", q: "(Elena's lips are moving but there is no sound.)", type: 0,
            o: ["“Elena, I think you're on mute.”", "“Elena, we can't hear anything, your internet is bad.”", "(Carry on without her.)"], why: "Name the person and the problem politely." },
          { who: "Mr. Choi (Seoul)", q: "“The bracket … [frozen] … load … [frozen] … tested.”", type: 0,
            o: ["“You're breaking up. Could you type that in the chat?”", "“Sorry, what? Say it again, louder.”", "“OK, thanks, Mr. Choi.” (you didn't understand)"], why: "Move to a written channel so nothing important is lost." },
          { who: "Site office", q: "(Eight people around one laptop are talking at once. Madrid and Seoul can't follow.)", type: 1,
            o: ["“Could people in the room use the microphone, please, one at a time?”", "“Everyone quiet!”", "(Turn up the laptop volume.)"], why: "One speaker at a time, through the microphone, so remote people can follow." },
          { who: "Chat monitor", q: "“There's a question in the chat from the façade team.”", type: 1,
            o: ["“Let me read a question from the chat…”", "“We'll look at the chat after the meeting.”", "“They can ask at the end if they still need to.”"], why: "Chat questions are part of the meeting. Read them aloud." },
          { who: "You, sharing the model", q: "(You are pointing at a clash with your mouse. Remote people see only a crowded model.)", type: 1,
            o: ["“For those online: we're looking at Level 3, grid C/4.”", "“Look here, this one.”", "“You can see the problem, right?”"], why: "Say where you are pointing: level and grid." },
          { who: "Two engineers", q: "(The discussion about the duct route has gone in circles for ten minutes.)", type: 2,
            o: ["“We need a decision on this today. What are the options?”", "“Let's discuss it again next week.”", "“I'll decide later and let you know.”"], why: "Name the decision needed and ask for options." },
          { who: "The room", q: "(Everyone seems to prefer option B, but no one has said so.)", type: 2,
            o: ["“Can we agree that option B is the way forward? Who will own this, and by when?”", "“So, maybe option B?”", "“OK, moving on.”"], why: "Make the agreement explicit, then give it an owner and a date." },
          { who: "Mr. Choi (Seoul)", q: "(He has been silent for 20 minutes. The bracket decision affects his design.)", type: 1,
            o: ["“Mr. Choi, before we move on, what's your view?”", "“If anyone online has a comment, speak up.”", "(Assume silence means he agrees.)"], why: "Name people to invite them in. Silence is not agreement." }
        ] }
    ]
  },

  /* ---------------- 5 ---------------- */
  {
    title: "Talking Through the Model",
    blurb: "Federated model, hard and soft clashes, LOD, CDE, digital twin: describe any clash by level, grid, element and elevation.",
    skill: "BIM language",
    learn: [
      { type: "table", title: "Talking through a model: the words you need", eyebrow: "Vocabulary · digital construction",
        cols: ["Term", "Meaning in plain English", "Example sentence"],
        rows: [
          ["Federated model", "All discipline models combined into one view", "“In the federated model the duct and the beam overlap.”"],
          ["Hard / soft clash", "Physical overlap / not enough clearance space", "“It's a soft clash: no access space for the valve.”"],
          ["LOD", "Level of Development: how detailed and reliable an element is", "“The façade is only LOD 300, so the brackets aren't modelled yet.”"],
          ["CDE", "Common Data Environment: the single approved document platform", "“Please upload revision D to the CDE, not the chat.”"],
          ["Digital twin", "A live digital copy of the built asset, fed by sensor data", "“The cooling plant's digital twin will show live energy use.”"],
          ["Grid / level / elevation", "The location system: grid lines, floors, heights", "“Level 3, grid C/4, at elevation plus 3.45.”"]
        ] },
      { type: "dialogue", title: "Resolving a clash live in the model", eyebrow: "Real scenario · model dialogue",
        setting: "Hybrid coordination meeting. Elena shares the federated model from Madrid. Abdullah (mechanical) and Faisal (civil) are on site.",
        lines: [
          { w: "Ms. Elena Ruiz", x: "Clash 12: on Level 3 at grid C/4, the main supply duct passes through beam B3-14. It's a hard clash of about 150 mm.", col: "#7CC6E8" },
          { w: "Eng. Abdullah Al-Harbi", x: "I see it. The duct is 1,200 by 600. Could we drop it below the beam? What's the clear height under the beam, Elena?", col: "var(--mech)" },
          { w: "Ms. Elena Ruiz", x: "Bottom of beam is at plus 3.45. Ceiling level is plus 2.85, so you have 600 mm. Minus insulation, about 550.", col: "#7CC6E8" },
          { w: "Eng. Abdullah Al-Harbi", x: "Too tight with insulation. Faisal, could we pass through the beam?", col: "var(--mech)" },
          { w: "Eng. Faisal Al-Otaibi", x: "Not near the support: that's the high-shear zone. I could accept an opening closer to mid-span, at mid-depth, about 1.2 m to the east, but I need the structural designer to confirm.", col: "var(--civil)" },
          { w: "Eng. Abdullah Al-Harbi", x: "Then let's reroute 1.2 m east. Elena, can you model that option by Thursday? I'll send the revised route today.", col: "var(--mech)" },
          { w: "Eng. Faisal Al-Otaibi", x: "Agreed. Decision: option to reroute east, subject to structural confirmation. Owners: Abdullah, Elena and me. Due Thursday.", col: "var(--civil)" }
        ],
        notice: ["Precise location: level, grid, element ID", "Levels said as “plus 3.45”", "Conditional agreement: “subject to”", "Ends with decision, owners and date"] }
    ],
    games: [
      { type: "memory", label: "Term memory", title: "Memory match: BIM term ↔ meaning", pairs: [
        { t: "Federated model", d: "All discipline models combined into one view", ar: "النموذج الموحّد" },
        { t: "Hard clash", d: "Two elements physically overlap", ar: "تعارض فعلي" },
        { t: "Soft clash", d: "Not enough clearance for access or insulation", ar: "تعارض في الخلوص" },
        { t: "LOD", d: "How detailed and reliable an element is", ar: "مستوى التطوير" },
        { t: "CDE", d: "The single approved document platform", ar: "بيئة البيانات المشتركة" },
        { t: "Digital twin", d: "A live digital copy fed by sensor data", ar: "التوأم الرقمي" },
        { t: "Elevation", d: "A height, said as “plus 3.45”", ar: "المنسوب" },
        { t: "Grid", d: "Lines that locate a point on plan, e.g. C/4", ar: "شبكة المحاور" }
      ] },
      { type: "mcq", qlabel: "Model talk", items: [
        { q: "A “soft clash” means…", o: ["Not enough clearance for access or insulation", "Two elements physically overlap", "A minor argument in the meeting"], why: "A hard clash is a physical overlap; a soft clash is missing clearance. Mission 03 quiz, Q3." },
        { q: "How should you say the elevation 3.45 m above datum in a meeting?", o: ["“plus 3.45”", "“three hundred forty-five”", "“around three and a half, roughly”"], why: "Levels are said as “plus 3.45” so nobody confuses them with dimensions." },
        { q: "Which description lets remote people find the clash immediately?", o: ["“Level 3, grid C/4, duct versus beam B3-14.”", "“The duct near the big beam on the third floor.”", "“This one here, where my mouse is.”"], why: "Precise location: level, grid, element ID." },
        { q: "In the model dialogue, why does Faisal say “subject to structural confirmation”?", o: ["He agrees, but only on condition that the structural designer confirms", "He refuses the proposal", "He wants to delay the decision to next month"], why: "Conditional agreement keeps the meeting moving without promising what is not yet checked." },
        { q: { civil: "Abdullah asks you to pass a duct through a beam near the support. What do you say?", elec: "Abdullah asks whether his duct can run through your cable tray zone at Level 3. What is the most professional answer?", mech: "The clear height under beam B3-14 is 600 mm and your duct is 600 mm deep plus insulation. What do you say?" },
          o: { civil: ["“Not near the support: that's the high-shear zone. I could accept an opening closer to mid-span, at mid-depth, subject to the structural designer.”", "“No problem, just cut it.”", "“I don't know, ask someone else.”"],
               elec: ["“Let me check the clearance in the federated model. Can Elena show Level 3, grid C/4, with the cable trays visible?”", "“Sure, ducts and cables can touch, it's fine.”", "“That's not my problem, it's a mechanical issue.”"],
               mech: ["“Too tight with insulation. Could we look at rerouting, or passing through the beam away from the supports if the structural designer agrees?”", "“It fits, roughly. We'll squeeze it in on site.”", "“I'll decide on site next week.”"] },
          why: "Use precise, checkable language and propose a conditional option." },
        { q: "“The façade is only LOD 300, so the brackets aren't modelled yet.” What does this tell you?", o: ["The façade model is not detailed enough yet to check the brackets", "The façade has 300 brackets", "The façade is 300 mm thick"], why: "LOD (Level of Development) tells you how detailed and reliable an element is." },
        { q: "How does Faisal end the clash discussion?", o: ["With a decision, owners and a due date", "With “Let's think about it”", "By asking for a new meeting"], why: "Every model discussion ends with decision, owners and date: “Owners: Abdullah, Elena and me. Due Thursday.”" }
      ]}
    ]
  },

  /* ---------------- 6 ---------------- */
  {
    title: "Chat That Works",
    blurb: "Eight rules for Teams and WhatsApp, and a clinic that turns noise into messages people act on.",
    skill: "Chat writing",
    learn: [
      { type: "cards", title: "Eight rules for Teams and WhatsApp on projects", eyebrow: "Your chat messages are project records",
        items: [
          { k: "1", h: "Lead with the point", p: "First line = what you need: “DECISION NEEDED: L3 duct route”." },
          { k: "2", h: "One topic per message", p: "Mixing three issues means two get ignored." },
          { k: "3", h: "Tag the owner and deadline", p: "“@Elena please confirm by Thu 12:00.”" },
          { k: "4", h: "Label every photo", p: "Location, grid, date and what to look at." },
          { k: "5", h: "Never a bare “Hi”", p: "Say hello and the request in the same message." },
          { k: "6", h: "Chat is not approval", p: "Confirm formal matters by CDE, letter or email." },
          { k: "7", h: "Respect time", p: "Avoid late-night messages, prayer times and weekends unless urgent." },
          { k: "8", h: "Pin the decisions", p: "Summarise decisions weekly and move them into the minutes or CDE." },
          { k: "TEST", h: "Before you send", p: "Could someone who joins the project next month understand this message without asking you?" }
        ] },
      { type: "compare", title: "Chat messages: from noise to action", eyebrow: "Language clinic",
        rows: [
          ["“Hi”", "“Hi Elena, can you share the latest L3 MEP model link before tomorrow's 11:00 meeting? Thanks.”", "Greeting and request together; clear deadline."],
          ["“See photo. Problem!!!”", "“L3, grid C/4, duct vs beam B3-14 (photo). Installation stopped. @Abdullah please advise route by 14:00.”", "Location, impact, owner and time. No panic punctuation."],
          ["“OK go ahead with the change.”", "“Agreed in principle. Please submit the RFI through the CDE so the consultant can approve formally.”", "Keeps approval in the controlled channel."],
          ["“[2-minute voice note with dimensions]”", "“Revised opening: 650 × 450 mm, centre 1.2 m east of grid C. Sketch attached.”", "Numbers in writing cannot be misheard."]
        ] }
    ],
    games: [
      { type: "match", label: "Rule match", title: "Match each weak message to the rule it breaks", hint: "Tap a rule on the left, then the message that breaks it on the right.",
        pairs: [
          { t: "Lead with the point", d: "“Good morning all, hope you are well, regarding several things from yesterday, and also…” (the request is in line 6)" },
          { t: "One topic per message", d: "“Duct clash L3 + crane booking Sunday + who has the gate key + façade samples?”" },
          { t: "Tag the owner and deadline", d: "“Someone needs to check the cable tray route.”" },
          { t: "Label every photo", d: "“[photo]” with no text" },
          { t: "Never a bare “Hi”", d: "“Hi” … (then nothing for 20 minutes)" },
          { t: "Chat is not approval", d: "“OK go ahead with the change.”" },
          { t: "Respect time", d: "A non-urgent question about bracket finishes sent at 23:40 on Thursday night" },
          { t: "Pin the decisions", d: "Three weeks later nobody can find which duct route was agreed in the chat" }
        ] },
      { type: "mcq", qlabel: "Clinic", items: [
        { q: "Choose the message people will act on.", o: ["“L3, grid C/4, duct vs beam B3-14 (photo). Installation stopped. @Abdullah please advise route by 14:00.”", "“See photo. Problem!!!”", "“There's an issue with a duct somewhere on L3, please check when you can.”"], why: "Location, impact, owner and time. No panic punctuation." },
        { q: "Choose the best first message to Elena.", o: ["“Hi Elena, can you share the latest L3 MEP model link before tomorrow's 11:00 meeting? Thanks.”", "“Hi”", "“Hi Elena, are you free?”"], why: "Greeting and request together, with a clear deadline." },
        { q: "The subcontractor asks to change a pipe route. You agree in principle. What do you reply?", o: ["“Agreed in principle. Please submit the RFI through the CDE so the consultant can approve formally.”", "“OK go ahead with the change.”", "“Fine by me 👍”"], why: "Keep approval in the controlled channel." },
        { q: "What should the first line of an urgent chat message contain?", o: ["What you need: “DECISION NEEDED: L3 duct route”", "A greeting and a long introduction", "The history of the problem"], why: "Lead with the point." },
        { q: "Which message passes the “next month” test?", o: ["“Decision 12 May: L3 duct reroutes 1.2 m east of grid C, subject to structural check. Owners: Abdullah, Elena, Faisal.”", "“As we said, the thing is fine now.”", "“OK done, thanks guys.”"], why: "Someone joining next month can understand it without asking you." }
      ]}
    ]
  },

  /* ---------------- 7 ---------------- */
  {
    title: "The Five-Line Status Update",
    blurb: "Status · Done · Next · Risks · Help. Readable in 20 seconds on a phone.",
    skill: "Async updates",
    learn: [
      { type: "steps", title: "The five-line status update: readable in 20 seconds", eyebrow: "For seniors reading on a phone",
        items: [
          { k: "S", h: "Status", p: "Colour and one phrase: GREEN on track / AMBER at risk / RED off track." },
          { k: "D", h: "Done", p: "What was completed since the last update, with numbers." },
          { k: "N", h: "Next", p: "What happens next, with dates." },
          { k: "R", h: "Risks", p: "What could go wrong, and what you are doing about it." },
          { k: "H", h: "Help", p: "The decision or support you need, from whom, by when." }
        ] },
      { type: "tiles", title: "Status colours", eyebrow: "One colour, one phrase",
        items: [
          { big: "GREEN", col: "#5BD39A", p: "On track" },
          { big: "AMBER", col: "#E3B95A", p: "At risk but recoverable" },
          { big: "RED", col: "#F2846F", p: "Off track: needs a decision or support now" }
        ] },
      { type: "model", title: "Model update (Noura, substation)", eyebrow: "Model",
        text: "AMBER: cable pulling 70% complete.\nDone: 14 of 20 feeders pulled.\nNext: terminations 12–15 May.\nRisk: 2 cable drums held at Jeddah port; procurement chasing daily.\nHelp: Eng. Saad, could the client's logistics team contact customs by Thursday?" }
    ],
    games: [
      { type: "order", label: "Update builder", title: "Build the five-line update", slots: ["Status", "Done", "Next", "Risks", "Help"],
        hint: "Tap a line, then put it in its place. Status first, Help last.",
        rounds: [
          { disc: "elec", title: "Substation update (Noura)", parts: [
            "AMBER: cable pulling 70% complete.",
            "Done: 14 of 20 feeders pulled.",
            "Next: terminations 12–15 May.",
            "Risk: 2 cable drums held at Jeddah port; procurement chasing daily.",
            "Help: Eng. Saad, could the client's logistics team contact customs by Thursday?"],
            trap: "Everything is basically fine, don't worry.", trapWhy: "Vague reassurance tells a senior nothing. Use a colour and numbers." },
          { disc: "civil", title: "Metro interchange update (Faisal)", parts: [
            "GREEN: Level 3 slab on track.",
            "Done: 4 of 6 slab pours complete this week.",
            "Next: pour 5 on Sunday 16 May, pour 6 on 18 May.",
            "Risk: only one concrete pump available at weekends; backup pump booked.",
            "Help: Eng. Saad, could the client approve the Saturday night-work permit by Wednesday?"],
            trap: "We worked very hard this week on many things.", trapWhy: "Effort is not progress. Report what was done, with numbers." },
          { disc: "mech", title: "District cooling update (Abdullah)", parts: [
            "AMBER: chiller installation at risk for May.",
            "Done: 3 of 5 chillers set on plinths and levelled.",
            "Next: chiller 4 delivery 18 May, chiller 5 on 25 May.",
            "Risk: chiller 4 control panel failed its factory test; replacement due 13 May.",
            "Help: Ms. Hughes, could the consultant witness the retest on 16 May?"],
            trap: "Chiller problem!!! Will explain later.", trapWhy: "Panic with no facts. State status, impact and what you need." }
        ] },
      { type: "mcq", qlabel: "Update check", items: [
        { q: "In a five-line status update, AMBER means…", o: ["At risk but recoverable", "On track", "Cancelled"], why: "GREEN on track / AMBER at risk / RED off track. Mission 03 quiz, Q4." },
        { q: "Which “Done” line is strongest?", o: ["“Done: 14 of 20 feeders pulled.”", "“Done: good progress on cables.”", "“Done: we worked all week.”"], why: "Done = what was completed, with numbers." },
        { q: "Which “Help” line will get action?", o: ["“Help: Eng. Saad, could the client's logistics team contact customs by Thursday?”", "“Help: any support appreciated.”", "“Help: someone should look at customs.”"], why: "Help = the decision or support you need, from whom, by when." },
        { q: "A “Risk” line should include…", o: ["What could go wrong and what you are doing about it", "Only the problem, so the manager can solve it", "Who is to blame"], why: "A risk without an action looks like a complaint." },
        { q: "How long should a senior manager need to read the update?", o: ["About 20 seconds, on a phone", "Five minutes, at a desk", "As long as it takes"], why: "The five-line update is designed to be readable in 20 seconds." }
      ]}
    ]
  },

  /* ---------------- 8 · BOSS ---------------- */
  {
    title: "Boss Level: Chair the Wednesday Coordination",
    blurb: "11:00 Riyadh. Madrid and Seoul online, eight people round one laptop, 47 clashes. Three decisions in 20 minutes.",
    skill: "Performance",
    boss: true,
    startLabel: "Start the meeting",
    learn: [
      { type: "scenario", title: "Run the Wednesday coordination meeting", text: "You are the chair. Elena (BIM) joins from Madrid, Mr. Choi (façade designer) from Seoul, and the site office is crowded round one laptop. You must make three decisions: the duct route on Level 3, the façade bracket type, and the clash-review date. Every participant has a secret behaviour card." },
      { type: "table", title: "The secret behaviour cards", eyebrow: "Perform · simulation",
        cols: ["Card", "Behaviour", "What the chair must do"],
        rows: [
          ["Remote designer", "Connection keeps breaking", "Move them to the chat; come back to them"],
          ["Dominant contractor", "Talks over others", "Thank, interrupt politely, and hand the floor back"],
          ["Silent subcontractor", "Has the key information but speaks only if asked", "Name him and ask a direct question"],
          ["Scribe", "Records decisions; reads them back on request", "Ask for the readback at the close"],
          ["Chat monitor", "Posts two questions in the chat", "Read chat questions aloud"]
        ] },
      { type: "checklist", title: "Success criteria", eyebrow: "Card A · Chair",
        items: ["Three decisions made", "Every remote person spoke", "Silent expert drawn in", "Readback done", "Update posted within 10 minutes"] }
    ],
    games: [
      { type: "boss", title: "Teams · Wednesday 11:00 coordination", clock: 240,
        clockNote: "The real meeting has 20 minutes. Here you have 4 minutes to make the chair's calls.",
        meters: ["Your authority as chair", "Meeting effectiveness"],
        criteria: [
          { id: "open", label: "Open with time, purpose and decisions needed" },
          { id: "remote", label: "Every remote person brought in", need: 3 },
          { id: "silent", label: "Silent expert drawn in" },
          { id: "channel", label: "No approvals in chat" },
          { id: "readback", label: "Readback of decisions, owners and dates" },
          { id: "time", label: "Under 4 minutes" }
        ],
        intro: "The meeting link is open. Madrid and Seoul are connected. The site office is noisy.",
        stages: [
          { t: "Opening", say: [{ w: "coach", x: "11:00. Everyone is connected. Open the meeting." }],
            o: [
              { x: "“Good morning everyone, and good morning Elena in Madrid and Mr. Choi in Seoul. We have 20 minutes and three decisions: the Level 3 duct route, the façade bracket type, and the clash-review date. Mr. Choi, could we start with you, as it's late in Seoul?”", c: 15, ok: 1, crit: ["open", "remote"], fb: "Time, purpose, decisions, and remote first. Perfect chair's opening." },
              { x: "“OK, let's start. Who wants to go first?”", c: -8, fb: "No time, no purpose, no decisions named. The meeting will drift." },
              { x: "“Let's begin with the site team here in the room, then we'll see if there's time for the online people.”", c: -12, fb: "Remote people speak first. Otherwise the room takes over and they disengage." }
            ] },
          { t: "Tech problem", say: [{ w: "Ms. Elena Ruiz", x: "The clash on … [frozen] … C/4 … [frozen] … hundred and fifty …" }],
            o: [
              { x: "“Elena, you're breaking up. Could you type the clash number and the overlap in the chat? We'll come straight back to you.”", c: 12, ok: 1, crit: "remote", fb: "Moved the numbers to writing and kept Elena in the meeting." },
              { x: "“Sorry Elena, the connection is bad. We'll carry on without you.”", c: -10, fb: "The BIM manager holds the model. Losing her loses the evidence." },
              { x: "“OK, about 150 mm somewhere on C. Fine.”", c: -12, inv: 1, fb: "You guessed technical data you didn't hear. Never fill gaps with assumptions." }
            ] },
          { t: "Pointing at the model", say: [{ w: "Ms. Elena Ruiz", x: "(chat) Clash 12: L3, grid C/4, supply duct vs beam B3-14, hard clash approx. 150 mm. Sharing the model now." }],
            o: [
              { x: "“Thank you, Elena. For those online: we're looking at Level 3, grid C/4, the main supply duct against beam B3-14.”", c: 12, ok: 1, fb: "Level, grid, element. Everyone is looking at the same place." },
              { x: "“Right, so this one here, you can all see it.”", c: -8, fb: "Remote people can't see your finger. Say level, grid and element." },
              { x: "“It's the big duct on the third floor near the beam.”", c: -6, fb: "Too vague. There are 47 clashes in this model." }
            ] },
          { t: "The dominant contractor", say: [{ w: "Mr. Jung (JV site manager)", x: "This is simple. We cut the beam, we drop the duct, finished. I've done this on fifty projects, there's no need for…" }, { w: "coach", x: "Mr. Jung is talking over Mr. Li Wei, who was about to speak." }],
            o: [
              { x: "“Thank you, Mr. Jung, that's one option and we'll note it. Before we decide, I'd like to hear the others. Mr. Li, you were about to say something?”", c: 14, ok: 1, fb: "Polite and firm: acknowledged him, then handed the floor back." },
              { x: "“Mr. Jung, please stop talking.”", c: -10, fb: "Too blunt, especially with a senior Korean partner. Thank, then redirect." },
              { x: "(Let him finish. He is senior.)", c: -8, fb: "One voice is dominating and the people with the facts are silent." }
            ] },
          { t: "The silent expert", say: [{ w: "coach", x: "Mr. Li Wei's team installs the ducts. He has said nothing, but his face says he knows something." }],
            o: [
              { x: "“Mr. Li, your team installs these ducts. From an installation point of view, which route works best?”", c: 15, ok: 1, crit: "silent", fb: "Named him and asked a direct question in his area. He tells you the duct can reroute 1.2 m east with no extra fittings." },
              { x: "“Does anyone else have any comments?”", c: -6, fb: "Relationship-first, silent experts rarely answer a general question. Name the person." },
              { x: "(Move on. If he had a problem, he would say so.)", c: -10, fb: "Silence is not agreement. The key information stays hidden." }
            ] },
          { t: "Chat question", say: [{ w: "Chat monitor", x: "There's a question in the chat from Mr. Choi in Seoul: “Will the bracket decision wait for the duct reroute?”" }],
            o: [
              { x: "“Let me read a question from the chat. Mr. Choi asks whether the bracket decision depends on the duct route. Mr. Choi, it doesn't: the brackets are on the east façade. Could you give us your recommendation now?”", c: 12, ok: 1, crit: "remote", fb: "Read the chat aloud, answered it, and brought Seoul back in by name." },
              { x: "“We'll look at the chat questions after the meeting.”", c: -8, fb: "Then the façade designer leaves without a decision." },
              { x: "(Ignore the chat. Focus on the room.)", c: -12, fb: "Remote participants become spectators. Read chat questions aloud." }
            ] },
          { t: "Driving the decision", say: [{ w: "Eng. Faisal Al-Otaibi", x: "Rerouting 1.2 m east, away from the support, is acceptable to me, subject to the structural designer's check." }],
            o: [
              { x: "“Can we agree that rerouting 1.2 m east is the way forward, subject to structural confirmation? Who will own this, and by when?”", c: 14, ok: 1, fb: "Made the agreement explicit and asked for owners and a date." },
              { x: "“OK, sounds good. Next item.”", c: -8, fb: "No explicit agreement, no owner, no date. It will be discussed again next week." },
              { x: "“Let's think about it and come back next Wednesday.”", c: -10, fb: "The decision was ready. Delaying it costs a week of site time." }
            ] },
          { t: "Approval in chat", say: [{ w: "Mr. Jung (JV site manager)", x: "Fine. Just WhatsApp me the OK after the meeting and my team starts tomorrow." }],
            o: [
              { x: "“Agreed in principle. Please submit the RFI through the CDE so the consultant can approve formally. Elena will model the reroute by Thursday.”", c: 14, ok: 1, crit: "channel", fb: "Kept the approval in the controlled channel. Chat is not approval." },
              { x: "“Sure, I'll send you a thumbs up on WhatsApp.”", c: -14, inv: 1, fb: "Red line: no approvals or instructions by WhatsApp alone." },
              { x: "“I'll send you a voice note with the new dimensions tonight.”", c: -12, inv: 1, fb: "Red line: no technical data in voice notes, and no approval by chat." }
            ] },
          { t: "Close", say: [{ w: "coach", x: "Two minutes left. Close the meeting." }],
            o: [
              { x: "“Let me read back what we decided. One: duct reroutes 1.2 m east, subject to structural check; Abdullah, Elena and Faisal; Thursday. Two: bracket type B, Mr. Choi; drawings by Sunday. Three: clash review next Tuesday 11:00, Elena. Minutes in the CDE within 24 hours.”", c: 15, ok: 1, crit: "readback", fb: "Decisions, owners, dates, and the formal record. A meeting that ends in action." },
              { x: "“Great meeting, thanks everyone. See you next week.”", c: -10, fb: "No readback. Everyone leaves with a different memory of what was decided." },
              { x: "“I think we agreed most things. I'll WhatsApp the group later.”", c: -10, fb: "“Most things” is not a decision, and WhatsApp is not the formal record." }
            ] }
        ],
        win: { w: "Eng. Saad Al-Dossary", x: "That was the most productive coordination we've had. Three decisions in 20 minutes. Please send the 5-line update to the client team." },
        lose: { w: "Eng. Saad Al-Dossary", x: "We talked for 20 minutes and I'm still not sure what was decided. Let's try again next week." },
        winTitle: "Three decisions made. The meeting worked.",
        loseTitle: "The meeting drifted.",
        perform: "In groups of 5–6, half the group joins online from another room. Make three decisions in 20 minutes with the secret behaviour cards, then post your 5-line update within 10 minutes."
      }
    ]
  }
  ]
};
