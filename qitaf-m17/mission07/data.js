/* Module 17 · Engineering the Vision · Mission 07 · Leading People in English */
window.MISSION = {
  num: "07",
  week: "Week 4 · Lead",
  headline: "Leading People in <em>English</em>",
  intro: "Saudization means more Saudi engineers lead multinational teams. Leadership happens one conversation at a time. Win eight stations and earn the <b>Team Leader</b> badge.",
  scenario: "Faisal has been promoted to Package Manager with 6 engineers and 4 subcontractors. In his first week the MEP and civil supervisors are arguing about access to Level 4, a junior Saudi engineer keeps submitting late reports, and a worker saw a missing guardrail yesterday but said nothing because “the boss was busy”.",
  objectives: [
    "Give feedback that changes behaviour, using SBI-N",
    "Choose a conflict style and mediate between two teams",
    "Delegate clearly and build a team where people speak up"
  ],
  badge: "Team Leader",
  keep: [
    "Give feedback with SBI-N: facts, impact, then a question",
    "Choose your conflict style deliberately; competing for safety only",
    "Speak assertively with DESC: clear, calm, respectful",
    "Delegate with What · Why · Standard · When · Support",
    "Build psychological safety: thank the messenger, close the loop"
  ],
  portfolio: "Have one real SBI-N conversation at work this week (positive or corrective). Write a 150-word reflection: what you said, how the person responded, and what you would change. Add one delegation brief you gave or will give.",
  certSkills: "SBI-N feedback  ·  Conflict styles  ·  DESC  ·  Mediation  ·  Delegation  ·  Speak-up culture",
  next: { href: "../mission08/", label: "Next: Mission 08 · Sell Your Ideas, Build Your Name" },
  castTitle: "Your team this week",
  cast: [
    ["FO", "Eng. Faisal Al-Otaibi", "New Package Manager: 6 engineers, 4 subcontractors", "var(--civil)"],
    ["NQ", "Eng. Noura Al-Qahtani", "Electrical lead: substation and solar canopies", "var(--elec)"],
    ["AH", "Eng. Abdullah Al-Harbi", "Mechanical lead: district cooling plant", "var(--mech)"],
    ["LW", "Mr. Li Wei", "MEP subcontractor manager (Chinese), relationship-first", "#F2846F"],
    ["RN", "Mr. Rajesh Nair", "Civil site supervisor, 20 years' experience", "#C9B8F0"],
    ["KH", "Eng. Khalid", "Junior Saudi engineer: daily reports arrive late", "#A9EBC8"]
  ],

  stations: [
    /* ---------------- 1 ---------------- */
    {
      title: "Why Leadership Talk Matters",
      blurb: "The evidence: psychological safety, leadership skills and Saudization. Then a quick knowledge check.",
      skill: "Evidence",
      learn: [
        { type: "tiles", title: "Great teams are built by how leaders talk", eyebrow: "Evidence",
          items: [
            { big: "#1", p: "Psychological safety was the most important factor in team effectiveness in Google's Project Aristotle", small: "Google re:Work, Project Aristotle (2015)" },
            { big: "Top 3", p: "Leadership and social influence: among the core skills employers value most", small: "WEF Future of Jobs Report 2025" },
            { big: "30%", p: "minimum Saudi share of engineering professions in firms with 5+ engineers: Saudi engineers increasingly lead mixed teams", small: "HRSD decision, 2025. Check the current figure at hrsd.gov.sa" }
          ],
          note: "Psychological safety means people can speak up, ask questions and admit mistakes without fear. On a construction site, it saves lives." },
        { type: "scenario", title: "Faisal's first week", text: "Three problems arrive at once: a <b>conflict</b> between the MEP and civil supervisors over the Level 4 hoist, a <b>performance issue</b> with a junior engineer's late reports, and a <b>silence problem</b>: a worker saw a missing guardrail and said nothing. Each one needs a different conversation. This mission gives you a tool for each." },
        { type: "table", title: "One problem, one tool", eyebrow: "Mission map",
          cols: ["Problem on WAHAT", "Tool you will learn", "Station"],
          rows: [
            ["Late daily reports", "SBI-N feedback + the five-part delegation brief", "02 · 06"],
            ["Two supervisors fighting over the hoist", "Conflict styles + mediation moves", "03 · 05"],
            ["Experienced supervisor ignores a new process", "The DESC script", "04"],
            ["Worker stays silent about a hazard", "Six speak-up habits", "07"]
          ] }
      ],
      startLabel: "Check what you know",
      games: [
        { type: "mcq", qlabel: "Question", items: [
          { ctx: "Project Aristotle", q: "What was the most important factor in team effectiveness in Google's Project Aristotle?", o: ["Psychological safety", "Team size", "Individual IQ"], why: "Psychological safety came first: people can speak up, ask questions and admit mistakes without fear." },
          { ctx: "Definition", q: "Psychological safety means people can…", o: ["speak up, ask questions and admit mistakes without fear", "never be criticised by the manager", "work without any rules or deadlines"], why: "It is not about being soft. It is about removing fear so that problems reach the leader early." },
          { ctx: "On site", q: "Why does psychological safety matter more on a construction site than in many offices?", o: ["Because a hazard nobody reports can cost a life", "Because site teams are larger", "Because it is a legal document"], why: "The worker who saw the missing guardrail said nothing. On site, silence can be fatal." },
          { ctx: "Future skills", q: "According to WEF 2025, leadership and social influence is…", o: ["among the top 3 core skills employers value", "a skill only managers need", "becoming less important because of AI"], why: "Leadership and social influence is among the core skills employers value most (WEF Future of Jobs 2025)." },
          { ctx: "Saudization", q: "Why do Saudi engineers increasingly need to lead mixed, multinational teams?", o: ["The 30% minimum Saudi share of engineering roles puts more Saudis into leadership", "Foreign engineers no longer work in the Kingdom", "Teams now work only in Arabic"], why: "With a 30% minimum Saudi share of engineering professions (HRSD decision, 2025), Saudi engineers lead more multinational teams, so leadership happens in English. Check the current figure at hrsd.gov.sa before you quote it." },
          { ctx: "The big idea", q: "“Leadership happens one ______ at a time.”", o: ["conversation", "meeting minute", "promotion"], why: "Every tool in this mission is a way to have one better conversation." }
        ] }
      ]
    },

    /* ---------------- 2 ---------------- */
    {
      title: "SBI-N Feedback Lab",
      blurb: "Situation · Behaviour · Impact · Next. Separate facts from judgements and build feedback that changes behaviour.",
      skill: "Feedback",
      learn: [
        { type: "steps", title: "SBI-N: feedback that changes behaviour", eyebrow: "Center for Creative Leadership model + Next",
          items: [
            { k: "S", h: "Situation", p: "When and where.", ex: "“In Tuesday's progress meeting…”" },
            { k: "B", h: "Behaviour", p: "What you saw or heard: a fact, not a judgement.", ex: "“…the daily report arrived at 14:00 instead of 09:00…”" },
            { k: "I", h: "Impact", p: "The effect on the work or the team.", ex: "“…so the client meeting started without updated figures.”" },
            { k: "N", h: "Next", p: "A question, then agreement.", ex: "“What's getting in the way? What could we change so it's ready by 09:00?”" }
          ] },
        { type: "model", title: "Positive SBI-N: praise works the same way", eyebrow: "Model",
          text: "“In yesterday's pour (S), you checked every sleeve against the drawing before releasing the slab (B). It meant we had zero MEP rework on Level 5 for the first time (I). Could you show the method to the Level 6 team on Sunday? (N)”",
          note: "Specific praise tells people exactly what to repeat." },
        { type: "compare", title: "Feedback clinic: from vague or harsh to specific and useful",
          rows: [
            ["“Good job, everyone!”", "“The Level 5 team closed all 32 inspection items in two days. That kept the slab on programme. Thank you.”", "Praise is specific, so people know what to repeat."],
            ["“Your reports are always terrible.”", "“In the last three reports, the manpower figures were missing. The planner had to call site each time. What would help you include them?”", "Facts, no “always”, ends with a question."],
            ["“You need to be more proactive.”", "“When the crane was down on Monday, I heard about it from the client first. Next time, please call me within 15 minutes.”", "A concrete behaviour replaces an abstract word."],
            ["“Great work, but… [criticism] …but you're a valued member.”", "Separate the two: give praise when it's earned, and corrective feedback in its own private conversation.", "The “sandwich” hides the message and devalues praise."]
          ] }
      ],
      startLabel: "Enter the lab",
      games: [
        { type: "sort", label: "Fact or judgement", title: "Is it a behaviour (fact) or a judgement?",
          hint: "The B in SBI must be something a camera could record. Tap a card, then tap the right box.",
          bins: [
            { id: "f", label: "Behaviour (fact)", sub: "Observable, specific", col: "#A9EBC8" },
            { id: "j", label: "Judgement", sub: "Label, opinion, “always”", col: "#F2846F" }
          ],
          cards: [
            { t: "The report arrived at 14:00 instead of 09:00.", b: "f" },
            { t: "You are careless.", b: "j" },
            { t: "Manpower figures were missing in the last three reports.", b: "f" },
            { t: "You have a bad attitude.", b: "j" },
            { t: "You didn't call me when the crane was down on Monday.", b: "f" },
            { t: "You need to be more proactive.", b: "j" },
            { t: "You checked every sleeve against the drawing before the pour.", b: "f" },
            { t: "Your reports are always terrible.", b: "j" },
            { t: "The permit was signed after the work had started.", b: "f" },
            { t: "You're not a team player.", b: "j" }
          ] },
        { type: "order", label: "Build SBI-N", title: "Build the feedback", slots: ["SITUATION", "BEHAVIOUR", "IMPACT", "NEXT"],
          hint: "Tap a piece, then tap its place in the SBI-N sequence.",
          rounds: [
            { disc: "civil", title: "Faisal to Khalid: late daily reports",
              parts: ["“In Tuesday's progress meeting…”", "“…the daily report arrived at 14:00 instead of 09:00…”", "“…so the client meeting started without updated figures.”", "“What's getting in the way? What could we change so it's ready by 09:00?”"],
              trap: "“You are always late and you don't care about this project.”", trapWhy: "A judgement with “always”. It attacks the person, not the behaviour." },
            { disc: "elec", title: "Noura to a junior engineer: missing cable test sheets",
              parts: ["“During yesterday's energisation readiness review…”", "“…the insulation resistance test sheets for feeders 3 and 4 were not in the file…”", "“…so the client's engineer could not sign the checklist, and energisation moved by a day.”", "“What made the sheets hard to complete? How can we make sure they're filed before the next review?”"],
              trap: "“You need to be more professional.”", trapWhy: "An abstract word. Replace it with a concrete behaviour." },
            { disc: "mech", title: "Abdullah to a technician: positive SBI-N",
              parts: ["“In Sunday's chiller commissioning…”", "“…you logged every flow and temperature reading against the test sheet before signing off…”", "“…which meant the client accepted Chiller 2 on the first visit.”", "“Could you show the method to the Chiller 3 team next week?”"],
              trap: "“Good job!”", trapWhy: "Vague praise. People don't know what to repeat." }
          ] }
      ]
    },

    /* ---------------- 3 ---------------- */
    {
      title: "Five Conflict Styles",
      blurb: "Competing, collaborating, avoiding, accommodating, compromising. Choose the style; don't default to one.",
      skill: "Conflict",
      learn: [
        { type: "cards", title: "Five conflict styles: choose, don't default", eyebrow: "Thomas–Kilmann model",
          items: [
            { k: "HIGH ASSERTIVE · LOW COOPERATIVE", h: "Competing", p: "Safety stop, urgent decision. “Stop the lift now.”" },
            { k: "HIGH ASSERTIVE · HIGH COOPERATIVE", h: "Collaborating", p: "Complex issue, important relationship. “Let's find a solution that works for both teams.”" },
            { k: "LOW ASSERTIVE · LOW COOPERATIVE", h: "Avoiding", p: "Trivial issue, or emotions too high. “Let's discuss this tomorrow morning.”" },
            { k: "LOW ASSERTIVE · HIGH COOPERATIVE", h: "Accommodating", p: "The issue matters more to them; build goodwill. “Fine, your team can use the hoist first today.”" },
            { k: "MIDDLE OF BOTH", h: "Compromising", p: "Split the difference. Quick, but may leave both sides unhappy." }
          ],
          note: "Assertiveness = how much you push for your own concerns. Cooperativeness = how much you work for their concerns." },
        { type: "scale", title: "Where each style sits on cooperativeness", eyebrow: "Their concerns →",
          left: "Low cooperativeness", right: "High cooperativeness",
          items: [
            { label: "Competing", pos: 8, note: "my way" },
            { label: "Avoiding", pos: 20, note: "no way, for now" },
            { label: "Compromising", pos: 50, note: "half way" },
            { label: "Collaborating", pos: 85, note: "our way" },
            { label: "Accommodating", pos: 95, note: "your way" }
          ] },
        { type: "checklist", title: "On site", eyebrow: "What experienced leaders notice",
          items: [
            { t: "Engineers often default to competing or avoiding", bad: true },
            "Collaborating takes time but solves root causes",
            { t: "Compromising is quick but may leave both unhappy", bad: true },
            "For safety, competing is always correct"
          ] }
      ],
      startLabel: "Match the styles",
      games: [
        { type: "match", label: "Style match", title: "Match each conflict style to its best use",
          hint: "Tap a style on the left, then the situation where it is the right choice.",
          pairs: [
            { t: "Competing", d: "A worker walks under a suspended load. “Stop it now.”" },
            { t: "Collaborating", d: "Civil and MEP keep clashing over the Level 4 sequence. The relationship matters for the next 18 months." },
            { t: "Avoiding", d: "Two foremen are shouting about who parked in the wrong bay. Emotions are too high right now." },
            { t: "Accommodating", d: "Mr. Li needs the hoist for one urgent delivery today; your rebar can wait an hour." },
            { t: "Compromising", d: "Both teams want the laydown area all week; you have five minutes to decide." }
          ] },
        { type: "mcq", qlabel: "Situation", items: [
          { ctx: "Mission 07 quiz", q: "A worker walks under a suspended load. Which conflict style?", o: ["Competing: stop it now", "Avoiding", "Compromising"], why: "For safety, competing is always correct. There is nothing to negotiate." },
          { ctx: "Choose the style", q: "The hoist conflict has continued for three days and both supervisors will work together until handover. Best style?", o: ["Collaborating", "Avoiding", "Competing"], why: "A complex, repeating issue with an important relationship needs collaborating: it solves the root cause." },
          { ctx: "Choose the style", q: "What is the risk of compromising?", o: ["It is quick, but both sides may leave unhappy", "It always takes too long", "It is never acceptable on site"], why: "Splitting the difference is fast, but neither side gets what it really needs." },
          { ctx: "Self-awareness", q: "Engineers on site often default to which two styles?", o: ["Competing or avoiding", "Collaborating or accommodating", "Compromising or collaborating"], why: "Choose deliberately. Defaulting to competing or avoiding leaves root causes unsolved." },
          { ctx: "Language", q: "Which sentence signals an avoiding style used well?", o: ["“Let's discuss this tomorrow morning.”", "“Stop the lift now.”", "“Fine, your team can go first today.”"], why: "Avoiding is right when emotions are too high: postpone with a clear time." }
        ] }
      ]
    },

    /* ---------------- 4 ---------------- */
    {
      title: "The DESC Script",
      blurb: "Describe · Express · Specify · Consequences. Assertive is not aggressive.",
      skill: "Assertiveness",
      learn: [
        { type: "steps", title: "The DESC script for assertive conversations", eyebrow: "Clear, calm, respectful",
          items: [
            { k: "D", h: "Describe", p: "The facts, neutrally.", ex: "“Your crew has used the Level 4 hoist from 07:00 to 11:00 for three days.”" },
            { k: "E", h: "Express", p: "The effect or your concern, as “I” or “we”.", ex: "“We're concerned the civil team can't lift rebar, and the slab is falling behind.”" },
            { k: "S", h: "Specify", p: "What you want, precisely.", ex: "“Could we split the hoist: MEP 07:00–09:00, civil 09:00–11:00?”" },
            { k: "C", h: "Consequences", p: "The positive result and, if needed, the next step.", ex: "“That keeps both trades on programme. If it doesn't work, we'll review it on Thursday.”" }
          ],
          note: "Assertive is not aggressive. It is clear, calm and respectful." },
        { type: "table", title: "Passive, aggressive or assertive?", eyebrow: "Same issue, three voices",
          cols: ["Style", "What it sounds like", "Result"],
          rows: [
            ["Passive", "“Erm… maybe, if it's OK, you could possibly use the hoist a bit less?”", "Nothing changes. The slab keeps slipping."],
            ["Aggressive", "“Your people are selfish. Get off the hoist or I'll report you.”", "Defensiveness and a damaged relationship."],
            ["Assertive (DESC)", "“Your crew has used the hoist 07:00–11:00 for three days. We're concerned the slab is falling behind. Could we split it? That keeps both trades on programme.”", "A clear request the other side can say yes to."]
          ] }
      ],
      startLabel: "Build DESC scripts",
      games: [
        { type: "order", label: "Build DESC", title: "Put the DESC script in order", slots: ["DESCRIBE", "EXPRESS", "SPECIFY", "CONSEQUENCES"],
          rounds: [
            { disc: "civil", title: "Faisal to Mr. Li: the Level 4 hoist",
              parts: ["“Your crew has used the Level 4 hoist from 07:00 to 11:00 for three days.”", "“We're concerned the civil team can't lift rebar, and the slab is falling behind.”", "“Could we split the hoist: MEP 07:00–09:00, civil 09:00–11:00?”", "“That keeps both trades on programme. If it doesn't work, we'll review it on Thursday.”"],
              trap: "“Your people are selfish and you never think about anyone else.”", trapWhy: "Aggressive and a judgement. Describe facts neutrally." },
            { disc: "elec", title: "Noura to an experienced supervisor: the new permit-to-work",
              parts: ["“This week, two cable pulls at the substation started before the permit was signed.”", "“I'm concerned that someone could work on a circuit that isn't isolated.”", "“From tomorrow, I need every job to start only after the permit is signed and the lock is applied.”", "“That protects your team and keeps us clear of any stop-work order. Let's review how it's working on Sunday.”"],
              trap: "“Erm, maybe you could try the permit sometimes, if you have time?”", trapWhy: "Passive. For a safety rule, specify exactly what you need." },
            { disc: "mech", title: "Abdullah to the controls subcontractor: late point-to-point checks",
              parts: ["“The BMS point-to-point checks for the cooling plant have slipped three times this month.”", "“We're worried that chiller commissioning will miss the client's window.”", "“Could your team give us two technicians on Saturday to finish Plant Room 2?”", "“That keeps commissioning on 14 May. If Saturday isn't possible, let's agree another date today.”"],
              trap: "“If you're late again I'll make sure you never work on WAHAT again.”", trapWhy: "A threat, not a consequence. Keep the consequence positive and practical." }
          ] },
        { type: "mcq", qlabel: "Question", items: [
          { ctx: "Mission 07 quiz", q: "In DESC, what does “S” ask you to do?", o: ["Specify exactly what you want", "Stay silent", "Summarise the history"], why: "S = Specify: a precise request the other person can say yes to." },
          { ctx: "Express", q: "Which sentence is a good E (Express)?", o: ["“We're concerned the slab is falling behind.”", "“You are ruining my programme.”", "“Everyone knows your team is the problem.”"], why: "Express the effect or your concern with “I” or “we”, not by blaming." },
          { ctx: "Describe", q: "Which sentence is a neutral D (Describe)?", o: ["“Your crew has used the hoist from 07:00 to 11:00 for three days.”", "“Your crew is greedy with the hoist.”", "“You always take everything.”"], why: "Describe = facts a camera could record, with times and numbers." },
          { ctx: "Definitions", q: "Assertive communication is…", o: ["clear, calm and respectful", "loud and forceful", "polite but vague"], why: "Assertive is not aggressive. It is clear, calm and respectful." }
        ] }
      ]
    },

    /* ---------------- 5 ---------------- */
    {
      title: "Mediating the Hoist Conflict",
      blurb: "Mr. Li vs. Rajesh at 07:30. Learn the five mediation moves from Faisal's model dialogue.",
      skill: "Mediation",
      learn: [
        { type: "dialogue", title: "Mediating the hoist conflict: Mr. Li vs. Rajesh",
          setting: "Faisal's site office, 07:30. Mr. Li (MEP) and Rajesh Nair (civil site supervisor). Tension is high.",
          lines: [
            { w: "Rajesh Nair", x: "Every morning his people take the hoist. My rebar is waiting on the ground!" },
            { w: "Mr. Li Wei", x: "We have a ductwork deadline. We cannot carry ducts by stairs.", col: "#F2846F" },
            { w: "Eng. Faisal Al-Otaibi", x: "Thank you both. I can see you both want the same thing: Level 4 finished on time. Let me check I understand each position. Rajesh, you need the hoist early because the rebar must be fixed before the afternoon heat?", col: "var(--civil)" },
            { w: "Rajesh Nair", x: "Exactly. After 11 it is too hot for heavy lifting." },
            { w: "Eng. Faisal Al-Otaibi", x: "Mr. Li, your ducts are bulky but light, and your team works inside in the afternoon?", col: "var(--civil)" },
            { w: "Mr. Li Wei", x: "Yes. Afternoon is possible, if it's guaranteed.", col: "#F2846F" },
            { w: "Eng. Faisal Al-Otaibi", x: "Then here's a proposal: civil 06:30 to 10:30, MEP 10:30 to 15:00, starting tomorrow. I'll put it on the hoist board and review it with you both on Thursday. Agreed?", col: "var(--civil)" }
          ],
          notice: ["Thanks both and stays neutral", "Names the shared goal", "Paraphrases each position", "Finds the interest behind it (heat; a guarantee)", "Proposes, records and sets a review date"] },
        { type: "steps", title: "The five mediation moves", eyebrow: "Use them in this order",
          items: [
            { k: "1", h: "Thank + neutral", p: "Thank both people. Take no side.", ex: "“Thank you both.”" },
            { k: "2", h: "Shared goal", p: "Name what both of them want.", ex: "“You both want Level 4 finished on time.”" },
            { k: "3", h: "Paraphrase", p: "Check you understand each position.", ex: "“Rajesh, you need the hoist early because…?”" },
            { k: "4", h: "Interests", p: "Find the reason behind each position.", ex: "Heat after 11:00; a guaranteed afternoon slot." },
            { k: "5", h: "Propose + record", p: "Propose, write it down, set a review date.", ex: "“I'll put it on the hoist board and review it on Thursday.”" }
          ] },
        { type: "table", title: "Position vs. interest", eyebrow: "The key to mediation",
          cols: ["Person", "Position (what they say)", "Interest (why)"],
          rows: [
            ["Rajesh Nair", "“I need the hoist every morning.”", "Rebar must be fixed before the afternoon heat; after 11:00 it is too hot for heavy lifting."],
            ["Mr. Li Wei", "“We need the hoist; we can't use the stairs.”", "A ductwork deadline; ducts are bulky but light; afternoon works if it is guaranteed."]
          ],
          note: "Positions clash. Interests often fit together: early for heavy rebar, afternoon for light ducts.", noteTone: "good" }
      ],
      startLabel: "Run the mediation",
      games: [
        { type: "order", label: "Mediation order", title: "Put Faisal's mediation moves in order", slots: ["THANK", "SHARED GOAL", "PARAPHRASE", "INTERESTS", "PROPOSE + RECORD"],
          rounds: [
            { title: "The hoist mediation",
              parts: ["“Thank you both for coming at 07:30.”", "“I can see you both want the same thing: Level 4 finished on time.”", "“Rajesh, you need the hoist early. Mr. Li, you can't carry ducts by the stairs. Is that right?”", "“Rajesh, is the early time about the heat? Mr. Li, would the afternoon work if it's guaranteed?”", "“Civil 06:30 to 10:30, MEP 10:30 to 15:00, from tomorrow. I'll put it on the hoist board and we'll review on Thursday.”"],
              trap: "“Rajesh is right. Mr. Li, your team will just have to wait.”", trapWhy: "A mediator stays neutral. Taking a side ends the mediation." }
          ] },
        { type: "mcq", qlabel: "Question", items: [
          { ctx: "Mediation", q: "Why does Faisal paraphrase each position?", o: ["To check he understands and to show both people they were heard", "To repeat the argument so it lasts longer", "To decide who is lying"], why: "Paraphrasing checks understanding and calms people: they feel heard." },
          { ctx: "Interests", q: "What was Rajesh's real interest behind “I need the hoist every morning”?", o: ["Fixing rebar before the afternoon heat", "Beating Mr. Li", "Finishing early to go home"], why: "After 11:00 it is too hot for heavy lifting. That interest made the solution possible." },
          { ctx: "Interests", q: "What did Mr. Li need in order to accept the afternoon?", o: ["A guarantee that the afternoon slot is his", "Extra payment", "A new hoist"], why: "“Afternoon is possible, if it's guaranteed.” Recording it on the hoist board gives that guarantee." },
          { ctx: "Closing", q: "Which ending is strongest for a mediation?", o: ["Propose, record it, and set a review date", "“OK, try to get along.”", "“Let's see what happens.”"], why: "A specific proposal, written down, with a review date turns a talk into an agreement." },
          { ctx: "Language", q: "Which phrase names the shared goal?", o: ["“You both want the same thing: Level 4 finished on time.”", "“One of you has to lose.”", "“This isn't my problem.”"], why: "Naming the shared goal moves people from “me vs. you” to “us vs. the problem”." }
        ] }
      ]
    },

    /* ---------------- 6 ---------------- */
    {
      title: "Delegate with Clarity",
      blurb: "The five-part delegation brief and the phrase bank for leading, delegating and recognising.",
      skill: "Delegation",
      learn: [
        { type: "steps", title: "The five-part delegation brief", eyebrow: "Most “performance problems” start as unclear instructions",
          items: [
            { k: "1", h: "What", p: "The task and the end result.", ex: "“A Level 6 inspection plan.”" },
            { k: "2", h: "Why", p: "Purpose and context.", ex: "“The client wants zero open items before handover.”" },
            { k: "3", h: "Standard", p: "What good looks like.", ex: "“Every ITP item, owner, date, in our template.”" },
            { k: "4", h: "When", p: "Deadline and milestones.", ex: "“Draft Tuesday, final Thursday.”" },
            { k: "5", h: "Support", p: "Authority, resources, check-ins.", ex: "“You can call the QA team directly. Check-in Wednesday.”" }
          ] },
        { type: "model", title: "Faisal to the junior engineer with late reports", eyebrow: "Model delegation brief",
          text: "“Khalid, from Sunday I'd like you to own the daily report. It goes to the client at 09:00, so they can plan the day. Use the five-line format, with manpower and equipment included. Send me a draft at 08:30 for the first week, and tell me early if site data is late. You can call the foremen directly.”",
          note: "Find What, Why, Standard, When and Support in this brief." },
        { type: "phrases", title: "Phrase bank: leading, delegating and recognising",
          groups: [
            { h: "Delegating with clarity", items: ["“I'd like you to take ownership of the Level 6 inspection plan.”", "“The standard I'm looking for is…”", "“Let's check in on Wednesday at 10:00 to see how it's going.”", "“Come to me if you hit a problem you can't solve.”"] },
            { h: "Leading with authority", items: ["“Here's the decision, and here's why.”", "“I hear your concern. We'll still go ahead, and I'll take responsibility.”", "“I need everyone's full attention for two minutes.”", "“This is non-negotiable for safety reasons.”"] },
            { h: "Recognising people", items: ["“I want the whole team to know what Ahmed did this week…”", "“That solution saved us two days. Well done.”", "“I've mentioned your work to the Project Director.”", "“Thank you for raising that. It was the right call.”"] }
          ],
          note: "Leading older or more senior colleagues? Respect their experience openly: “Rajesh, you've done this longer than I have. What would you suggest?” Then decide." }
      ],
      startLabel: "Write delegation briefs",
      games: [
        { type: "order", label: "Build the brief", title: "Build the delegation brief", slots: ["WHAT", "WHY", "STANDARD", "WHEN", "SUPPORT"],
          rounds: [
            { disc: "civil", title: "Faisal to Khalid: the daily report",
              parts: ["“Khalid, from Sunday I'd like you to own the daily report.”", "“It goes to the client at 09:00, so they can plan the day.”", "“Use the five-line format, with manpower and equipment included.”", "“Send me a draft at 08:30 for the first week.”", "“Tell me early if site data is late. You can call the foremen directly.”"],
              trap: "“Just do the reports better from now on.”", trapWhy: "No task, no standard, no deadline. This is how performance problems start." },
            { disc: "elec", title: "Noura to a junior engineer: the energisation checklist",
              parts: ["“I'd like you to take ownership of the substation energisation checklist.”", "“The client won't allow energisation until every item is signed.”", "“Every test result attached, signed by the tester, in the client's template.”", "“A first draft by Tuesday, the final pack by Thursday noon.”", "“You can contact the testing contractor directly, and we'll check in on Wednesday at 10:00.”"],
              trap: "“You're smart, you'll figure it out.”", trapWhy: "Flattering, but there is no standard, deadline or support." },
            { disc: "mech", title: "Abdullah to a site engineer: the chiller commissioning plan",
              parts: ["“I'd like you to prepare the commissioning plan for Chiller 3.”", "“The district needs Chiller 3 running before the summer peak.”", "“Each test step, acceptance value and responsible person, in our template.”", "“Draft on Monday, final on Wednesday.”", "“You can call the chiller vendor directly. Come to me if you hit a problem you can't solve.”"],
              trap: "“Do it the way you think is best, whenever you can.”", trapWhy: "No standard and no deadline: the result will surprise both of you." }
          ] },
        { type: "memory", label: "Phrase memory", title: "Memory match: phrase ↔ purpose",
          pairs: [
            { t: "“The standard I'm looking for is…”", d: "Set what good looks like" },
            { t: "“Let's check in on Wednesday at 10:00.”", d: "Agree a check-in" },
            { t: "“Here's the decision, and here's why.”", d: "Decide with authority" },
            { t: "“This is non-negotiable for safety reasons.”", d: "Hold a safety line" },
            { t: "“That solution saved us two days. Well done.”", d: "Recognise specifically" },
            { t: "“You've done this longer than I have. What would you suggest?”", d: "Respect senior experience" },
            { t: "“I need everyone's full attention for two minutes.”", d: "Take control of a group" },
            { t: "“Come to me if you hit a problem you can't solve.”", d: "Offer support" }
          ] }
      ]
    },

    /* ---------------- 7 ---------------- */
    {
      title: "Building a Speak-Up Culture",
      blurb: "Six leader habits that make it safe to speak. The worker who saw the missing guardrail must tell you, every time.",
      skill: "Safety culture",
      learn: [
        { type: "cards", title: "Making it safe to speak: six leader habits", eyebrow: "Psychological safety in practice",
          items: [
            { k: "HABIT 1", h: "Ask, don't tell", p: "“What am I missing?” “Who sees this differently?”", say: "What am I missing? Who sees this differently?" },
            { k: "HABIT 2", h: "Thank the messenger", p: "“Thank you for telling me. That's exactly what we need.”", say: "Thank you for telling me. That's exactly what we need." },
            { k: "HABIT 3", h: "Admit your own mistakes", p: "“I got that sequence wrong yesterday. Here's what I've changed.”", say: "I got that sequence wrong yesterday. Here's what I've changed." },
            { k: "HABIT 4", h: "Lower language barriers", p: "Simple English, a translator buddy, pictures in toolbox talks." },
            { k: "HABIT 5", h: "Protect stop-work authority", p: "“Anyone can stop unsafe work, including stopping me.”", say: "Anyone can stop unsafe work, including stopping me." },
            { k: "HABIT 6", h: "Close the loop", p: "Tell people what happened because they spoke up." }
          ] },
        { type: "steps", title: "When a worker reports a near-miss", eyebrow: "Thank · Ask · Act · Close the loop",
          items: [
            { k: "1", h: "Thank", p: "Your first words.", ex: "“Thank you for telling me.”" },
            { k: "2", h: "Ask", p: "Simple, open questions.", ex: "“Where exactly? When did you see it?”" },
            { k: "3", h: "Act", p: "Make it safe now.", ex: "“We'll close that area until the guardrail is fixed.”" },
            { k: "4", h: "Close the loop", p: "Tell them and the team what changed.", ex: "“Because you spoke up, the Level 4 edge is protected.”" }
          ] },
        { type: "callout", tone: "bad", title: "Never say:", text: "“Why didn't you prevent it?” or “Tell your foreman, not me.” Blame and redirection teach people to stay silent next time." }
      ],
      startLabel: "Respond to your team",
      games: [
        { type: "twostep", label: "Respond", qlabel: "Situation", step1: "Which leader habit does this moment need most?", step2: "Choose the best response",
          types: ["Thank the messenger", "Ask, don't tell", "Admit your own mistake", "Protect stop-work authority"],
          items: [
            { who: "Worker (little English)", q: "“Boss… yesterday… Level 4… no guardrail. I see. Sorry.”", type: 0,
              o: ["“Thank you for telling me. That's exactly what we need. Show me where.”", "“Why didn't you tell me yesterday?”", "“Tell your foreman, not me.”"], why: "Thank first, in simple English. Then act. Blame teaches silence." },
            { who: "Rajesh Nair", q: "“I stopped your pour this morning. The formwork props looked wrong to me.”", type: 3,
              o: ["“You were right to stop it. Anyone can stop unsafe work, including stopping me.”", "“Next time ask me before you stop anything.”", "“We lost two hours because of you.”"], why: "Protect stop-work authority, even when it costs you time." },
            { who: "Your team, Monday toolbox talk", q: "Silence after you present the new lifting sequence. Nobody has questions.", type: 1,
              o: ["“What am I missing? Who sees this differently?”", "“Good, so everyone understands.”", "“Any questions? No? OK, let's go.”"], why: "Silence is not agreement. Ask open questions that invite disagreement." },
            { who: "Eng. Khalid", q: "“The crew followed the sequence you sent yesterday, and it clashed with the MEP sleeves.”", type: 2,
              o: ["“I got that sequence wrong yesterday. Here's what I've changed.”", "“The crew should have noticed.”", "“Let's not talk about yesterday.”"], why: "When leaders admit mistakes, people feel safe admitting theirs." },
            { who: "Junior technician", q: "“I think the chiller isolation tag was missing, but maybe I'm wrong…”", type: 0,
              o: ["“Thank you for raising that. It was the right call. Let's check it together now.”", "“If you're not sure, don't waste my time.”", "“The supervisor checks tags, not you.”"], why: "Thank the messenger, even when they are unsure. Then verify together." }
          ] },
        { type: "mcq", qlabel: "Question", items: [
          { ctx: "Mission 07 quiz", q: "A worker reports a near-miss. Your first words should be…", o: ["“Thank you for telling me.”", "“Why didn't you prevent it?”", "“Tell your foreman, not me.”"], why: "Thank the messenger first. Your reaction decides whether the next report ever comes." },
          { ctx: "Close the loop", q: "What does “close the loop” mean?", o: ["Tell people what happened because they spoke up", "Lock the area with a chain", "Finish the meeting on time"], why: "When people see action, they speak up again." },
          { ctx: "Language barriers", q: "Which is a way to lower language barriers on a 20-nationality site?", o: ["Simple English, a translator buddy and pictures in toolbox talks", "Speaking faster so the talk is shorter", "Only allowing questions in writing"], why: "If people can't say it, they can't report it." },
          { ctx: "The scenario", q: "The worker said nothing about the guardrail because “the boss was busy”. What is the leader's lesson?", o: ["Make it clear that safety reports are always welcome, even when you are busy", "Workers should wait for a better time", "Reports should only go by email"], why: "A speak-up culture is built by the leader's habits, not by the worker's courage." }
        ] }
      ]
    },

    /* ---------------- 8 ---------------- */
    {
      title: "Boss Level: Faisal's First Week",
      blurb: "Three leadership conversations in one morning: a nervous near-miss report, the late reports, and the hoist conflict.",
      skill: "Performance",
      boss: true,
      learn: [
        { type: "scenario", title: "Three leadership conversations", text: "Sunday, 07:00. You are the new Package Manager. In the next four minutes: a nervous worker reports a near-miss, Khalid's report is late again, the experienced supervisor ignores the new permit-to-work process, and Mr. Li and Rajesh arrive arguing about the hoist. Use SBI-N, DESC or mediation as appropriate." },
        { type: "table", title: "Card B: what the team members are hiding", eyebrow: "Secret motives",
          cols: ["Team member", "Secret motive", "Tool that uncovers it"],
          rows: [
            ["Junior engineer (late reports)", "Gets site data late from the foremen and feels ashamed to say so", "SBI-N + a real question"],
            ["Experienced supervisor", "Thinks the new process is slow paperwork; has 20 years of experience", "DESC + respect for experience"],
            ["Worker reporting a near-miss", "Afraid the foreman will blame him; speaks little English", "Thank, ask, act, close the loop"]
          ] },
        { type: "checklist", title: "Success criteria", eyebrow: "Card A",
          items: ["Behaviour described as fact", "The real cause discovered", "Respectful tone", "Clear agreement or next step", "No invented facts or blame", "Under 4 minutes"] }
      ],
      startLabel: "Start the 4-minute clock",
      games: [
        { type: "boss", title: "Site office · Sunday 07:00", clock: 240,
          meters: ["Your credibility as a leader", "Team trust"],
          clockNote: "Success criterion: under 4 minutes. Finishing early earns extra speed points.",
          intro: "Three conversations, one morning. Choose the tool for each.",
          criteria: [
            { id: "fact", label: "Behaviour described as fact", need: 2 },
            { id: "cause", label: "The real cause discovered", need: 2 },
            { id: "respect", label: "Respectful tone throughout", need: 3 },
            { id: "agree", label: "Clear agreement or next step", need: 2 },
            { id: "noinv", label: "No blame, no invented facts" },
            { id: "time", label: "Under 4 minutes" }
          ],
          stages: [
            { t: "Near-miss report", say: [{ w: "Worker", x: "Boss… sorry… yesterday Level 4 edge… no guardrail. I see, I not say. You busy." }, { w: "coach", x: "He is afraid of blame and speaks little English." }],
              o: [{ x: "“Thank you for telling me. That's exactly what we need. Show me where.”", c: 15, ok: 1, crit: "respect", fb: "Thank the messenger first, in simple English." },
                  { x: "“Why didn't you tell me yesterday?”", c: -12, inv: 1, fb: "Blame teaches silence. Next time he will say nothing." },
                  { x: "“Tell your foreman, not me.”", c: -10, fb: "Redirecting a safety report tells people it isn't welcome." }] },
            { t: "Act and close the loop", say: [{ w: "coach", x: "You have seen the open edge. What now?" }],
              o: [{ x: "“We'll close this area until the guardrail is fixed. At the toolbox talk I'll tell the team it's protected because you spoke up.”", c: 15, ok: 1, crit: "agree", fb: "Act now, then close the loop publicly." },
                  { x: "“OK, I'll look into it sometime.”", c: -10, fb: "No action and no loop closed. People stop reporting." },
                  { x: "“I'll find out which foreman did this and punish him.”", c: -8, fb: "Fix the hazard first. Blame makes the next report less likely." }] },
            { t: "Khalid's late report: open", script: true, say: [{ w: "coach", x: "Khalid's daily report arrived at 14:00 again. Use SBI-N." }],
              o: [{ x: "“Khalid, in Tuesday's progress meeting the daily report arrived at 14:00 instead of 09:00, so the client meeting started without updated figures.”", c: 15, ok: 1, crit: "fact", fb: "Situation, Behaviour and Impact: all facts." },
                  { x: "“Khalid, you're careless and you don't take this job seriously.”", c: -15, inv: 1, fb: "Judgements, not behaviour. He will defend himself, not change." },
                  { x: "“Great work as always, but… the reports… but you're a valued member.”", c: -8, fb: "The sandwich hides the message." }] },
            { t: "Khalid: find the cause", say: [{ w: "Eng. Khalid", x: "Sorry… I'll try harder." }],
              o: [{ x: "“What's getting in the way? What could we change so it's ready by 09:00?”", c: 15, ok: 1, crit: "cause", fb: "The N question. Now he admits the foremen send site data late." },
                  { x: "“Good. Don't let it happen again.”", c: -8, fb: "You never find the real cause, so it will happen again." },
                  { x: "“Trying is not enough. I want results.”", c: -10, fb: "Pressure without a question hides the real cause." }] },
            { t: "Khalid: delegate clearly", say: [{ w: "Eng. Khalid", x: "The foremen send me manpower numbers at 10 or 11. I was ashamed to say." }],
              o: [{ x: "“Thank you for telling me. From Sunday, send me a draft at 08:30 in the five-line format, and tell me early if data is late. You can call the foremen directly.”", c: 15, ok: 1, crit: ["cause", "agree"], fb: "Standard, When and Support: the delegation brief fixes the real cause." },
                  { x: "“That's your problem, not the foremen's.”", c: -10, fb: "He gave you the real cause. Use it." },
                  { x: "“I'll write the reports myself from now on.”", c: -6, fb: "Taking the task back removes ownership and development." }] },
            { t: "The supervisor and the permit", say: [{ w: "Supervisor (20 years)", x: "This new permit-to-work is just paperwork. I've done this job for twenty years without it." }],
              o: [{ x: "“You've done this longer than I have. This week two jobs started before the permit was signed. I'm concerned someone could work on a live circuit. From tomorrow, every job starts only after the permit is signed.”", c: 15, ok: 1, crit: ["fact", "respect"], fb: "DESC with respect for experience. Describe, Express, Specify." },
                  { x: "“If you ignore it again, I'll have you removed from site.”", c: -12, fb: "Aggressive. DESC consequences are positive and practical." },
                  { x: "“Erm, maybe try it sometimes, if you have time?”", c: -10, fb: "Passive. Safety is non-negotiable." }] },
            { t: "The hoist conflict", say: [{ w: "Rajesh Nair", x: "Every morning his people take the hoist. My rebar is waiting on the ground!" }, { w: "Mr. Li Wei", x: "We have a ductwork deadline. We cannot carry ducts by stairs." }],
              o: [{ x: "“Thank you both. You both want Level 4 finished on time. Rajesh, you need the hoist early because of the heat? Mr. Li, would the afternoon work if it's guaranteed?”", c: 15, ok: 1, crit: ["respect", "cause"], fb: "Neutral, shared goal, paraphrase, interests." },
                  { x: "“Rajesh is right. Mr. Li, your team waits.”", c: -12, fb: "A mediator stays neutral. Taking a side ends trust." },
                  { x: "“Sort it out between yourselves.”", c: -10, fb: "Avoiding a repeating conflict lets the slab slip." }] },
            { t: "Close the mediation", say: [{ w: "Mr. Li Wei", x: "Afternoon is possible, if it's guaranteed." }],
              o: [{ x: "“Then civil 06:30 to 10:30, MEP 10:30 to 15:00, from tomorrow. I'll put it on the hoist board and review it with you both on Thursday. Agreed?”", c: 15, ok: 1, crit: "agree", fb: "Propose, record, review date." },
                  { x: "“Good. Try to share it fairly.”", c: -8, fb: "Vague. Without a written schedule the argument returns tomorrow." },
                  { x: "“I guarantee this will solve every hoist problem forever.”", c: -10, inv: 1, fb: "Over-promise. Set a review date instead." }] }
          ],
          win: { w: "Mr. Kim Ji-ho", x: "I heard about your first week. The team is talking about the way you handled it. Well done, Team Leader." },
          lose: { w: "Mr. Kim Ji-ho", x: "Some of the team are unhappy after this week. Let's talk about how you handle these conversations next time." },
          winTitle: "Your team trusts you.", loseTitle: "Team trust is not there yet.",
          perform: "In groups of three (A = leader, B = team member with a secret motive, C = observer), role-play all three conversations, 6 minutes each. C gives A SBI feedback afterwards." }
      ]
    }
  ]
};
