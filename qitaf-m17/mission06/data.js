/* Module 17 · Engineering the Vision · Mission 06 · Public & Crisis Communication */
window.MISSION = {
  num: "06",
  week: "Week 3 · Influence",
  headline: "When Engineering Meets the <em>Public</em>",
  intro: "Residents, officials and journalists do not read drawings. They judge your project by how you speak to them. Win eight stations, survive the hot seat, and earn the <b>Public Voice</b> badge.",
  scenario: "Night works on the interchange have started. Residents of the next neighbourhood complain about noise at 02:00 and a video goes viral. Then, at 10:40 on Tuesday, a section of scaffold collapses on the boundary. No one is injured, but a journalist from <i>Riyadh Business Review</i> is at the gate by 11:15.",
  objectives: [
    "Map stakeholders and choose the right engagement for each",
    "Explain technical work in plain English with analogies",
    "Manage a community meeting, a holding statement and a media interview"
  ],
  badge: "Public Voice",
  castTitle: "Who you will face in this mission",
  cast: [
    ["FO","Eng. Faisal Al-Otaibi","Civil · Package Manager, interchange night works","var(--civil)"],
    ["NQ","Eng. Noura Al-Qahtani","Electrical · substation and cable works","var(--elec)"],
    ["AH","Eng. Abdullah Al-Harbi","Mechanical · district cooling plant","var(--mech)"],
    ["UK","Um Khalid","Speaks for 30 families next to the site","#F2846F"],
    ["RB","Journalist","Riyadh Business Review, at the gate by 11:15","#C9B8F0"],
    ["SD","Eng. Saad Al-Dossary","Client representative, Wahat Development Company","#A9EBC8"]
  ],
  keep: [
    "Map stakeholders on power × interest; communicate before the impact",
    "Climb the Plain-English Ladder: headline, benefit, analogy, number, next",
    "Handle anger with LAST: Listen · Apologise · Solve · Thank",
    "In a crisis: be first, be right, be credible; one authorised voice",
    "Holding statement: facts, people, actions, care, next update"
  ],
  portfolio: "Write a one-page community notice (English, with an Arabic version if you wish) announcing 4 weeks of night works near homes: what, why, when, what residents will notice, what you are doing to reduce impact, and a hotline. Then write a holding statement for one incident card.",
  certSkills: "Stakeholder mapping  ·  Plain English  ·  The LAST model  ·  Holding statements  ·  Media interviews",
  next: { href: "../mission07/", label: "Next: Mission 07 · Leading People in English" },

  stations: [
  /* ================= 1 ================= */
  {
    title: "The Stakeholder Grid",
    blurb: "Who needs what? Place every WAHAT stakeholder on the power–interest grid.",
    skill: "Mapping",
    learn: [
      { type: "scenario", title: "Why this matters", text: "One viral video at 02:00 turned a quiet neighbourhood into WAHAT's most important stakeholder overnight. If you know who needs what before the impact, you can prevent the complaint instead of answering it." },
      { type: "table", title: "The power–interest grid for WAHAT", eyebrow: "Power / influence × interest in the project",
        cols: ["Quadrant", "Power · Interest", "Who on WAHAT", "How you engage"],
        rows: [
          ["Manage closely", "High power · High interest", "Client WDC, the municipality, the Royal Commission for Riyadh City", "Regular meetings; involve them in decisions"],
          ["Keep satisfied", "High power · Lower interest", "Utilities (SEC, NWC), traffic authority, civil defence", "Formal updates; no surprises"],
          ["Keep informed", "Lower power · High interest", "Neighbouring residents, schools, mosques, shops, media", "Advance notice, a hotline, visible respect"],
          ["Monitor", "Lower power · Lower interest", "General public far from site, suppliers' suppliers", "Light-touch information"]
        ] },
      { type: "scale", title: "Stakeholders move between boxes", eyebrow: "One viral video moves residents up",
        left: "Monitor", right: "Manage closely",
        items: [
          { label: "Distant public", pos: 8, note: "light-touch information" },
          { label: "Residents · normal week", pos: 42, note: "keep informed" },
          { label: "Utilities", pos: 62, note: "keep satisfied" },
          { label: "Residents after a viral video", pos: 82, note: "now high power too" },
          { label: "Client WDC", pos: 95, note: "manage closely" }
        ],
        note: "Influence is not fixed. Social media, an official complaint or a journalist can give a low-power group high power in one night." },
      { type: "checklist", title: "Four engagement rules", items: [
        "Stakeholders move between boxes: one viral video moves residents up",
        "Communicate before the impact, not after the complaint",
        "One named contact per stakeholder group",
        "Record every promise in a commitments register"
      ] }
    ],
    startLabel: "Start mapping",
    games: [
      { type: "sort", label: "Grid sort", title: "Place each stakeholder in its quadrant",
        hint: "Tap a stakeholder, then tap the quadrant where they usually start.",
        bins: [
          { id: "mc", label: "Manage closely", sub: "High power · High interest", col: "#E3B95A" },
          { id: "ks", label: "Keep satisfied", sub: "High power · Lower interest", col: "#7CC6E8" },
          { id: "ki", label: "Keep informed", sub: "Lower power · High interest", col: "#A9EBC8" },
          { id: "mo", label: "Monitor", sub: "Lower power · Lower interest", col: "#C9B8F0" }
        ],
        cards: [
          { t: "Client: Wahat Development Company", b: "mc" },
          { t: "Riyadh municipality", b: "mc" },
          { t: "Royal Commission for Riyadh City", b: "mc" },
          { t: "Saudi Electricity Company (SEC)", b: "ks" },
          { t: "National Water Company (NWC)", b: "ks" },
          { t: "Traffic authority", b: "ks" },
          { t: "Civil defence", b: "ks" },
          { t: "Families on the next street", b: "ki" },
          { t: "The school next to the truck gate", b: "ki" },
          { t: "The neighbourhood mosque", b: "ki" },
          { t: "Shops on Al-Wurud Street", b: "ki" },
          { t: "Local media", b: "ki" },
          { t: "General public far from the site", b: "mo" },
          { t: "Suppliers' suppliers", b: "mo" }
        ] },
      { type: "mcq", label: "Engagement", qlabel: "Question", items: [
        { ctx: "Mission 06 quiz", q: "In the power–interest grid, neighbouring residents usually start as…", o: ["Keep informed", "Manage closely", "Monitor"], why: "Residents have high interest but usually lower power, so: advance notice, a hotline and visible respect." },
        { ctx: "Engagement rules", q: "A resident's video of the 02:00 rock breaker has 400,000 views. What has happened on your grid?", o: ["The residents have moved up: they now have high power as well as high interest", "Nothing: residents always stay in 'Keep informed'", "The residents have moved to 'Monitor' because the video will be forgotten"], why: "Stakeholders move between boxes. One viral video moves residents up, so they now need closer management." },
        { ctx: "Engagement rules", q: "When is the best time to tell residents about four weeks of night works?", o: ["Before the works start, with dates, hours and a hotline", "After the first complaint arrives", "Only if the municipality asks you to"], why: "Communicate before the impact, not after the complaint." },
        { ctx: "Engagement rules", q: "At the community meeting you promise water spraying twice a night for dust. What must happen next?", o: ["Record it in the commitments register and assign an owner", "Nothing: it was only a spoken promise", "Tell the residents to call the client if it doesn't happen"], why: "Record every promise in a commitments register. Broken promises destroy trust faster than the noise did." },
        { ctx: "Engagement rules", q: "How should the traffic authority hear about a lane closure on King Salman Road?", o: ["A formal, advance update: no surprises", "From residents' complaints", "In the monthly newsletter after the closure"], why: "Traffic authority = Keep satisfied: formal updates and no surprises." }
      ] }
    ]
  },

  /* ================= 2 ================= */
  {
    title: "The Plain-English Ladder",
    blurb: "Beat the curse of knowledge: explain your package to a neighbour in five steps.",
    skill: "Plain English",
    learn: [
      { type: "callout", tone: "bad", title: "The curse of knowledge.", text: "You cannot remember not knowing what a chiller, a substation or dewatering is. Your neighbours have never known. Climb the ladder one step at a time." },
      { type: "steps", title: "The Plain-English Ladder: five steps to the public", eyebrow: "Framework",
        items: [
          { k: "1", h: "Headline", p: "One sentence, no jargon.", ex: "“We are building a central cooling plant for the district.”" },
          { k: "2", h: "Why you care", p: "The benefit to them.", ex: "“It keeps homes cool using less electricity.”" },
          { k: "3", h: "Analogy", p: "Something familiar.", ex: "“Like one big water tank, but filled with cold water for 40 buildings.”" },
          { k: "4", h: "One number", p: "Just one, rounded.", ex: "“About 40% less energy.”" },
          { k: "5", h: "What happens next", p: "What they will see.", ex: "“Trucks on Al-Wurud Street until March, 7 am to 5 pm only.”" }
        ] },
      { type: "model", title: "Electrical version (Noura)", eyebrow: "Model explanation",
        text: "“We are building a small electricity substation for the neighbourhood. It takes electricity from the main grid and makes it safe for homes, a bit like a water pressure-reducing valve. It will mean fewer power cuts. You'll see cable work on your street for about six weeks from next month.”",
        note: "No kV, no GIS, no transformer ratings. One analogy and one practical next step." }
    ],
    startLabel: "Start climbing",
    games: [
      { type: "order", label: "Build the ladder", title: "Build the explanation for a neighbour",
        slots: ["Headline", "Why you care", "Analogy", "One number", "What happens next"],
        hint: "Tap a piece, then tap the ladder step it belongs to.",
        rounds: [
          { disc: "mech", title: "District cooling plant (Abdullah)",
            parts: ["We are building a central cooling plant for the district.", "It keeps homes cool using less electricity.", "It's like one big water tank, but filled with cold water for 40 buildings.", "It uses about 40% less energy.", "You'll see trucks on Al-Wurud Street until March, 7 am to 5 pm only."],
            trap: "It is a 30,000 TR chilled-water plant with thermal energy storage and variable primary pumping.",
            trapWhy: "Pure jargon. Residents do not know what TR, thermal storage or primary pumping mean." },
          { disc: "elec", title: "Neighbourhood substation (Noura)",
            parts: ["We are building a small electricity substation for the neighbourhood.", "It will mean fewer power cuts.", "It takes electricity from the main grid and makes it safe for homes, a bit like a water pressure-reducing valve.", "It will supply around 25,000 people.", "You'll see cable work on your street for about six weeks from next month."],
            trap: "It's a 132/13.8 kV GIS substation with N-1 redundancy on the outgoing feeders.",
            trapWhy: "Correct engineering, wrong audience. Save the kV ratings for the client." },
          { disc: "civil", title: "Metro interchange (Faisal)",
            parts: ["We are building a new metro station where two lines meet.", "You will be able to reach the city centre without driving.", "It's like a bus station where two routes meet, so you change in one place.", "About 60,000 passengers a day are expected to use it.", "You'll see night work on the main road until March, but no rock breaking after 23:00."],
            trap: "It's an intermodal transfer node with grade-separated pedestrian circulation and diaphragm walls.",
            trapWhy: "Jargon pushes residents away. Name the benefit instead." }
        ] },
      { type: "mcq", label: "Plain or jargon?", qlabel: "Case", items: [
        { ctx: "Choose the plain-English version", q: "A shop owner asks why you are pumping water out of the ground.", o: ["“We pump out groundwater so we can dig and build safely, like bailing water out of a boat so you can work inside it.”", "“It's dewatering to lower the phreatic surface below formation level.”", "“It's standard procedure, don't worry about it.”"], why: "Plain explanation plus a familiar analogy. “Don't worry about it” dismisses the question." },
        { ctx: "Step 4 · one number", q: "Which is the best “one number” for residents?", o: ["“About 40% less energy.”", "“A COP of 5.8 at 6.7 °C supply temperature.”", "“39.6% less energy, 41.2% at part load and 37.9% in summer.”"], why: "Just one number, rounded. Many precise figures overload a non-technical listener." },
        { ctx: "Step 5 · what happens next", q: "Which tells residents what they will actually see?", o: ["“Trucks on Al-Wurud Street until March, 7 am to 5 pm only.”", "“The logistics programme will be optimised.”", "“Works will continue as per the approved method statement.”"], why: "Practical details: where, until when, and at what hours." },
        { ctx: "Step 2 · why you care", q: "Which sentence states the benefit to residents?", o: ["“It will mean fewer power cuts in your homes.”", "“It increases the network's fault level capacity.”", "“It is required by the utility's planning code.”"], why: "Benefit to them, in their words, not the engineer's." }
      ] }
    ]
  },

  /* ================= 3 ================= */
  {
    title: "The Analogy Bank",
    blurb: "Six engineering concepts explained to a neighbour. Match each concept to its picture.",
    skill: "Analogies",
    learn: [
      { type: "table", title: "Six engineering concepts explained to a neighbour", eyebrow: "Analogy bank",
        cols: ["Concept", "Plain explanation", "Analogy"],
        rows: [
          ["Dewatering", "Pumping groundwater out so we can dig and build safely", "“Like bailing water out of a boat so you can work inside it.”"],
          ["Substation", "Reduces high voltage to a safe level for homes", "“Like a pressure-reducing valve on a water main.”"],
          ["District cooling", "One plant makes cold water and pipes it to many buildings", "“Like one central kitchen serving a whole compound instead of 40 small kitchens.”"],
          ["Load-bearing wall", "A wall that holds up the floors above it", "“Like the legs of a table: remove one and the table falls.”"],
          ["Smart grid", "An electricity network that balances supply and demand automatically", "“Like a traffic control system for electricity.”"],
          ["BIM", "A detailed 3D digital model of the building before it is built", "“Like building the project in a video game first, to find mistakes early.”"]
        ],
        note: "A good analogy is worth a hundred technical words. Use, adapt or improve these.", noteTone: "good" },
      { type: "cards", title: "What makes a good analogy?", items: [
        { h: "Familiar", p: "Uses something from daily life: a kitchen, a table, a boat, traffic." },
        { h: "One idea", p: "Explains one thing only. Don't stretch it to cover every detail." },
        { h: "Followed by the fact", p: "After the picture, give the real fact: what it is and what it does for them." }
      ] }
    ],
    startLabel: "Start the memory game",
    games: [
      { type: "memory", label: "Memory", title: "Memory match: concept ↔ analogy",
        pairs: [
          { t: "Dewatering", d: "Bailing water out of a boat so you can work inside it", ar: "نزح المياه الجوفية" },
          { t: "Substation", d: "A pressure-reducing valve on a water main", ar: "محطة التحويل الكهربائية" },
          { t: "District cooling", d: "One central kitchen serving a whole compound", ar: "تبريد المناطق" },
          { t: "Load-bearing wall", d: "The legs of a table: remove one and it falls", ar: "الجدار الحامل" },
          { t: "Smart grid", d: "A traffic control system for electricity", ar: "الشبكة الذكية" },
          { t: "BIM", d: "Building the project in a video game first", ar: "نمذجة معلومات البناء" }
        ] },
      { type: "match", label: "Plain meaning", title: "Match each concept to its plain explanation",
        hint: "Tap a concept on the left, then its plain-English meaning on the right.",
        pairs: [
          { t: "Dewatering", d: "Pumping groundwater out so we can dig and build safely" },
          { t: "Substation", d: "Reduces high voltage to a safe level for homes" },
          { t: "District cooling", d: "One plant makes cold water and pipes it to many buildings" },
          { t: "Load-bearing wall", d: "A wall that holds up the floors above it" },
          { t: "Smart grid", d: "An electricity network that balances supply and demand automatically" },
          { t: "BIM", d: "A detailed 3D digital model of the building before it is built" }
        ] }
    ]
  },

  /* ================= 4 ================= */
  {
    title: "The Residents' Meeting · LAST",
    blurb: "Noise at 2 am. Listen, Apologise, Solve, Thank, and be honest about what cannot change.",
    skill: "Empathy",
    learn: [
      { type: "dialogue", title: "The Residents' Meeting: Noise at 2 am", eyebrow: "Real scenario · model dialogue",
        setting: "Neighbourhood community hall, 20:00. Um Khalid speaks for 30 families. Faisal attends with the HSE manager.",
        lines: [
          { w: "Um Khalid", x: "My children cannot sleep. The trucks and the breaking machine start at midnight. Nobody told us anything!", col: "#F2846F" },
          { w: "Eng. Faisal Al-Otaibi", x: "Thank you for coming, and I'm sorry. You should have been informed before the night works started, and we did not do that well enough.", col: "var(--civil)" },
          { w: "Eng. Faisal Al-Otaibi", x: "Can I check I understand? The main problems are the rock breaker after midnight and trucks waiting outside the school. Is that right?", col: "var(--civil)" },
          { w: "Um Khalid", x: "Yes. And the dust on our cars every morning.", col: "#F2846F" },
          { w: "Eng. Faisal Al-Otaibi", x: "Here is what we can commit to from Sunday: no rock breaking after 23:00, trucks will wait inside the site, and water spraying twice a night for dust. I can't stop night work completely, because it reduces traffic on the main road in the daytime.", col: "var(--civil)" },
          { w: "Eng. Faisal Al-Otaibi", x: "This is my number and the hotline. I'll come back in two weeks to check these changes are working for you.", col: "var(--civil)" }
        ],
        notice: ["Listen: let her finish", "Apologise for the impact, sincerely", "Solve: specific, realistic commitments", "Thank and follow up", "Says honestly what cannot change, and why"] },
      { type: "steps", title: "The LAST model", eyebrow: "Handling anger",
        items: [
          { k: "L", h: "Listen", p: "Let them finish. Check you understand.", ex: "“Can I check I understand? The main problems are…”" },
          { k: "A", h: "Apologise", p: "For the impact, sincerely. Not an admission of legal fault.", ex: "“I'm sorry. You should have been informed.”" },
          { k: "S", h: "Solve", p: "Specific, realistic commitments with dates. Be honest about limits.", ex: "“From Sunday: no rock breaking after 23:00.”" },
          { k: "T", h: "Thank", p: "Thank them, leave a contact, and follow up.", ex: "“I'll come back in two weeks to check.”" }
        ] },
      { type: "phrases", title: "Speaking to the community with respect and honesty", eyebrow: "Phrase bank",
        groups: [
          { h: "Showing empathy", items: ["“I can understand why you're frustrated.”", "“Thank you for telling us. This is exactly what we need to hear.”", "“If my family lived next to the site, I would feel the same.”"] },
          { h: "Making commitments", items: ["“What we can commit to from Sunday is…”", "“You will see the change by…”", "“I'll personally check this and come back to you on…”"] },
          { h: "Being honest about limits", items: ["“I can't promise that, but I can promise…”", "“Some night work must continue, because…”", "“I don't know yet, because the noise test isn't finished.”"] }
        ] },
      { type: "callout", tone: "bad", title: "Never say:", text: "“That's not my department”, “It's within the permit, so it's legal”, or “Calm down.”" }
    ],
    startLabel: "Start the meeting games",
    games: [
      { type: "order", label: "LAST order", title: "Put Faisal's meeting moves in LAST order",
        slots: ["Listen", "Apologise", "Solve", "Thank"],
        rounds: [
          { title: "Noise at 2 am",
            parts: ["“Can I check I understand? The main problems are the rock breaker after midnight and trucks waiting outside the school. Is that right?”", "“I'm sorry. You should have been informed before the night works started, and we did not do that well enough.”", "“From Sunday: no rock breaking after 23:00, trucks will wait inside the site, and water spraying twice a night for dust.”", "“Thank you for coming. This is my number and the hotline. I'll come back in two weeks to check.”"],
            trap: "“Calm down, please. Everything we do is within the permit, so it's legal.”",
            trapWhy: "Two of the three “never say” phrases. They make an angry resident angrier." },
          { title: "Dust on the cars",
            parts: ["“So the dust is worst between 06:00 and 08:00, when the trucks leave. Have I got that right?”", "“I'm sorry about the dust on your cars. That's not acceptable.”", "“From Monday, every truck will pass through the wheel wash, and we'll spray the haul road at 05:30.”", "“Thank you for raising it. I'll check with you next Thursday that it has improved.”"],
            trap: "“That's not my department. Talk to the logistics subcontractor.”",
            trapWhy: "Never pass the problem on. You represent WAHAT." }
        ] },
      { type: "sort", label: "Phrase sort", title: "Sort the phrases: use them or never say them",
        hint: "Tap a phrase, then tap the right box.",
        bins: [
          { id: "emp", label: "Empathy", sub: "Before facts", col: "#A9EBC8" },
          { id: "com", label: "Commitment", sub: "Specific and realistic", col: "#E3B95A" },
          { id: "lim", label: "Honest limits", sub: "What you cannot change or do not know yet", col: "#7CC6E8" },
          { id: "nev", label: "Never say", sub: "Destroys trust", col: "#F2846F" }
        ],
        cards: [
          { t: "“I can understand why you're frustrated.”", b: "emp" },
          { t: "“If my family lived next to the site, I would feel the same.”", b: "emp" },
          { t: "“Thank you for telling us. This is exactly what we need to hear.”", b: "emp" },
          { t: "“What we can commit to from Sunday is…”", b: "com" },
          { t: "“You will see the change by Thursday.”", b: "com" },
          { t: "“I'll personally check this and come back to you on the 14th.”", b: "com" },
          { t: "“I can't promise that, but I can promise…”", b: "lim" },
          { t: "“Some night work must continue, because it keeps the main road open in the day.”", b: "lim" },
          { t: "“I don't know yet, because the noise test isn't finished.”", b: "lim" },
          { t: "“Calm down.”", b: "nev" },
          { t: "“That's not my department.”", b: "nev" },
          { t: "“It's within the permit, so it's legal.”", b: "nev" }
        ] }
    ]
  },

  /* ================= 5 ================= */
  {
    title: "Crisis Principles & the First 60 Minutes",
    blurb: "Six CERC principles, then the communication timeline after a site incident.",
    skill: "Crisis",
    learn: [
      { type: "cards", title: "Six principles of crisis and risk communication", eyebrow: "CDC · CERC framework",
        items: [
          { k: "1", h: "Be first", p: "If you don't inform people quickly, rumours and social media will." },
          { k: "2", h: "Be right", p: "Accuracy builds credibility. Say what you know, what you don't, and what you're doing to find out." },
          { k: "3", h: "Be credible", p: "Honesty and transparency. Never hide bad news; it comes out later and destroys trust." },
          { k: "4", h: "Express empathy", p: "Acknowledge fear and inconvenience in words before giving facts." },
          { k: "5", h: "Promote action", p: "Tell people what to do: “Please use the east gate”, “Avoid Al-Wurud Street until 17:00”." },
          { k: "6", h: "Show respect", p: "Treat every audience as capable adults. Respect reduces conflict." }
        ],
        src: "Source: US Centers for Disease Control and Prevention, Crisis and Emergency Risk Communication (CERC)." },
      { type: "steps", title: "The first 60 minutes after a site incident", eyebrow: "Incident communication",
        items: [
          { k: "0–5", h: "Safety first", p: "Make the area safe, account for everyone, confirm any injuries, call emergency services." },
          { k: "5–15", h: "Notify the chain", p: "Site manager, HSE, client rep, using the emergency contact list." },
          { k: "15–30", h: "Holding statement", p: "Approved spokesperson only: facts already confirmed (such as the headcount), care, next update time." },
          { k: "30–45", h: "Verify the rest", p: "Check the remaining details: what happened, when, who was affected. No speculation about causes." },
          { k: "45–60", h: "Update everyone", p: "Client, authorities, workers, neighbours, media: one consistent message." },
          { k: "After", h: "Investigate", p: "Root-cause investigation, lessons learned, community follow-up." }
        ],
        note: "Follow your company's emergency plan. This is the communication layer on top of it." },
      { type: "callout", tone: "good", title: "One voice.", text: "Only the authorised spokesperson speaks to the media. Everyone else says: “Our spokesperson will update you shortly.”" }
    ],
    startLabel: "Start the crisis drill",
    games: [
      { type: "match", label: "CERC match", title: "Match each CERC principle to what it sounds like on WAHAT",
        pairs: [
          { t: "Be first", d: "A short update goes to residents' WhatsApp group within 30 minutes, before the rumours start." },
          { t: "Be right", d: "“We know no one was injured. We don't yet know the cause. An investigation has started.”" },
          { t: "Be credible", d: "You publish the scaffold inspection findings, even though they show a missed check." },
          { t: "Express empathy", d: "“We understand this was frightening for families on Al-Wurud Street.”" },
          { t: "Promote action", d: "“Please use the east gate and avoid Al-Wurud Street until 17:00.”" },
          { t: "Show respect", d: "You answer the elderly resident's question patiently, the third time too." }
        ] },
      { type: "order", label: "60-minute timeline", title: "10:40 · scaffold collapse: put the actions on the timeline",
        slots: ["0–5 min", "5–15", "15–30", "30–45", "45–60", "After"],
        rounds: [
          { title: "10:40 · scaffold collapse on the boundary",
            parts: ["Close the area, account for every worker, confirm any injuries, call emergency services if needed", "Call the site manager, HSE manager and Eng. Saad from the emergency contact list", "The approved spokesperson issues the holding statement with the confirmed facts only", "Verify the remaining details of what happened and who was affected; no guesses about the cause", "Send one consistent update to client, authorities, workers, neighbours and media", "Root-cause investigation, lessons learned and a follow-up visit to residents"],
            trap: "Post your own theory about the cause on the project WhatsApp group",
            trapWhy: "Speculation spreads faster than facts. Verify first, and only the spokesperson speaks." }
        ] }
    ]
  },

  /* ================= 6 ================= */
  {
    title: "The Holding Statement",
    blurb: "Five sentences in 15 minutes: fast, factual and human.",
    skill: "Statements",
    learn: [
      { type: "steps", title: "The holding statement: five sentences in 15 minutes", eyebrow: "Template",
        items: [
          { k: "1", h: "What we know", p: "Time, place, what happened.", ex: "“At about 10:40 today, a section of scaffolding fell at the WAHAT site boundary.”" },
          { k: "2", h: "People first", p: "Injuries and safety, after the headcount is confirmed.", ex: "“No one was injured. The area has been made safe and closed.”" },
          { k: "3", h: "What we are doing", p: "Action now.", ex: "“We are working with the authorities to find out what happened.”" },
          { k: "4", h: "Care", p: "Empathy and priority.", ex: "“We understand residents' concern, and safety is our first priority.”" },
          { k: "5", h: "Next update", p: "A time, and keep it.", ex: "“We will give a further update by 14:00 today.”" }
        ] },
      { type: "model", title: "The WAHAT holding statement · Tuesday 10:55", eyebrow: "Model text",
        text: "At about 10:40 today, a section of scaffolding fell at the WAHAT site boundary. No one was injured. The area has been made safe and closed. We are working with the authorities to find out what happened. We understand residents' concern, and safety is our first priority. We will give a further update by 14:00 today.",
        note: "Five short parts. About 60 words. Nothing unverified: “No one was injured” is included only because every worker was accounted for first." },
      { type: "callout", tone: "bad", title: "Never in a holding statement:", text: "speculation about the cause · blame of any person or company · estimates of cost or delay · “no comment” · anything you have not verified. Say less, say it accurately, and update on time." }
    ],
    startLabel: "Write under pressure",
    games: [
      { type: "order", label: "Build statements", title: "Build the holding statement",
        slots: ["What we know", "People first", "What we are doing", "Care", "Next update"],
        rounds: [
          { title: "Tuesday 10:40 · scaffold collapse",
            parts: ["At about 10:40 today, a section of scaffolding fell at the WAHAT site boundary.", "No one was injured. The area has been made safe and closed.", "We are working with the authorities to find out what happened.", "We understand residents' concern, and safety is our first priority.", "We will give a further update by 14:00 today."],
            trap: "We believe the subcontractor overloaded the scaffold.",
            trapWhy: "Speculation about the cause and blame of a company. Never in a holding statement." },
          { slots: { civil: ["What we know", "People first", "What we are doing", "Care", "Next update"], elec: ["What we know", "People first", "What we are doing", "Care", "Next update"], mech: ["What we know", "People first", "What we are doing", "Care", "Next update"] },
            title: {
              civil: "06:15 · water pipe damaged by a delivery truck",
              elec: "19:10 · cable fault and power cut",
              mech: "07:30 · chilled-water pipe leak" },
            parts: {
              civil: ["At about 06:15 today, a delivery truck damaged a water pipe on Al-Wurud Street near the WAHAT site.", "No one was hurt. The street has been closed and the water supply to the pipe has been isolated.", "We are working with the National Water Company to repair the pipe and restore supply.", "We are sorry for the inconvenience to families without water this morning.", "We will give a further update by 10:00 today."],
              elec: ["At about 19:10 this evening, a cable fault on the WAHAT works caused a power cut to about 200 homes nearby.", "No one was hurt, and the area around the cable trench has been made safe.", "We are working with the Saudi Electricity Company to restore power as quickly as possible.", "We understand how difficult a power cut is for families in this heat.", "We will give a further update by 21:00 tonight."],
              mech: ["At about 07:30 today, a chilled-water pipe on the WAHAT site leaked onto Al-Wurud Street.", "No one was hurt. The pipe has been isolated and the street has been closed while it is cleaned.", "Our team is working to repair the pipe and reopen the street safely.", "We are sorry for the disruption to residents and shops this morning.", "We will give a further update by 11:00 today."] },
            trap: {
              civil: "The repair will cost about SAR 200,000 and should not delay the project.",
              elec: "Power will definitely be back within one hour.",
              mech: "The leak was caused by a faulty valve from the Chinese supplier." },
            trapWhy: {
              civil: "No estimates of cost or delay in a holding statement.",
              elec: "Never promise what you have not verified. Give the next update time instead.",
              mech: "Blame and speculation. Investigate first." } }
        ] },
      { type: "sort", label: "In or out?", title: "Does it belong in a holding statement?",
        bins: [
          { id: "in", label: "Belongs in it", sub: "Fast, factual, human", col: "#A9EBC8" },
          { id: "out", label: "Never in it", sub: "Say less, say it accurately", col: "#F2846F" }
        ],
        cards: [
          { t: "The time and place of the incident", b: "in" },
          { t: "Whether anyone was injured", b: "in" },
          { t: "“The area has been made safe and closed.”", b: "in" },
          { t: "What you are doing now", b: "in" },
          { t: "A sentence of care for residents", b: "in" },
          { t: "The time of the next update", b: "in" },
          { t: "The likely cause", b: "out" },
          { t: "The name of the company to blame", b: "out" },
          { t: "The cost of the damage", b: "out" },
          { t: "How many days the project will be delayed", b: "out" },
          { t: "“No comment.”", b: "out" },
          { t: "A worker's unconfirmed account", b: "out" }
        ] }
    ]
  },

  /* ================= 7 ================= */
  {
    title: "The Journalist at the Gate",
    blurb: "Media interview clinic: no speculation, no blame, no “off the record”.",
    skill: "Media",
    learn: [
      { type: "compare", title: "Answering the journalist at the gate", eyebrow: "Media interview clinic",
        rows: [
          ["“No comment.”", "“I can tell you that no one was injured and the area is safe. Our spokesperson will give a full update at 14:00.”", "Facts plus a next step. Silence looks like hiding."],
          ["“I think the subcontractor overloaded the scaffold.”", "“It's too early to say what caused it. An investigation is under way, and we'll share the findings.”", "No speculation, no blame."],
          ["“It was only a small scaffold. It's not a big deal.”", "“Any incident is serious for us. We're reviewing every scaffold on site today.”", "Takes it seriously; shows action."],
          ["“Off the record, the project is under huge pressure…”", "“What I can say is that safety always comes before the schedule on this project.”", "There is no “off the record”; bridge to a key message."]
        ] },
      { type: "steps", title: "Bridging: from a hard question to your key message", eyebrow: "Under pressure",
        items: [
          { k: "1", h: "Acknowledge", p: "Show you heard the question.", ex: "“I understand why people are asking that.”" },
          { k: "2", h: "Bridge", p: "Use a bridging phrase.", ex: "“What I can say is…” · “The important thing is…”" },
          { k: "3", h: "Key message", p: "A verified fact you want people to remember.", ex: "“…no one was injured, and safety comes before the schedule.”" }
        ] },
      { type: "checklist", title: "Five rules at the gate", items: [
        "Assume everything is on the record, including “off the record”",
        "Correct a false rumour with a verified fact, calmly",
        "Say “It's too early to say” about causes, cost and delay",
        "Refer detailed questions to the authorised spokesperson",
        { t: "Never speculate, blame, minimise or say “no comment”", bad: true }
      ] }
    ],
    startLabel: "Face the journalist",
    games: [
      { type: "twostep", label: "Doorstep", qlabel: "Question",
        step1: "What kind of question is this?", step2: "Choose the best answer",
        types: ["Speculation bait", "False rumour", "Off the record", "Minimising trap"],
        items: [
          { who: "Riyadh Business Review", q: "“Did the subcontractor overload the scaffold?”", type: 0,
            o: ["“It's too early to say what caused it. An investigation is under way, and we'll share the findings.”", "“Probably, yes. They've had problems before.”", "“No comment.”"],
            why: "Never speculate about causes or blame a company before the investigation." },
          { who: "Riyadh Business Review", q: "“Is it true a worker was hurt?”", type: 1,
            o: ["“No. I can confirm that no one was injured. The area has been made safe and closed.”", "“I'm not sure. Maybe someone was.”", "“That's fake news. You journalists always exaggerate.”"],
            why: "Correct a false rumour calmly with a verified fact. Never attack the journalist." },
          { who: "Riyadh Business Review", q: "“Just between us, off the record: who is to blame?”", type: 2,
            o: ["“What I can say is that safety always comes before the schedule on this project, and the investigation will establish the facts.”", "“Off the record? The scaffolding subcontractor.”", "“Stop recording first, then I'll tell you.”"],
            why: "There is no “off the record”. Assume everything is published, and bridge to your key message." },
          { who: "Resident with a phone camera", q: "“It was just a small scaffold, right? Nothing serious?”", type: 3,
            o: ["“Any incident is serious for us. We're reviewing every scaffold on site today.”", "“Yes, exactly. It's not a big deal.”", "“It was very small, nobody should worry about it.”"],
            why: "Agreeing that it's “not a big deal” sounds careless. Take it seriously and show action." },
          { who: "Riyadh Business Review", q: "“How many weeks will this delay WAHAT?”", type: 0,
            o: ["“It's too early to say. What I can tell you is that safety comes before the schedule. Our spokesperson will update at 14:00.”", "“About three weeks.”", "“Zero. We guarantee no delay.”"],
            why: "No estimates of delay or cost. Bridge to safety and the next update time." },
          { who: "Riyadh Business Review", q: "“Someone told me the cracks were reported last week and ignored. True?”", type: 1,
            o: ["“I haven't seen any such report. I'll check that and make sure our spokesperson responds by 14:00.”", "“Yes, I think there was a report.”", "“That's a lie, and I won't answer it.”"],
            why: "Don't confirm or deny what you have not verified. Commit to checking, with a time." }
        ] },
      { type: "mcq", label: "Mission quiz", qlabel: "Question", items: [
        { ctx: "Mission 06 quiz", q: "Which belongs in a holding statement?", o: ["The time of the next update", "The likely cause", "The cost of the damage"], why: "Facts, people, actions, care, next update. Never cause, blame, cost or delay." },
        { ctx: "Mission 06 quiz", q: "What does the “A” in LAST stand for?", o: ["Apologise for the impact", "Argue the facts", "Answer every question immediately"], why: "Listen · Apologise · Solve · Thank. Apologise for the impact, sincerely." },
        { ctx: "Mission 06 quiz", q: "A journalist asks you to speak “off the record”. You…", o: ["Assume everything is on the record and bridge to a key message", "Share your personal opinion", "Ask them to stop recording, then speak freely"], why: "There is no off the record. Bridge: “What I can say is…”" },
        { ctx: "One voice", q: "You are a site engineer, not the spokesperson. A reporter stops you at the gate. You say…", o: ["“Our spokesperson will update you shortly.”", "“No comment.”", "Everything you saw this morning"], why: "Only the authorised spokesperson speaks to the media. One consistent voice." },
        { ctx: "Be first", q: "Why issue a holding statement within 15–30 minutes, before you know the cause?", o: ["If you don't inform people quickly, rumours and social media will", "Because the law requires the full cause within 30 minutes", "To finish communication early and move on"], why: "Be first. The holding statement buys time to get the full facts right." }
      ] }
    ]
  },

  /* ================= 8 · BOSS ================= */
  {
    title: "Boss Level: The Hot Seat",
    blurb: "Round 1: the residents' meeting at 20:00. Round 2: the journalist at the gate after the scaffold incident.",
    skill: "Performance",
    boss: true,
    learn: [
      { type: "scenario", title: "The hot seat", text: "Two rounds back to back. <b>Round 1</b>, community hall, 20:00: Um Khalid and the families from the next street about night works. Use LAST and make two realistic commitments. <b>Round 2</b>, Tuesday 11:15 at the gate: a 90-second doorstep interview after the scaffold incident, holding-statement facts only." },
      { type: "table", title: "Secret cards the other side is holding", eyebrow: "Card B",
        cols: ["Who", "What they will do"],
        rows: [
          ["Angry parent", "“Do you even care about our children?”"],
          ["Elderly resident", "Asks the same question three times"],
          ["Journalist", "“Is it true a worker was hurt?” (a false rumour)"],
          ["Journalist", "“Off the record, who is to blame?”"]
        ] },
      { type: "checklist", title: "Success criteria", items: [
        "Empathy before facts",
        "Commitments specific and realistic",
        "Holding-statement facts only at the gate",
        "Bridging used under pressure",
        "No speculation, blame or invented facts",
        "Calm, and inside four minutes"
      ] }
    ],
    startLabel: "Take the hot seat",
    games: [
      { type: "boss", label: "Hot seat", title: "Community hall, 20:00 → site gate, Tuesday 11:15",
        clock: 240, clockNote: "Two rounds in four minutes. Finishing early earns extra speed points.",
        meters: ["Your credibility", "Public trust"],
        intro: "Round 1. About 30 families are in the hall. Um Khalid stands up first.",
        criteria: [
          { id: "emp", label: "Empathy before facts" },
          { id: "commit", label: "Two specific, realistic commitments", need: 2 },
          { id: "hold", label: "Holding-statement facts at the gate" },
          { id: "bridge", label: "Bridging used under pressure", need: 2 },
          { id: "noinv", label: "No speculation, blame or invented facts" },
          { id: "time", label: "Inside four minutes" }
        ],
        stages: [
          { t: "Round 1 · Opening", say: [{ w: "Um Khalid", x: "Do you even care about our children? They cannot sleep. The breaking machine starts at midnight and nobody told us anything!" }],
            o: [
              { x: "“Thank you for coming, and I'm sorry. You should have been informed before the night works started, and we did not do that well enough.”", c: 15, ok: 1, crit: "emp", fb: "Thanked her and apologised for the impact before any facts." },
              { x: "“Please calm down. All our night works are within the permit, so it's legal.”", c: -15, fb: "Two “never say” phrases. The room gets angrier." },
              { x: "“The rock breaker is necessary because the excavation is in limestone at minus 18 metres.”", c: -8, fb: "Facts before empathy, in jargon. She feels unheard." }
            ] },
          { t: "Round 1 · Listen", say: [{ w: "Um Khalid", x: "And the trucks wait outside the school with their engines running…" }],
            o: [
              { x: "“Can I check I understand? The main problems are the rock breaker after midnight, trucks waiting outside the school, and dust. Is that right?”", c: 12, ok: 1, fb: "Listened, then checked understanding. She nods." },
              { x: "“Yes, yes, I know. I already know all the problems.”", c: -10, fb: "Interrupting tells her you are not listening." },
              { x: "“That's not my department. The trucks belong to the logistics subcontractor.”", c: -12, fb: "Never pass the problem on. You represent WAHAT." }
            ] },
          { t: "Round 1 · Solve", say: [{ w: "Um Khalid", x: "So what are you going to do about it?" }],
            o: [
              { x: "“Here is what we can commit to from Sunday: no rock breaking after 23:00, and trucks will wait inside the site, not outside the school.”", c: 15, ok: 1, crit: "commit", fb: "Specific, realistic commitments with a start date." },
              { x: "“We will stop all night work from tomorrow. Completely.”", c: -12, inv: 1, fb: "An unrealistic promise you cannot keep. Night work reduces daytime traffic and will continue." },
              { x: "“We will try our best to reduce the noise.”", c: -6, fb: "Too vague. Residents cannot check “our best”." }
            ] },
          { t: "Round 1 · The same question again", say: [{ w: "Elderly resident", x: "My son, I'm asking again: when will the noise at night stop?" }],
            o: [
              { x: "“Thank you for asking again; it's important. From this Sunday, no breaking after 23:00. Some quieter night work must continue until March, because it keeps the main road open in the day. And we'll spray water twice a night for the dust.”", c: 15, ok: 1, crit: ["commit", "emp"], fb: "Patient and respectful, honest about the limit, with a second specific commitment." },
              { x: "“As I said twice already, I answered that.”", c: -12, fb: "Impatience with an elderly resident loses the whole room." },
              { x: "“Soon, very soon, don't worry.”", c: -8, fb: "No date, no detail. Show respect with a clear answer." }
            ] },
          { t: "Round 1 · Close", say: [{ w: "Um Khalid", x: "And if it doesn't change?" }],
            o: [
              { x: "“This is my number and the hotline. I'll come back in two weeks to check these changes are working for you. Thank you all for coming.”", c: 12, ok: 1, fb: "Thank and follow up, with a named contact." },
              { x: "“Then call the client. Goodnight.”", c: -10, fb: "No ownership and no follow-up." },
              { x: "“It will change. I guarantee it 100%.”", c: -6, fb: "A guarantee is not a follow-up plan." }
            ] },
          { t: "Round 2 · The gate, 11:15", say: [{ w: "coach", x: "Tuesday. The scaffold fell at 10:40. The holding statement went out at 10:55. A journalist from Riyadh Business Review is at the gate." }, { w: "Journalist", x: "What happened here this morning?" }],
            o: [
              { x: "“At about 10:40 a section of scaffolding fell at the site boundary. No one was injured, and the area has been made safe and closed. We're working with the authorities to find out what happened, and we'll update at 14:00.”", c: 15, ok: 1, crit: "hold", fb: "Holding-statement facts only: what, people, action, next update." },
              { x: "“No comment.”", c: -15, fb: "Silence looks like hiding. Give the verified facts." },
              { x: "“Some scaffolding fell. I think the subcontractor overloaded it.”", c: -15, inv: 1, fb: "Speculation and blame. Never before the investigation." }
            ] },
          { t: "Round 2 · The rumour", say: [{ w: "Journalist", x: "Is it true a worker was hurt? People are saying so online." }],
            o: [
              { x: "“I understand why people are asking. What I can confirm is that no one was injured. Every worker has been accounted for.”", c: 15, ok: 1, crit: "bridge", fb: "Acknowledged, bridged, and corrected the rumour with a verified fact." },
              { x: "“I'm not sure. Maybe one person was.”", c: -15, inv: 1, fb: "You have just created a false story. Use only verified facts." },
              { x: "“That's fake news. You people always exaggerate.”", c: -12, fb: "Attacking the journalist becomes the headline." }
            ] },
          { t: "Round 2 · Off the record", say: [{ w: "Journalist", x: "Off the record, just between us: who is to blame?" }],
            o: [
              { x: "“What I can say is that safety always comes before the schedule on this project. An investigation is under way, and we'll share the findings.”", c: 15, ok: 1, crit: "bridge", fb: "There is no off the record. You bridged to your key message." },
              { x: "“Between us? The scaffolding subcontractor.”", c: -15, inv: 1, fb: "Blame plus speculation, and it will be printed." },
              { x: "“Turn off your phone first, then I'll tell you.”", c: -12, fb: "Assume everything is on the record." }
            ] },
          { t: "Round 2 · The delay", say: [{ w: "Journalist", x: "Last one. How long will this delay WAHAT?" }],
            o: [
              { x: "“It's too early to say. We're reviewing every scaffold on site today. Our spokesperson will give a full update at 14:00.”", c: 12, ok: 1, fb: "No delay estimate; action plus the next update." },
              { x: "“About three weeks, maybe a month.”", c: -15, inv: 1, fb: "An unverified estimate becomes tomorrow's headline." },
              { x: "“It was only a small scaffold. It's not a big deal.”", c: -12, fb: "Minimising sounds careless. Any incident is serious." }
            ] }
        ],
        winAt: 80,
        winTitle: "The neighbourhood trusts you.",
        loseTitle: "Trust is not there yet.",
        win: { w: "Um Khalid", x: "I watched your interview at the gate. You told us the truth both times. We will give you the two weeks." },
        lose: { w: "Eng. Saad Al-Dossary", x: "The client office has had more calls since your interview. Let's prepare together before the 14:00 update." },
        perform: "Hot seat in threes. A is the WAHAT engineer; B plays the residents, then the journalist, using the secret cards; C observes and scores the six criteria. 2 rounds × 8 minutes, then a 10-minute debrief."
      }
    ]
  }
  ]
};
