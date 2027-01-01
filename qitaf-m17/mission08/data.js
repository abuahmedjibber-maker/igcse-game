/* Module 17 · Engineering the Vision · Mission 08 · Pitch & Personal Brand */
window.MISSION = {
  num: "08",
  week: "Week 4 · Lead",
  headline: "Sell Your Ideas, Build Your <em>Name</em>",
  intro: "Good ideas die in silence. Pitch innovation in 90 seconds, prove it with the business case, and be visible in the market you are building. Win eight stations and earn the <b>Innovation Pitcher</b> badge.",
  scenario: "WAHAT holds its first Innovation Day. Each engineer has 90 seconds in front of the client's panel to propose one improvement. Abdullah wants to replace site diesel generators with a solar–battery hybrid. The best idea gets funded, and the panel includes recruiters from two giga-projects.",
  objectives: [
    "Deliver a 60–90-second pitch with Hook, Problem, Solution, Proof, Ask",
    "Present the business case: CAPEX, OPEX, savings and payback",
    "Build a professional LinkedIn presence and network at industry events"
  ],
  badge: "Innovation Pitcher",
  keep: [
    "Pitch in five moves: Hook · Problem · Solution · Proof · Ask",
    "Speak the money language: CAPEX, OPEX, savings, payback",
    "Use action titles: the insight first, then the axes",
    "Answer questions with the Q&amp;A loop and PREP",
    "Build your brand: a keyword headline, results, regular posts, 48-hour follow-up"
  ],
  portfolio: "Submit (1) your 90-second pitch video with a one-slide visual, and (2) your updated LinkedIn headline and About section (screenshot or text). Optional: send one real networking follow-up message.",
  portfolioDue: "Due before the Final Day",
  certSkills: "The 90-second pitch  ·  The business case  ·  Action titles  ·  Q&A with PREP  ·  Personal brand",
  next: { href: "../final/", label: "Next: Final Day · The Vision Simulation" },

  stations: [
    /* ---------------- 1 ---------------- */
    {
      title: "The 90-Second Pitch",
      blurb: "Five moves, about 15–20 seconds each: Hook, Problem, Solution, Proof, Ask. Build a winning pitch for all three disciplines.",
      skill: "Structure",
      startLabel: "Start building pitches",
      learn: [
        { type: "scenario", title: "Innovation Day, 09:00", text: "Each engineer gets exactly 90 seconds in front of the client's panel. The bell rings at 90 seconds. One idea, one Ask." },
        { type: "steps", title: "The 90-second pitch: Hook, Problem, Solution, Proof, Ask", eyebrow: "Abdullah's model pitch",
          items: [
            { k: "H", h: "Hook", p: "Start with an image, not a technology.", ex: "“Every day, our site burns enough diesel to drive a family car 10,000 kilometres.”" },
            { k: "P", h: "Problem", p: "Quantify the pain: cost, time, risk, people.", ex: "“Four generators run 20 hours a day: about SAR 55,000 of fuel a month, plus noise near homes.”" },
            { k: "S", h: "Solution", p: "One idea, said simply.", ex: "“A 250 kW solar–battery hybrid, with one generator kept only as backup.”" },
            { k: "P", h: "Proof", p: "Trial data, a reference, a payback.", ex: "“A 3-month trial on the east compound cut fuel use by 68%. Payback in about 2 years.”" },
            { k: "A", h: "Ask", p: "Amount, scope and date.", ex: "“I'm asking the panel to approve SAR 1.2 million to roll it out to all compounds by March.”" }
          ] },
        { type: "checklist", title: "Why it works", eyebrow: "Four reasons",
          items: [
            "It starts with an image, not a technology",
            "Every claim has a number",
            "The Ask is specific: amount, scope, date",
            "It fits in 90 seconds because it says one idea",
            { t: "Weak ending: “So… yeah, that's it.” End with the Ask, pause, then invite questions.", bad: true }
          ] }
      ],
      games: [
        { type: "order", label: "Build 3 pitches", title: "Build the pitch",
          hint: "Tap a line, then tap the move it belongs to.",
          slots: ["HOOK", "PROBLEM", "SOLUTION", "PROOF", "ASK"],
          rounds: [
            { disc: "mech", title: "Mechanical · Abdullah's solar–battery hybrid",
              parts: [
                "“Every day, our site burns enough diesel to drive a family car 10,000 kilometres.”",
                "“Four generators run 20 hours a day: about SAR 55,000 of fuel a month, plus noise near homes.”",
                "“A 250 kW solar–battery hybrid, with one generator kept only as backup.”",
                "“A 3-month trial on the east compound cut fuel use by 68%. Payback in about 2 years.”",
                "“I'm asking the panel to approve SAR 1.2 million to roll it out to all compounds by March.”"
              ],
              trap: "“Sorry, my English is not very good, but I think solar is a good idea.”",
              trapWhy: "Never apologise for your English. Start with authority." },
            { disc: "civil", title: "Civil · Faisal's BIM rebar schedules",
              parts: [
                "“Every week, the interchange site throws away almost two truckloads of cut-off rebar.”",
                "“Hand-written cutting lists waste about 6% of our steel: roughly SAR 40,000 a month, plus extra crane lifts.”",
                "“BIM-generated cut-and-bend schedules, sent straight to the rebar yard's machines.”",
                "“A 6-week trial on Level B2 cut waste to under 2%. Payback in about 7 months.”",
                "“I'm asking the panel to approve SAR 180,000 for software and training, starting on 1 February.”"
              ],
              trap: "“So… yeah, that's it. Any questions?”",
              trapWhy: "A weak ending wastes your best moment. End with the Ask, then pause." },
            { disc: "elec", title: "Electrical · Noura's drone thermal surveys",
              parts: [
                "“Right now, nobody can see a hot spot on our solar canopies until it fails.”",
                "“We inspect 8 MW of panels by hand twice a year: it is slow, and faults stay hidden for months.”",
                "“Quarterly drone thermal surveys, with software flagging faulty strings automatically.”",
                "“A pilot on two canopies found 14 faulty modules in one morning.”",
                "“I'm asking for SAR 250,000 to buy the drone and train two technicians by April.”"
              ],
              trap: "“Solar is very good technology, and drones are very modern.”",
              trapWhy: "A topic, not a benefit. No number, no proof." }
          ] },
        { type: "mcq", label: "Which move?", qlabel: "Line",
          items: [
            { ctx: "Which move is this line?", q: "“What if we could cut site fuel costs by two-thirds?”", o: ["Hook", "Proof", "Ask"], why: "A question with a benefit grabs attention in the first seconds." },
            { ctx: "Which move is this line?", q: "“Our three-month trial showed a 68% cut in fuel use.”", o: ["Proof", "Problem", "Hook"], why: "Trial results are evidence. Proof turns an idea into a safe decision." },
            { ctx: "Which move is this line?", q: "“The decision we need today is approval of SAR 1.2 million.”", o: ["Ask", "Solution", "Problem"], why: "The Ask names the amount and asks for a decision." },
            { ctx: "Which move is this line?", q: "“Four generators run 20 hours a day, plus noise near homes.”", o: ["Problem", "Solution", "Ask"], why: "The Problem quantifies the pain: hours, cost, people affected." },
            { ctx: "Timing", q: "In a 90-second pitch, how long is each of the five moves?", o: ["About 15–20 seconds", "About 5 seconds", "About 60 seconds"], why: "Five moves × 15–20 seconds fits the 90-second bell." },
            { ctx: "Focus", q: "Why does the model pitch fit in 90 seconds?", o: ["It says one idea", "It skips the numbers", "It speaks very fast"], why: "One idea per pitch. Three ideas in 90 seconds means none is remembered." }
          ] }
      ]
    },

    /* ---------------- 2 ---------------- */
    {
      title: "The Business Case",
      blurb: "Decision-makers buy outcomes. Speak the money language and show when the investment pays for itself.",
      skill: "Money language",
      startLabel: "Start the money round",
      learn: [
        { type: "cards", title: "The money words", eyebrow: "Speak like a decision-maker",
          items: [
            { k: "UPFRONT", h: "CAPEX", p: "Capital expenditure: the upfront cost. Hybrid system: SAR 1.2 M.", ar: "النفقات الرأسمالية", say: "CAPEX, capital expenditure" },
            { k: "RUNNING", h: "OPEX", p: "Operating expenditure: the running cost, such as fuel and maintenance.", ar: "النفقات التشغيلية", say: "OPEX, operating expenditure" },
            { k: "PER YEAR", h: "Savings", p: "About SAR 600k a year in net OPEX: SAR 450k of fuel (68% of 12 × SAR 55k) + SAR 150k of generator rental and servicing.", ar: "الوفورات", say: true },
            { k: "FORMULA", h: "Payback period", p: "CAPEX ÷ annual savings = 1.2 M ÷ 0.6 M = 2 years.", ar: "فترة الاسترداد", say: true },
            { k: "LIFETIME", h: "ROI", p: "Return on investment over the system's whole life.", ar: "العائد على الاستثمار", say: "R O I, return on investment" },
            { k: "RULE", h: "Show the payback", p: "Decision-makers buy outcomes. Tell them when the investment pays for itself." }
          ] },
        { type: "bars", title: "When the hybrid system pays for itself", eyebrow: "Cumulative net savings vs CAPEX",
          items: [
            { label: "CAPEX (upfront)", value: 1.2, display: "SAR 1.2 M", col: "#F2846F" },
            { label: "Savings after year 1", value: 0.6, display: "SAR 0.6 M", col: "#7CC6E8" },
            { label: "Savings after year 2", value: 1.2, display: "SAR 1.2 M · payback", col: "#E3B95A" },
            { label: "Savings after year 3", value: 1.8, display: "SAR 1.8 M", col: "#A9EBC8" }
          ],
          note: "At the end of year 2, cumulative savings equal the CAPEX: that is the payback point. Everything after that is return." }
      ],
      games: [
        { type: "match", label: "Money words", title: "Match each money word to its meaning",
          hint: "Tap a term on the left, then its meaning on the right.",
          pairs: [
            { t: "CAPEX", d: "The upfront cost of buying and installing the system" },
            { t: "OPEX", d: "The running cost: fuel, maintenance, operators" },
            { t: "Savings", d: "The reduction in running cost each year" },
            { t: "Payback period", d: "CAPEX ÷ annual savings: when the investment pays for itself" },
            { t: "ROI", d: "Return on investment over the system's whole life" }
          ] },
        { type: "mcq", label: "Payback", qlabel: "Case",
          items: [
            { ctx: "Mission 08 quiz", q: "CAPEX is SAR 900k; annual savings are SAR 300k. The simple payback is…", o: ["3 years", "0.3 years", "1.2 years"], why: "Payback = CAPEX ÷ annual savings = 900k ÷ 300k = 3 years." },
            { ctx: "Abdullah's hybrid", q: "CAPEX SAR 1.2 M; net savings SAR 600k a year (fuel, generator rental and servicing). Payback?", o: ["2 years", "6 months", "7.2 years"], why: "1.2 M ÷ 0.6 M = 2 years." },
            { ctx: "Faisal's rebar schedules", q: "CAPEX SAR 180,000; savings about SAR 27,000 a month. Payback?", o: ["About 7 months", "About 7 years", "About 7 weeks"], why: "180,000 ÷ 27,000 ≈ 6.7, so about 7 months." },
            { ctx: "Money words", q: "Diesel, generator servicing and operator wages are…", o: ["OPEX", "CAPEX", "ROI"], why: "Running costs are operating expenditure." },
            { ctx: "Money words", q: "The 250 kW solar array, batteries and installation are…", o: ["CAPEX", "OPEX", "Payback"], why: "The upfront investment is capital expenditure." },
            { ctx: "Say it like a professional", q: "Which sentence presents the business case best?", o: ["“It saves about SAR 600,000 a year and pays for itself in two years.”", "“It will save a lot of money.”", "“It is very cheap in the long term, believe me.”"], why: "Quantified and time-bound. Decision-makers buy outcomes they can check." }
          ] }
      ]
    },

    /* ---------------- 3 ---------------- */
    {
      title: "Action Titles",
      blurb: "Data, insight, action. A chart title should state the conclusion, not just the topic.",
      skill: "Storytelling with data",
      startLabel: "Start the data round",
      learn: [
        { type: "compare", title: "Topic titles vs action titles", eyebrow: "The audience gets it in 3 seconds",
          rows: [
            ["“Diesel consumption 2026”", "“Diesel use fell 68% after the hybrid trial”", "States the conclusion with a number."],
            ["“Clash detection results”", "“MEP clashes halved in four weeks; 23 remain critical”", "Progress plus what still needs attention."],
            ["“Manpower histogram”", "“We need 40 more fixers in March to hold the milestone”", "Turns data into a request for action."],
            ["“Energy data, Building C”", "“Building C uses 30% more cooling than design: investigate”", "Insight first, then the action."]
          ] },
        { type: "steps", title: "Three rules for every chart", eyebrow: "Data · Insight · Action",
          items: [
            { k: "1", h: "One message", p: "One message per chart. If you have three messages, make three charts." },
            { k: "2", h: "Highlight", p: "Highlight the key bar or point in colour. Grey the rest." },
            { k: "3", h: "Insight first", p: "Say the insight out loud before you explain the axes." }
          ] },
        { type: "callout", tone: "bad", title: "Topic titles fail:", text: "the audience must work out the meaning themselves, and may get it wrong." }
      ],
      games: [
        { type: "sort", label: "Do or don't", title: "Chart habits: do or don't?",
          bins: [ { id: "do", label: "Do", sub: "The panel gets it in 3 seconds", col: "#A9EBC8" }, { id: "dont", label: "Don't", sub: "The panel has to guess", col: "#F2846F" } ],
          cards: [
            { t: "State the conclusion in the title", b: "do" },
            { t: "One message per chart", b: "do" },
            { t: "Colour the key bar, grey the rest", b: "do" },
            { t: "Say the insight before the axes", b: "do" },
            { t: "Put a number in the title", b: "do" },
            { t: "Title the chart “Chart 4”", b: "dont" },
            { t: "Give every bar a different bright colour", b: "dont" },
            { t: "Explain the axes first, the conclusion last", b: "dont" },
            { t: "Show three messages in one chart", b: "dont" },
            { t: "Use the topic as the title: “Clash results, March”", b: "dont" }
          ] },
        { type: "memory", label: "Upgrade titles", title: "Memory match: topic title ↔ action title",
          pairs: [
            { t: "Diesel consumption 2026", d: "Diesel use fell 68% after the hybrid trial" },
            { t: "Clash detection results", d: "MEP clashes halved in four weeks; 23 remain critical" },
            { t: "Manpower histogram", d: "We need 40 more fixers in March to hold the milestone" },
            { t: "Energy data, Building C", d: "Building C uses 30% more cooling than design: investigate" },
            { t: "Substation programme", d: "Substation energisation is three weeks ahead of plan" },
            { t: "Rebar waste, Level B2", d: "Rebar waste fell from 6% to under 2% in six weeks" }
          ] },
        { type: "mcq", label: "Quiz", qlabel: "Question",
          items: [
            { ctx: "Mission 08 quiz", q: "Which is an action title?", o: ["“MEP clashes halved in four weeks”", "“Clash results, March”", "“Chart 4”"], why: "An action title states the insight, so the audience gets it in 3 seconds." },
            { ctx: "Presenting a chart", q: "What should you say first when you show a chart?", o: ["The insight", "The units on the y-axis", "Where the data came from, in full detail"], why: "Say the insight out loud before explaining the axes." },
            { ctx: "Upgrade the title", q: "Best action title for a cooling-load chart that is over design?", o: ["“Building C uses 30% more cooling than design: investigate”", "“Cooling data, Building C”", "“Building C chart”"], why: "Insight + number + action, in one line." }
          ] }
      ]
    },

    /* ---------------- 4 ---------------- */
    {
      title: "Voice and Presence",
      blurb: "How you say it decides whether they remember it. The Four Ps, practise aloud, and one myth.",
      skill: "Delivery",
      startLabel: "Start the delivery round",
      learn: [
        { type: "cards", title: "The Four Ps, plus practice", eyebrow: "Delivery",
          items: [
            { k: "1", h: "Pace", p: "About 130–150 words a minute. Slow down for numbers and the Ask." },
            { k: "2", h: "Pause", p: "Pause 2 seconds before and after your key number. Silence signals importance." },
            { k: "3", h: "Pitch", p: "Falling intonation at the end of statements sounds confident. Rising sounds unsure." },
            { k: "4", h: "Posture", p: "Stand still, feet apart, open hands, eye contact with each panel member." },
            { k: "+", h: "Practise aloud", p: "Record yourself three times. Most improvement happens between take 1 and take 3." },
            { k: "!", h: "Myth: “7-38-55”", p: "The claim that 93% of meaning is non-verbal misreads Mehrabian's research. Your words matter most." }
          ] },
        { type: "model", title: "Practise the pause", eyebrow: "Read it aloud",
          text: "A three-month trial on the east compound cut fuel use by… [pause] …68 percent. [pause]\nPayback in about two years.\nI'm asking the panel to approve SAR 1.2 million… [pause] …to roll it out to all compounds by March. [pause]",
          note: "Slow down for the numbers and the Ask." }
      ],
      games: [
        { type: "sort", label: "Confident or unsure?", title: "Does this sound confident or unsure?",
          bins: [ { id: "conf", label: "Sounds confident", col: "#A9EBC8" }, { id: "uns", label: "Sounds unsure", col: "#F2846F" } ],
          cards: [
            { t: "Falling intonation at the end of statements", b: "conf" },
            { t: "A 2-second pause before the key number", b: "conf" },
            { t: "About 140 words a minute", b: "conf" },
            { t: "Eye contact with each panel member", b: "conf" },
            { t: "Standing still, feet apart, open hands", b: "conf" },
            { t: "Rising intonation at the end of statements", b: "uns" },
            { t: "Rushing through the numbers", b: "uns" },
            { t: "Reading the pitch from your phone", b: "uns" },
            { t: "Walking up and down while you talk", b: "uns" },
            { t: "Opening with “Sorry for my English”", b: "uns" }
          ] },
        { type: "mcq", label: "Quiz", qlabel: "Question",
          items: [
            { ctx: "Pace", q: "What is a good speaking pace for a pitch?", o: ["About 130–150 words a minute", "About 60 words a minute", "About 250 words a minute"], why: "130–150 wpm is clear for non-native listeners. Slow down for numbers and the Ask." },
            { ctx: "Pause", q: "When should you pause for about 2 seconds?", o: ["Before and after your key number", "In the middle of every sentence", "Never: silence looks weak"], why: "Silence signals importance. The panel will remember the number." },
            { ctx: "Practise aloud", q: "How many recorded takes does the course recommend?", o: ["Three", "One", "Ten"], why: "Most improvement happens between take 1 and take 3." },
            { ctx: "The myth", q: "“93% of meaning is non-verbal.” What is true?", o: ["It misreads Mehrabian's research; your words matter most", "It is proven for all presentations", "It means you don't need to prepare your words"], why: "The 7-38-55 claim is a myth when applied to pitches. Content matters most." }
          ] }
      ]
    },

    /* ---------------- 5 ---------------- */
    {
      title: "Phrase Bank and Clinic",
      blurb: "Open, signpost, prove and ask. Replace the pitch lines that lose funding.",
      skill: "Language",
      startLabel: "Start sorting phrases",
      learn: [
        { type: "phrases", title: "Pitching: open, prove and ask", eyebrow: "Phrase bank",
          groups: [
            { h: "Strong openings", items: ["“What if we could cut site fuel costs by two-thirds?”", "“Every day, this site loses three hours to…”", "“In the next 90 seconds, I'll show you how we can save…”"] },
            { h: "Proof and credibility", items: ["“Our three-month trial showed…”", "“This is already standard on [named project type].”", "“The numbers are conservative: we assumed…”"] },
            { h: "Asking clearly", items: ["“I'm asking for approval of…, by…”", "“The decision we need today is…”", "“With your support, we can start on 1 February.”"] }
          ] },
        { type: "compare", title: "Pitch lines that lose funding, and better ones", eyebrow: "Language clinic",
          rows: [
            ["“I will talk about solar. Solar is very good technology.”", "“What if we could cut site fuel costs by two-thirds, starting next quarter?”", "A hook with a benefit, not a topic."],
            ["“It will save a lot of money.”", "“It saves about SAR 600,000 a year and pays for itself in two years.”", "Quantified and time-bound."],
            ["“Maybe, if possible, you can think about supporting this idea?”", "“I'm asking you to approve SAR 1.2 million today so we can start on 1 February.”", "A clear, confident Ask."],
            ["“Sorry, my English is not very good, but…”", "“Good morning. I'm Abdullah Al-Harbi, mechanical engineer on the district cooling plant.”", "Never apologise for your English. Start with authority."]
          ] },
        { type: "callout", tone: "bad", title: "Avoid weak endings:", text: "“So… yeah, that's it” or “Any questions?” as your last words. End with the Ask, pause, and then invite questions." }
      ],
      games: [
        { type: "sort", label: "Sort phrases", title: "Open, prove or ask?",
          bins: [ { id: "open", label: "Open", sub: "Hook the panel" }, { id: "prove", label: "Prove", sub: "Build credibility" }, { id: "ask", label: "Ask", sub: "Get the decision" } ],
          cards: [
            { t: "“What if we could cut site fuel costs by two-thirds?”", b: "open" },
            { t: "“Every day, this site loses three hours to…”", b: "open" },
            { t: "“In the next 90 seconds, I'll show you how we can save…”", b: "open" },
            { t: "“Our three-month trial showed…”", b: "prove" },
            { t: "“This is already standard on metro stations of this size.”", b: "prove" },
            { t: "“The numbers are conservative: we assumed…”", b: "prove" },
            { t: "“I'm asking for approval of SAR 250,000, by April.”", b: "ask" },
            { t: "“The decision we need today is…”", b: "ask" },
            { t: "“With your support, we can start on 1 February.”", b: "ask" }
          ] },
        { type: "mcq", label: "Clinic", qlabel: "Case",
          items: [
            { ctx: "Choose the strong version · Hook", q: "Your first sentence to the panel:", o: ["“What if we could cut site fuel costs by two-thirds, starting next quarter?”", "“I will talk about solar. Solar is very good technology.”", "“Today my topic is renewable energy.”"], why: "A hook with a benefit, not a topic." },
            { ctx: "Choose the strong version · Benefit", q: "The panel asks what it saves.", o: ["“It saves about SAR 600,000 a year and pays for itself in two years.”", "“It will save a lot of money.”", "“The savings are very big, inshallah.”"], why: "Quantified and time-bound." },
            { ctx: "Choose the strong version · Ask", q: "Your final sentence:", o: ["“I'm asking you to approve SAR 1.2 million today so we can start on 1 February.”", "“Maybe, if possible, you can think about supporting this idea?”", "“So… yeah, that's it. Any questions?”"], why: "A clear, confident Ask: amount, decision, date." },
            { ctx: "Choose the strong version · Opening", q: "You walk to the front of the room.", o: ["“Good morning. I'm Abdullah Al-Harbi, mechanical engineer on the district cooling plant.”", "“Sorry, my English is not very good, but…”", "“Er… can everyone hear me? OK… so…”"], why: "Never apologise for your English. Start with authority." },
            { ctx: "Mission 08 quiz", q: "The best way to end a pitch is…", o: ["A clear Ask, then a pause", "“Any questions?”", "“Sorry for my English.”"], why: "End with the Ask, pause, and then invite questions." }
          ] }
      ]
    },

    /* ---------------- 6 ---------------- */
    {
      title: "The Q&amp;A Loop",
      blurb: "Panels test you in Q&amp;A. Answer any question in four steps, with PREP at the centre.",
      skill: "Q&A",
      startLabel: "Start the Q&A round",
      learn: [
        { type: "steps", title: "Answer any question in four steps", eyebrow: "This is where pitches are won or lost",
          items: [
            { k: "1", h: "Listen fully", p: "Don't start answering in your head. Let the questioner finish." },
            { k: "2", h: "Thank and paraphrase", p: "This also buys thinking time.", ex: "“Good question. So you're asking about battery life in summer heat?”" },
            { k: "3", h: "Answer with PREP", p: "Point · Reason · Example · Point again. Keep it under 40 seconds." },
            { k: "4", h: "Check", p: "Then move on.", ex: "“Does that answer your question?”" }
          ] },
        { type: "model", title: "A PREP answer", eyebrow: "Abdullah answers the panel",
          text: "(Point) The batteries will perform in Riyadh's summer.\n(Reason) The containers are air-conditioned and rated to 50°C ambient.\n(Example) The same system ran through August in our trial with no shutdowns.\n(Point) So heat is a managed risk, not a barrier.",
          note: "Under 40 seconds." }
      ],
      games: [
        { type: "order", label: "Build PREP answers", title: "Build the PREP answer",
          hint: "Tap a sentence, then tap its place in the PREP answer.",
          slots: ["POINT", "REASON", "EXAMPLE", "POINT AGAIN"],
          rounds: [
            { disc: "mech", title: "Mechanical · “Will the batteries survive Riyadh's summer?”",
              parts: [
                "The batteries will perform in Riyadh's summer.",
                "The containers are air-conditioned and rated to 50°C ambient.",
                "The same system ran through August in our trial with no shutdowns.",
                "So heat is a managed risk, not a barrier."
              ],
              trap: "Honestly, nobody can know what will happen in August.",
              trapWhy: "Vague and unhelpful. Answer with evidence." },
            { disc: "civil", title: "Civil · “Won't BIM schedules slow the rebar yard down?”",
              parts: [
                "The BIM schedules will make the rebar yard faster, not slower.",
                "The cut lists go straight to the bending machines, so nobody re-types them.",
                "On Level B2, the yard finished its weekly cutting a day early.",
                "So the change saves time as well as steel."
              ],
              trap: "Maybe a little slower at first, but I'm sure it's fine.",
              trapWhy: "A guess. Give a reason and an example instead." },
            { disc: "elec", title: "Electrical · “Is it safe to fly drones near the substation?”",
              parts: [
                "Yes, the surveys can be flown safely near the substation.",
                "Flights follow a permit-to-work, a fixed flight path and a minimum distance from live equipment.",
                "In our pilot, the drone surveyed two canopies in one morning with no permit breaches.",
                "So the risk is controlled by the same safety system we use for all site work."
              ],
              trap: "Drones are very safe these days, everyone uses them.",
              trapWhy: "No evidence, no safety controls named." }
          ] },
        { type: "mcq", label: "Quiz", qlabel: "Question",
          items: [
            { ctx: "Mission 08 quiz", q: "What does PREP stand for?", o: ["Point, Reason, Example, Point", "Plan, Review, Edit, Present", "Problem, Result, Evidence, Proposal"], why: "Point · Reason · Example · Point again. Keep it under 40 seconds." },
            { ctx: "Step 2", q: "Why thank and paraphrase the question?", o: ["It checks understanding and buys thinking time", "It makes the answer longer", "It avoids answering"], why: "“So you're asking about battery life in summer heat?” confirms the question and gives you a moment." },
            { ctx: "Step 1", q: "While the panel member is still speaking, you should…", o: ["Listen fully and let them finish", "Start planning your answer in your head", "Interrupt to save time"], why: "Don't start answering in your head. You may miss the real question." },
            { ctx: "Step 4", q: "After your PREP answer, what do you say?", o: ["“Does that answer your question?”", "“Next question, please.”", "Nothing: wait in silence"], why: "Check, then move on." },
            { ctx: "Length", q: "How long should a PREP answer be?", o: ["Under 40 seconds", "About 3 minutes", "As long as needed to show everything you know"], why: "Short answers keep the panel's attention and leave time for more questions." }
          ] }
      ]
    },

    /* ---------------- 7 ---------------- */
    {
      title: "Personal Brand and Networking",
      blurb: "Be found by the right recruiters. A keyword headline, results, regular posts, and a 48-hour follow-up.",
      skill: "Visibility",
      startLabel: "Start the brand round",
      learn: [
        { type: "dialogue", title: "Noura's LinkedIn profile", eyebrow: "Model profile",
          lines: [
            { w: "Eng. Noura Al-Qahtani · Headline", x: "Electrical Engineer | Substations &amp; Smart Grids | Renewable Integration | Vision 2030 Infrastructure | SCE Professional Engineer", col: "var(--elec)" },
            { w: "Eng. Noura Al-Qahtani · About", x: "I help deliver reliable, low-carbon power for Saudi Arabia's new districts. On Project WAHAT I lead the 132/13.8 kV substation and 8 MW of solar canopies, from design review to commissioning. I care about safety, clear coordination with international teams, and developing young Saudi engineers.", col: "var(--elec)" }
          ],
          notice: ["Headline: role, specialisms, sector, credential", "About: what she does and for whom, one proof with numbers, what she cares about"] },
        { type: "cards", title: "Five profile rules", eyebrow: "Found by the right recruiters",
          items: [
            { k: "HEADLINE", h: "Headline formula", p: "Role | 2–3 specialisms | sector | credential. Use the keywords recruiters search for." },
            { k: "ABOUT", h: "About: 3 short paragraphs", p: "What you do and for whom · one proof with numbers · what you care about." },
            { k: "EXPERIENCE", h: "Experience as results", p: "“Commissioned 3 substations with zero lost-time incidents”, not “Responsible for substations”." },
            { k: "RHYTHM", h: "Post once a fortnight", p: "A lesson learned, a site milestone (approved for sharing), an event takeaway." },
            { k: "RISK", h: "Stay confidential", p: "No drawings, prices or unreleased project information. Check your company's social media policy." }
          ] },
        { type: "steps", title: "Working the room at an industry event", eyebrow: "Go with a plan",
          items: [
            { k: "1", h: "Open", p: "Name, role, project, then a question.", ex: "“Hello, I'm Faisal. I'm a civil engineer on a metro interchange project. What brings you here?”" },
            { k: "2", h: "Connect", p: "Ask about their work; find a link.", ex: "“You're in tunnelling? We've just hit hard rock…”" },
            { k: "3", h: "Exchange", p: "Offer value: an insight, a contact, an event. Swap LinkedIn details (QR code)." },
            { k: "4", h: "Exit politely", p: "", ex: "“It's been great talking. I don't want to keep you. Let's connect on LinkedIn.”" },
            { k: "5", h: "Follow up", p: "Within 48 hours. A personal message: where you met, what you discussed, one next step." }
          ] },
        { type: "model", title: "Faisal's follow-up message", eyebrow: "Sent within 48 hours",
          text: "Dear Mr. Rossi,\nIt was a pleasure meeting you at the tunnelling seminar on Tuesday. I enjoyed your point about TBM data monitoring. As promised, I'm sharing the article on rock excavation in Riyadh. I'd welcome a short call next month to learn about your firm's approach.\nBest regards,\nFaisal Al-Otaibi" }
      ],
      games: [
        { type: "order", label: "Work the room", title: "Faisal at the exhibition: put the conversation in order",
          slots: ["OPEN", "CONNECT", "EXCHANGE", "EXIT", "FOLLOW UP"],
          rounds: [
            { title: "Faisal meets a tunnelling specialist",
              parts: [
                "“Hello, I'm Faisal. I'm a civil engineer on a metro interchange project. What brings you here?”",
                "“You're in tunnelling? We've just hit hard rock on our interchange…”",
                "“There's a good article on rock excavation in Riyadh. Shall we swap LinkedIn details? Here's my QR code.”",
                "“It's been great talking. I don't want to keep you. Let's connect on LinkedIn.”",
                "Two days later: “Dear Mr. Rossi, it was a pleasure meeting you at the tunnelling seminar on Tuesday…”"
              ],
              trap: "“Here are our interchange drawings and the subcontract prices, have a look.”",
              trapWhy: "Never share drawings, prices or unreleased project information." }
          ] },
        { type: "mcq", label: "Quiz", qlabel: "Question",
          items: [
            { ctx: "Headline", q: "Which is the strongest LinkedIn headline?", o: ["“Electrical Engineer | Substations &amp; Smart Grids | Renewable Integration | Vision 2030 Infrastructure | SCE Professional Engineer”", "“Engineer at a company”", "“Looking for opportunities!!!”"], why: "Role | specialisms | sector | credential: the keywords recruiters search for." },
            { ctx: "Experience", q: "Which experience line is written as a result?", o: ["“Commissioned 3 substations with zero lost-time incidents”", "“Responsible for substations”", "“Worked on many electrical things”"], why: "A result with a number shows impact. A duty does not." },
            { ctx: "Confidentiality", q: "Which post is acceptable on LinkedIn?", o: ["A site milestone approved for sharing, with a lesson learned", "A photo of the substation drawings", "The subcontract prices for the cooling plant"], why: "Stay confidential: no drawings, prices or unreleased information. Check your company's policy." },
            { ctx: "Networking", q: "When should you send a follow-up message after an event?", o: ["Within 48 hours", "After a month", "Only if they message you first"], why: "A personal message within 48 hours: where you met, what you discussed, one next step." },
            { ctx: "About section", q: "What should the About section contain?", o: ["What you do and for whom, one proof with numbers, what you care about", "Your full CV, every course and every project", "Your phone number and salary expectations"], why: "Three short paragraphs. Noura's About is the model." },
            { ctx: "Posting rhythm", q: "How often does the course suggest posting?", o: ["Once a fortnight", "Five times a day", "Once a year"], why: "Regular, useful posts keep you visible without noise." }
          ] }
      ]
    },

    /* ---------------- 8 · BOSS ---------------- */
    {
      title: "Boss Level: Innovation Day",
      blurb: "Shark Tank, WAHAT Edition. 90 seconds to pitch your idea to the client's panel, then two hard questions and a recruiter.",
      skill: "Performance",
      boss: true,
      startLabel: "Ring the bell",
      learn: [
        { type: "scenario", title: "Innovation Day · the panel", text: "Three client directors sit with scorecards: Eng. Saad Al-Dossary (client representative), Ms. Sarah Hughes (lead consultant) and a recruiter from a giga-project. The bell rings at 90 seconds. They score Hook · Clarity · Numbers · Ask · Delivery · Q&amp;A, 1–5 each. The top three pitches go to the Final Day investment round." },
        { type: "table", title: "The panel scorecard", eyebrow: "1–5 for each",
          cols: ["Criterion", "What the panel listens for"],
          rows: [
            ["Hook", "An image or question with a benefit in the first 15 seconds"],
            ["Clarity", "One idea, five moves, no jargon"],
            ["Numbers", "Cost, savings, payback, trial results"],
            ["Ask", "Amount, scope and date"],
            ["Delivery", "Pace, pauses, falling intonation, no apologies"],
            ["Q&amp;A", "Thank and paraphrase, PREP, check"]
          ] }
      ],
      games: [
        { type: "boss", label: "Live pitch", title: "Innovation Day · client panel",
          clock: 150, clockNote: "The 90-second pitch plus questions: finish inside 2:30 for extra speed points.",
          meters: ["Your credibility", "Panel confidence"],
          intro: "The bell rings. Your 90 seconds start now.",
          criteria: [
            { id: "hook", label: "A hook with a benefit, not a topic" },
            { id: "num", label: "Numbers for the problem and the proof", need: 2 },
            { id: "ask", label: "A specific Ask: amount, scope, date" },
            { id: "qa", label: "Q&amp;A loop and PREP used twice", need: 2 },
            { id: "noinv", label: "No invented facts" },
            { id: "time", label: "Inside the time limit" }
          ],
          stages: [
            { t: "Hook", say: [{ w: "Eng. Saad Al-Dossary", x: "Welcome. You have 90 seconds. Please begin." }],
              o: [
                { x: { civil: "“Every week, the interchange site throws away almost two truckloads of cut-off rebar.”", elec: "“Right now, nobody can see a hot spot on our solar canopies until it fails.”", mech: "“Every day, our site burns enough diesel to drive a family car 10,000 kilometres.”" }, c: 15, ok: 1, crit: "hook", fb: "An image the panel can see. They are listening." },
                { x: "“Good morning. Sorry, my English is not very good, but I will try.”", c: -12, fb: "Never apologise for your English. Start with authority." },
                { x: { civil: "“I will talk about BIM. BIM is very good technology.”", elec: "“I will talk about drones. Drones are very modern.”", mech: "“I will talk about solar. Solar is very good technology.”" }, c: -8, fb: "A topic, not a benefit. The panel is already checking their phones." }
              ] },
            { t: "Problem",
              o: [
                { x: { civil: "“Hand-written cutting lists waste about 6% of our steel: roughly SAR 40,000 a month, plus extra crane lifts.”", elec: "“We inspect 8 MW of panels by hand twice a year: it is slow, and faults stay hidden for months.”", mech: "“Four generators run 20 hours a day: about SAR 55,000 of fuel a month, plus noise near homes.”" }, c: 15, ok: 1, crit: "num", fb: "The pain is quantified: cost, time and people affected." },
                { x: "“It costs a lot of money and it is a big problem.”", c: -8, fb: "No number. The panel cannot judge the size of the problem." },
                { x: "“This is the biggest waste problem in the whole Kingdom.”", c: -14, inv: 1, fb: "Invented and unverifiable. Your credibility drops." }
              ] },
            { t: "Solution",
              o: [
                { x: { civil: "“BIM-generated cut-and-bend schedules, sent straight to the rebar yard's machines.”", elec: "“Quarterly drone thermal surveys, with software flagging faulty strings automatically.”", mech: "“A 250 kW solar–battery hybrid, with one generator kept only as backup.”" }, c: 15, ok: 1, fb: "One idea, said simply." },
                { x: "“We could do BIM, drones, solar and also a new canteen app.”", c: -10, fb: "Four ideas in 90 seconds means none is remembered." },
                { x: "“An integrated multi-domain digital optimisation platform with synergistic workflows.”", c: -8, fb: "Jargon. Say what it is in plain words." }
              ] },
            { t: "Proof",
              o: [
                { x: { civil: "“A 6-week trial on Level B2 cut waste to under 2%. Payback in about 7 months.”", elec: "“A pilot on two canopies found 14 faulty modules in one morning.”", mech: "“A 3-month trial on the east compound cut fuel use by 68%. Payback in about 2 years.”" }, c: 15, ok: 1, crit: "num", fb: "Trial data and payback: the idea is now a safe decision." },
                { x: "“Everybody knows this works. Trust me.”", c: -10, fb: "No evidence. The panel needs proof, not confidence alone." },
                { x: "“It is guaranteed to save 100% of the cost from day one.”", c: -15, inv: 1, fb: "Invented and impossible. One wild claim destroys every other number." }
              ] },
            { t: "Ask",
              o: [
                { x: { civil: "“I'm asking the panel to approve SAR 180,000 for software and training, starting on 1 February.” [pause]", elec: "“I'm asking for SAR 250,000 to buy the drone and train two technicians by April.” [pause]", mech: "“I'm asking the panel to approve SAR 1.2 million to roll it out to all compounds by March.” [pause]" }, c: 15, ok: 1, crit: "ask", fb: "Amount, scope, date, then a pause. A clear, confident Ask." },
                { x: "“Maybe, if possible, you can think about supporting this idea?”", c: -10, fb: "Too soft. The panel doesn't know what decision you want." },
                { x: "“So… yeah, that's it. Any questions?”", c: -10, fb: "A weak ending wastes your best moment." }
              ] },
            { t: "Panel question 1", script: false,
              say: [{ w: "Ms. Sarah Hughes", x: { civil: "What happens if the BIM model is wrong? Won't you cut the wrong bars?", elec: "What about flying drones near live equipment? Is that safe?", mech: "Will the batteries really survive a Riyadh summer?" } }],
              o: [
                { x: { civil: "“Good question. So you're asking about the risk of model errors? The schedules come only from clash-checked, approved models, and the yard foreman checks the first bar of each batch. On Level B2 we had no wrong cuts. So model errors are a controlled risk.”", elec: "“Good question. So you're asking about safety near live equipment? Every flight follows a permit-to-work, a fixed path and a minimum distance. In our pilot we had no permit breaches. So the risk is controlled by our normal safety system.”", mech: "“Good question. So you're asking about battery life in summer heat? The containers are air-conditioned and rated to 50°C ambient. The same system ran through August in our trial with no shutdowns. So heat is a managed risk, not a barrier.”" }, c: 15, ok: 1, crit: "qa", fb: "Thank and paraphrase, then PREP: Point, Reason, Example, Point again." },
                { x: "“With respect, I already explained that in my pitch.”", c: -12, fb: "Defensive. Panels test you in Q&amp;A; stay calm and answer." },
                { x: "“It is 100% safe, there is zero risk.”", c: -14, inv: 1, fb: "Nothing is zero risk. An absolute claim sounds invented." }
              ] },
            { t: "Panel question 2", script: false,
              say: [{ w: "Eng. Saad Al-Dossary", x: "What is the ROI over the full life of the system?" }, { w: "coach", x: "You have the payback figure, but not a verified lifetime ROI." }],
              o: [
                { x: "“Thank you. So you're asking about the return over the whole life? The payback figure is verified. The lifetime ROI depends on the maintenance model, so I'll send you the calculation from our commercial team by Sunday. Does that answer your question?”", c: 15, ok: 1, crit: "qa", fb: "Honest, with a commitment and a check. You never invent a figure." },
                { x: "“The ROI is about 400%.”", c: -15, inv: 1, fb: "An invented number. If it is wrong, every other figure is in doubt." },
                { x: "“ROI is not really important for engineers.”", c: -12, fb: "Decision-makers buy outcomes. ROI matters to them." }
              ] },
            { t: "The recruiter", script: false,
              say: [{ w: "Giga-project recruiter", x: "Impressive pitch. Can we stay in touch?" }],
              o: [
                { x: "“Thank you, I'd like that. Shall we connect on LinkedIn? Here's my QR code. I'll send you a short message this week.”", c: 12, ok: 1, fb: "Exchange details and promise a 48-hour follow-up." },
                { x: "“Of course. I can also send you our project drawings and prices.”", c: -15, inv: 1, fb: "Never share drawings, prices or unreleased project information." },
                { x: "“Can you give me a job? I am not happy here.”", c: -10, fb: "Unprofessional in front of your client. Build the relationship first." }
              ] }
          ],
          win: { w: "Eng. Saad Al-Dossary", x: "Thank you. Clear numbers, a clear Ask, and calm answers. Your idea goes to the Final Day investment round." },
          lose: { w: "Eng. Saad Al-Dossary", x: "Thank you. The idea may be good, but we need clearer numbers and a clearer Ask before we can fund it." },
          winTitle: "Funded: your pitch goes to the investment round.",
          loseTitle: "Not funded yet.",
          perform: "Prepare your own 90-second pitch for a real improvement at your workplace (10 minutes). A panel of three learners scores you on Hook · Clarity · Numbers · Ask · Delivery · Q&amp;A (1–5 each), and asks two questions you answer with the Q&amp;A loop and PREP."
        }
      ]
    }
  ]
};
