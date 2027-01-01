/* Module 17 · Engineering the Vision · Final Day: The Vision Simulation */
window.MISSION = {
  num: "09",
  code: "Final Day",
  week: "Final Day · The Vision Simulation",
  badge: "Vision Communicator",
  badgeTop: "FINAL",
  badgeMark: "VC",
  certTitle: "Vision Communicator Certificate",
  badgeNote: "The capstone of Module 17: every mission skill under realistic pressure.",
  certSkills: "Briefing · Crisis · Negotiation · Leadership · AI verification · Pitching",
  headline: "Day 600 on WAHAT: <em>The Vision Simulation</em>",
  intro: "One project day, four live stations, every skill from the eight missions. Stay in role, speak English only, and confirm every decision in writing before the next station.",
  scenario: "It is Day 600 on Project WAHAT. At 08:45 investors arrive for the hybrid power upgrade. At 10:30 a water main bursts. At 12:30 the façade subcontractor needs a 3-week recovery deal. At 14:15 a team conflict explodes and an AI-drafted client email is waiting for your signature. At 16:00: awards.",
  objectives: [
    "Brief investors with the Vision Bridge and pitch with Hook, Problem, Solution, Proof, Ask",
    "Chair a hybrid crisis meeting and write a five-sentence holding statement",
    "Negotiate a recovery plan across cultures with interests, options and conditional trades",
    "Mediate a conflict with SBI-N and VERIFY an AI-drafted email before it leaves your hands",
    "Show all six rubric criteria under pressure: Structure, Accuracy, Audience fit, Language range, Interaction, Presence"
  ],
  castTitle: "Who you meet on Day 600",
  cast: [
    ["SD","Eng. Saad Al-Dossary","Client representative, Wahat Development Co.","#A9EBC8"],
    ["JK","Mr. Kim Ji-ho","JV Project Director (Korean), formal and hierarchy-aware","#C9B8F0"],
    ["PA","Mr. Park","Investor panel chair","#C9B8F0"],
    ["HA","Ms. Hartmann","Fund manager on the investor panel","#C9B8F0"],
    ["CD","Mr. Choi Dong-hyun","Façade subcontractor manager (Korean), Seoul","#F2846F"],
    ["ER","Ms. Elena Ruiz","BIM Manager (Spanish), works remotely from Madrid","#7CC6E8"],
    ["RN","Mr. Rajesh Nair","Civil site supervisor","#F2D592"],
    ["SH","Ms. Sarah Hughes","Lead consultant (British), direct and egalitarian","#F2D592"]
  ],
  keep: [
    "Link to the Vision and quote accurately: number, unit, year, source, or nothing",
    "Speak Global English and never trust a bare “yes”: ask open, specific questions",
    "AI drafts, you verify: CRAFT in, VERIFY out",
    "Trade, don't concede (“If you…, we could…”) and put empathy before facts",
    "Give feedback on behaviour with SBI-N, and always end with an Ask: decision, owner, date"
  ],
  portfolio: "Write your 30-60-90 Day Communication Action Plan. Next 30 days: one framework you will use every week, one meeting you will chair or lead, one AI habit you will build. 60 days: one difficult conversation you will have, one idea you will pitch to your manager, one person you will ask for feedback. 90 days: one event you will attend or present at, your LinkedIn goal, and the evidence you will show your manager.",
  portfolioDue: "Submit on the final day",
  extraDebrief: [
    {type:"table", title:"The six-criterion rubric for every station", eyebrow:"4 = professional standard · 2 = developing", cls:"rubric",
      cols:["Criterion","4 · Professional","3 · Competent","2 · Developing","1 · Not yet"],
      rows:[
        ["Structure","Clear framework used; signposted; ends with action","Framework mostly used","Some structure; weak ending","No clear structure"],
        ["Accuracy","All facts and figures correct, sourced or verified","Minor slips, quickly corrected","Some guesses or vague claims","Invented or wrong facts"],
        ["Audience fit","Tone, culture and level fully adapted","Mostly adapted","One style for everyone","Inappropriate tone"],
        ["Language range","Wide, precise phrases from the banks; accurate grammar","Good range; occasional errors","Limited range; errors affect clarity","Frequent breakdowns"],
        ["Interaction","Listens, checks, handles questions and pressure calmly","Handles most questions","Struggles under pressure","Avoids interaction"],
        ["Presence","Confident voice, pace, eye contact; no apologising for English","Mostly confident","Hesitant or rushed","Reads or freezes"]
      ]},
    {type:"checklist", title:"Final self-assessment: I can…", eyebrow:"Rate yourself 1–4 on each line", items:[
      "M1 · link any project to Vision 2030 goals with accurate figures and brief foreign visitors",
      "M2 · communicate clearly with international colleagues and decode indirect signals",
      "M3 · chair a hybrid meeting and write chat and status updates people act on",
      "M4 · prompt AI tools with CRAFT and VERIFY every output before I use it",
      "M5 · negotiate with interests, options and conditional trades, and persuade with evidence",
      "M6 · speak to residents and the media with empathy, accuracy and one clear message",
      "M7 · give SBI-N feedback, mediate conflict and build a speak-up culture",
      "M8 · pitch an idea in 90 seconds with a business case and a clear Ask"
    ]},
    {type:"cards", title:"Your 30-60-90 day communication action plan", eyebrow:"Skills fade without use", items:[
      {k:"NEXT 30 DAYS", h:"Use it at work immediately", p:"One framework I will use every week · One meeting I will chair or lead · One AI habit I will build"},
      {k:"60 DAYS", h:"Stretch yourself", p:"One difficult conversation I will have · One idea I will pitch to my manager · One person I will ask for feedback"},
      {k:"90 DAYS", h:"Become visible", p:"One event I will attend or present at · My LinkedIn goal (posts, connections) · Evidence I will show my manager"}
    ]},
    {type:"callout", tone:"good", title:"Engineers build the Vision with concrete, steel and code.", text:"They lead it with words. Congratulations, Vision Communicators. See you on site."}
  ],

  stations: [
    /* ---------------- 08:00 Briefing ---------------- */
    {
      title: "08:00 · The Briefing",
      blurb: "Teams receive project status, roles and the day's rules. Learn how every station is scored.",
      skill: "Rules of the day",
      startLabel: "I know the rules",
      learn: [
        {type:"scenario", title:"Rule of the day", text:"English only, stay in role, and every decision must be confirmed in writing (email, chat or minutes) before the next station."},
        {type:"steps", title:"Day 600 on WAHAT: the simulation script", eyebrow:"Each event opens a station", items:[
          {k:"08:00", h:"Briefing", p:"Teams receive project status, roles and the day's rules."},
          {k:"08:45", h:"Investors", p:"Station 1: Vision briefing and pitch for the hybrid power upgrade."},
          {k:"10:30", h:"Water main", p:"Station 2: hybrid crisis meeting and holding statement by 11:15."},
          {k:"12:30", h:"Supplier", p:"Station 3: negotiate a 3-week recovery with the façade subcontractor."},
          {k:"14:15", h:"Tension", p:"Station 4: mediate a conflict; fix the AI-drafted client email."},
          {k:"16:00", h:"Awards", p:"Results, certificates and personal action plans."}
        ]},
        {type:"table", title:"What each station tests, and how", eyebrow:"Station guide",
          cols:["Station","Skills from","Task","Evidence collected"],
          rows:[
            ["1 · Investor Briefing","M1, M8","Vision Bridge briefing + 90-second pitch + 2 tough questions","Panel scorecard; pitch video"],
            ["2 · Hybrid Crisis","M3, M6","Chair a 20-min hybrid meeting; produce a holding statement and a 5-line update","Statement and update text; observer sheet"],
            ["3 · Negotiation","M2, M5","Cross-cultural negotiation with secret cards; written agreement summary","Summary email; outcome versus ZOPA"],
            ["4 · Leader's Conversation","M4, M7","SBI-N or mediation; VERIFY and rewrite an AI-drafted email","Corrected email; observer SBI feedback"]
          ],
          note:"<b>Certificate rule:</b> all 8 mission badges + an overall score of 70% or more = the “Vision Communicator” certificate.", noteTone:"good"},
        {type:"tiles", title:"The six-criterion rubric", eyebrow:"Used by trainer and peers", items:[
          {big:"S", p:"<b>Structure:</b> clear framework used; signposted; ends with action."},
          {big:"A", p:"<b>Accuracy:</b> all facts and figures correct, sourced or verified."},
          {big:"F", p:"<b>Audience fit:</b> tone, culture and level fully adapted."},
          {big:"L", p:"<b>Language range:</b> wide, precise phrases from the banks; accurate grammar."},
          {big:"I", p:"<b>Interaction:</b> listens, checks, handles questions and pressure calmly."},
          {big:"P", p:"<b>Presence:</b> confident voice, pace, eye contact; no apologising for English."}
        ], note:"4 = professional standard · 3 = competent · 2 = developing · 1 = not yet."},
        {type:"tiles", title:"Timing and outcome", alt:true, items:[
          {big:"4 × 45", p:"minutes: one per station, plus a 30-minute briefing"},
          {big:"≈ 5 h", p:"for the whole day, including 45 minutes of awards and reflection"},
          {big:"30%", p:"of the final grade comes from this simulation"},
          {big:"2+", p:"stations led by every team member (teams of 3–4 rotate)"}
        ]}
      ],
      games: [
        {type:"mcq", label:"Rules quiz", qlabel:"Rule", items:[
          {q:"What is the rule of the day for every station?", o:["English only, stay in role, and confirm every decision in writing before the next station","Speak Arabic in difficult moments to save time","Decisions can be confirmed verbally at the end of the day"], why:"Every decision must be confirmed in writing (email, chat or minutes) before the next station."},
          {q:"What do you need for the “Vision Communicator” certificate?", o:["All 8 mission badges and an overall score of 70% or more","Any 5 badges and 50%","Only the final simulation score"], why:"All 8 badges + 70%+ overall."},
          {q:"Which station draws on Missions 3 and 6?", o:["Station 2: the hybrid crisis meeting and holding statement","Station 3: the negotiation","Station 1: the investor briefing"], why:"Hybrid meetings (M3) + public and crisis communication (M6)."},
          {q:"A speaker gives figures that are “correct, sourced or verified”. Which criterion scores 4?", o:["Accuracy","Presence","Audience fit"], why:"Accuracy 4 = all facts and figures correct, sourced or verified. Invented facts = 1."},
          {q:"“Confident voice, pace, eye contact; no apologising for English.” This describes…", o:["Presence at professional level","Language range at developing level","Interaction at competent level"], why:"Presence 4. Never start with “Sorry, my English is not good”."},
          {q:"Which evidence is collected at Station 3?", o:["A summary email and the outcome compared with the ZOPA","A pitch video","A holding statement"], why:"Negotiation evidence: written agreement summary + outcome versus ZOPA."},
          {q:"What share of the final grade is the Vision Simulation?", o:["30%","40%","10%"], why:"Portfolio 40% · role-play 30% · final Vision Simulation 30%."}
        ]}
      ]
    },

    /* ---------------- 08:45 Investor Briefing ---------------- */
    {
      title: "08:45 · Investor Briefing",
      blurb: "A 3-minute Vision Bridge briefing plus a 90-second pitch for the hybrid power upgrade, then two tough questions.",
      skill: "Missions 1 + 8",
      boss: true,
      startLabel: "Enter the boardroom",
      learn: [
        {type:"steps", title:"Recall 1 · The Vision Bridge (Mission 01)", eyebrow:"Briefing", items:[
          {k:"1", h:"What", p:"Name the asset in plain words."},
          {k:"2", h:"How big", p:"One or two numbers that show scale."},
          {k:"3", h:"Who benefits", p:"Name the people, not the building."},
          {k:"4", h:"Vision link", p:"Name the goal or programme."}
        ]},
        {type:"steps", title:"Recall 2 · The 90-second pitch (Mission 08)", eyebrow:"About 15–20 seconds each", items:[
          {k:"H", h:"Hook", p:"An image, not a technology.", ex:"“Every day, our site burns enough diesel to drive a family car 10,000 kilometres.”"},
          {k:"P", h:"Problem", p:"The cost of today, in numbers.", ex:"“Four generators run 20 hours a day: about SAR 55,000 of fuel a month.”"},
          {k:"S", h:"Solution", p:"One idea.", ex:"“A 250 kW solar–battery hybrid, with one generator kept only as backup.”"},
          {k:"P", h:"Proof", p:"Evidence and payback.", ex:"“A 3-month trial cut fuel use by 68%. Payback in about 2 years.”"},
          {k:"A", h:"Ask", p:"Amount, scope, date.", ex:"“I'm asking the panel to approve SAR 1.2 million to roll it out to all compounds by March.”"}
        ]},
        {type:"cards", title:"Recall 3 · Answering tough questions", items:[
          {k:"MISSION 01", h:"ABC", p:"Acknowledge · Bridge · Communicate the facts. Never guess a number; never say “no comment”."},
          {k:"MISSION 08", h:"PREP", p:"Point · Reason · Example · Point again. Under 40 seconds, then check: “Does that answer your question?”"},
          {k:"BOTH", h:"Don't know?", p:"“I don't want to give you an inaccurate figure. I'll confirm it with our commercial team today.”"}
        ]},
        {type:"checklist", title:"Panel scorecard", eyebrow:"Hook · Clarity · Numbers · Ask · Delivery · Q&A", items:[
          "Signpost your structure in the first 15 seconds",
          "All four Bridge moves, then all five pitch moves",
          "Every claim has a number with a unit",
          "A specific Ask: amount, scope, date",
          "Two tough questions answered with ABC or PREP",
          {t:"Never: invent a figure, over-promise, or apologise for your English", bad:true}
        ]}
      ],
      games: [
        {type:"boss", label:"Investor panel", title:"Boardroom · 08:45", clock:240,
          meters:["Your credibility","Panel confidence"],
          intro:"Mr. Park and Ms. Hartmann are on the panel. You have 3 minutes for the briefing and 90 seconds for the pitch.",
          criteria:[
            {id:"structure", label:"Structure: signposted, framework used, ends with an Ask", need:2},
            {id:"accuracy", label:"Accuracy: numbers with units, nothing guessed", need:2},
            {id:"interaction", label:"Interaction: two tough questions handled calmly", need:2},
            {id:"presence", label:"Presence: no apologising for English"},
            {id:"noinv", label:"No invented facts"},
            {id:"time", label:"Inside the time limit"}
          ],
          stages:[
            {t:"Opening", say:[{w:"Mr. Park",x:"Good morning. We have twenty minutes. Please begin."}],
              o:[{x:"“Good morning. In three minutes I'll explain what WAHAT is and how it serves Vision 2030, then I'll pitch one upgrade and ask for one decision. After that, I'd welcome your questions.”",c:15,ok:1,crit:["structure","presence"],fb:"Signposted the briefing, the pitch and the Ask in one sentence."},
                 {x:"“Sorry, my English is not very good, but I will try to explain.”",c:-12,fb:"Never apologise for your English. It lowers your authority before you start."},
                 {x:"“Let me start with the single-line diagram of the generator connections.”",c:-6,fb:"Too technical for investors. Start with structure, then impact."}]},
            {t:"Vision Bridge", say:[{w:"Ms. Hartmann",x:"What exactly is WAHAT?"}],
              o:[{x:{civil:"“WAHAT is a 1.2 km² smart district in north Riyadh. Its metro interchange is designed for about 60,000 passengers a day, so residents and Expo visitors can arrive without a car. That directly supports the Quality of Life Program.”",elec:"“WAHAT is a 1.2 km² smart district in north Riyadh. Our 132/13.8 kV substation feeds the whole district and connects 8 MW of solar canopies, serving around 25,000 people and supporting the 2030 target of 50% renewable electricity.”",mech:"“WAHAT is a 1.2 km² smart district in north Riyadh. Our district cooling plant, 30,000 tonnes of refrigeration, cools 40 towers for about 25,000 residents and is expected to use about 40% less energy than individual chillers.”"},c:15,ok:1,crit:["structure","accuracy"],fb:"What · how big · who benefits · Vision link, with numbers and units."},
                 {x:"“It is a very big and very important project for Vision 2030.”",c:-8,fb:"Vague pride. Give one or two numbers and a named goal."},
                 {x:"“It will be the most advanced smart district in the world.”",c:-14,inv:1,fb:"Unverifiable superlative. If the panel checks, your credibility is gone."}]},
            {t:"Pitch: Hook + Problem", say:[{w:"coach",x:"Now the 90-second pitch for the hybrid power upgrade. Open with an image."}],
              o:[{x:"“Every day, our site burns enough diesel to drive a family car 10,000 kilometres. Four generators run 20 hours a day: about SAR 55,000 of fuel a month, plus noise near homes.”",c:15,ok:1,crit:["structure","accuracy"],fb:"An image, then the cost of today in numbers."},
                 {x:"“I will talk about solar. Solar is very good technology.”",c:-8,fb:"Starts with a technology, not a problem. No numbers."},
                 {x:"“Our generators are destroying the environment and wasting millions.”",c:-12,inv:1,fb:"Exaggerated and unsupported. Use your real fuel figure."}]},
            {t:"Pitch: Solution + Proof", say:[{w:"Mr. Park",x:"And your solution?"}],
              o:[{x:"“A 250 kW solar–battery hybrid, with one generator kept only as backup. A 3-month trial on the east compound cut fuel use by 68%, with payback in about 2 years.”",c:15,ok:1,crit:["accuracy"],fb:"One idea, then proof from your own trial and the payback."},
                 {x:"“We will install solar everywhere and it will pay back immediately, guaranteed.”",c:-14,inv:1,fb:"Over-promise. Use your measured trial and “about 2 years”."},
                 {x:"“There are many types of batteries, such as lithium-ion, LFP and flow batteries…”",c:-6,fb:"A lecture, not a pitch. Give the proof the panel needs."}]},
            {t:"Pitch: Ask", say:[{w:"Ms. Hartmann",x:"So what do you want from us?"}],
              o:[{x:"“I'm asking the panel to approve SAR 1.2 million to roll it out to all compounds by March.”",c:15,ok:1,crit:["structure"],fb:"A specific Ask: amount, scope, date."},
                 {x:"“We hope you will think about supporting us in the future.”",c:-10,fb:"No amount, no scope, no date. Always end with an Ask."},
                 {x:"“That's all. Any questions?”",c:-8,fb:"You stopped before the Ask. The panel has nothing to decide."}]},
            {t:"Tough question 1", say:[{w:"Mr. Park",x:"Will the batteries really survive a Riyadh summer?"}],
              o:[{x:"“Yes, it's a managed risk. The containers are air-conditioned and rated to 50°C ambient. The same system ran through August in our trial with no shutdowns. So heat is a managed risk, not a barrier. Does that answer your question?”",c:15,ok:1,crit:["interaction"],fb:"PREP: Point, Reason, Example, Point again, then a check."},
                 {x:"“Don't worry, batteries are fine everywhere.”",c:-10,fb:"Dismissive and unsupported. Use PREP with your trial evidence."},
                 {x:"“That is a very difficult technical question. I am not sure.”",c:-6,fb:"Weak presence. You have the trial evidence: use it."}]},
            {t:"Tough question 2", say:[{w:"Ms. Hartmann",x:"What is the exact supplier price for the battery containers?"}],
              o:[{x:"“Supplier prices are commercially confidential, but I can share the total budget of SAR 1.2 million and the payback period. I'll send the approved cost breakdown through our commercial team today.”",c:15,ok:1,crit:["interaction","presence"],fb:"Declined politely, offered what you can share, committed to a verified follow-up."},
                 {x:"“About SAR 400,000 each, I think, but please don't repeat it.”",c:-15,inv:1,fb:"A guessed, confidential figure. Two mistakes in one sentence."},
                 {x:"“No comment.”",c:-12,fb:"Silence reads as hiding something."}]},
            {t:"Close", say:[{w:"Mr. Park",x:"Thank you. Anything else before we decide?"}],
              o:[{x:"“Just the decision we need: approval of SAR 1.2 million by the end of this month, so installation can finish by March. I'll confirm today's points in an email this afternoon.”",c:12,ok:1,crit:["structure","presence"],fb:"Repeated the Ask and confirmed in writing, following the rule of the day."},
                 {x:"“No, that's everything. Thank you for listening to me.”",c:-6,fb:"A weak ending. Repeat the decision, owner and date."},
                 {x:"“I am sure you will approve it because it is the best idea.”",c:-10,fb:"Pushy and unsupported. Restate the Ask and the evidence."}]}
          ],
          win:{w:"Mr. Park",x:"Clear, specific and honest. We approve the hybrid upgrade in principle. Please send the cost breakdown."},
          lose:{w:"Ms. Hartmann",x:"We need firmer numbers and a clearer request before we can decide. Please come back next month."},
          winTitle:"The panel approves the upgrade.", loseTitle:"The panel is not convinced yet.",
          perform:"Deliver your briefing and pitch to the class panel in under 4 minutes. The panel scores Hook, Clarity, Numbers, Ask, Delivery and Q&A from 1 to 5."}
      ]
    },

    /* ---------------- 10:30 Water main burst ---------------- */
    {
      title: "10:30 · Water Main Burst",
      blurb: "Chair a hybrid crisis meeting, agree actions, and publish a five-sentence holding statement by 11:15.",
      skill: "Missions 3 + 6",
      boss: true,
      startLabel: "Join the crisis call",
      learn: [
        {type:"scenario", title:"10:30, Day 600", text:"A water main has burst at the WAHAT site boundary on the access road. Water is flooding the road beside the excavation. Residents are filming. Elena Ruiz is online from Madrid; Eng. Saad joins from the client office; the site team is in the meeting room. You chair. The holding statement must be out by 11:15."},
        {type:"steps", title:"The first 60 minutes after a site incident (Mission 06)", eyebrow:"The communication layer on top of your emergency plan", items:[
          {k:"0–5", h:"Safety first", p:"Make the area safe, account for everyone, confirm any injuries, call emergency services."},
          {k:"5–15", h:"Notify", p:"Site manager, HSE, client rep, using the emergency contact list."},
          {k:"15–30", h:"Holding", p:"Approved spokesperson only: facts already confirmed (such as the headcount), care, next update time."},
          {k:"30–45", h:"Verify", p:"The remaining details: what happened, when, who was affected. No speculation about causes."},
          {k:"45–60", h:"Update", p:"Client, authorities, workers, neighbours, media: one consistent message."}
        ], note:"One voice: only the authorised spokesperson speaks to the media. Everyone else says: “Our spokesperson will update you shortly.”"},
        {type:"steps", title:"Chairing the hybrid meeting (Mission 03)", items:[
          {k:"1", h:"Before", p:"Agenda with decisions needed. In a crisis: one line in the chat."},
          {k:"2", h:"Start", p:"Tech check. Assign chair, scribe, chat monitor. Remote people speak first."},
          {k:"3", h:"During", p:"One speaker at a time. Name people to invite them in."},
          {k:"4", h:"Close", p:"Read back decisions, owners and dates."},
          {k:"5", h:"After", p:"Minutes and action list in the CDE or Teams. Chase overdue actions."}
        ]},
        {type:"cards", title:"The holding statement: five sentences in 15 minutes", eyebrow:"Fast, factual and human", items:[
          {k:"1", h:"What we know", p:"Time, place, what happened. Only verified facts."},
          {k:"2", h:"People first", p:"Injuries or none, once the headcount is confirmed; the area is safe and closed."},
          {k:"3", h:"What we are doing", p:"Working with the authorities and the utility."},
          {k:"4", h:"Care", p:"We understand residents' concern; safety is our first priority."},
          {k:"5", h:"Next update", p:"A specific time, and keep it."}
        ]},
        {type:"callout", tone:"bad", title:"Never in a holding statement:", text:"speculation about the cause · blame of any person or company · estimates of cost or delay · “no comment” · anything you have not verified."}
      ],
      games: [
        {type:"order", label:"Holding statement", title:"Build the 11:15 holding statement",
          hint:"Tap a sentence, then tap its place in the five-sentence template.",
          slots:["What we know","People first","What we are doing","Care","Next update"],
          rounds:[
            {title:"Holding statement: water main burst",
              parts:["At about 10:30 today, a water main burst on the access road at the WAHAT site boundary.","No one was injured. The road section has been closed and the excavation made safe.","We are working with the water utility and the authorities to isolate the main and find out what happened.","We understand residents' concern about access and water supply, and safety is our first priority.","We will give a further update by 13:00 today."],
              trap:"Early indications suggest the subcontractor's excavator damaged the pipe, and repairs should take about two days.",
              trapWhy:"Speculation about cause, blame and a time estimate: three things that never go in a holding statement."},
            {title:"Five-line update to the client (after the meeting)",
              slots:["Status","Done","Next","Risk","Ask"],
              parts:["Status: the burst main is isolated; the access road stays closed.","Done: area made safe, utility on site, residents informed at 11:15.","Next: utility repair team starts at 14:00; joint inspection with HSE at 16:00.","Risk: excavation pumping may delay tomorrow's slab pour on the north side.","Ask: please confirm by 15:00 whether the client team will join the 16:00 inspection."],
              trap:"Everything is fine, nothing to worry about.",
              trapWhy:"Empty reassurance. A status update gives facts, actions, risks and a clear Ask."}
          ]},
        {type:"boss", label:"Crisis meeting", title:"Hybrid crisis meeting · 10:40", clock:210,
          meters:["Your control of the meeting","Client confidence"],
          intro:"Elena is online from Madrid, Eng. Saad is online from the client office, the site team is in the room. You are the chair.",
          criteria:[
            {id:"structure", label:"Structure: purpose, decisions, read-back", need:2},
            {id:"accuracy", label:"Accuracy: verified facts only, no speculation", need:2},
            {id:"fit", label:"Audience fit: remote people included; calm, caring tone", need:2},
            {id:"interaction", label:"Interaction: one speaker at a time, people named"},
            {id:"noinv", label:"No speculation or invented facts"},
            {id:"time", label:"Holding statement out on time"}
          ],
          stages:[
            {t:"Opening", say:[{w:"coach",x:"Eight people in the room, two online. Everyone is talking at once."}],
              o:[{x:"“Good morning everyone, and good morning Elena and Eng. Saad online. We have 20 minutes and three decisions: who speaks to residents, what the holding statement says, and what we tell the client by 11:30. Elena, could we start with you?”",c:15,ok:1,crit:["structure","fit"],fb:"Greeted remote people by name, gave the time box and the decisions, and invited remote people first."},
                 {x:"“OK, everybody, stop talking. What happened? Who did this?”",c:-10,fb:"Aggressive and blame-first. Open with purpose and decisions."},
                 {x:"“Let's wait for the Project Director before we decide anything.”",c:-8,fb:"The holding statement is due by 11:15. You are the chair: lead."}]},
            {t:"Facts", say:[{w:"Mr. Rajesh Nair",x:"I'm sure the excavator hit the pipe. The operator is new."}],
              o:[{x:"“Thank you, Rajesh. It's too early to say what caused it, so let's record only what we know: time, location, no injuries, road closed. The investigation will look at the cause.”",c:15,ok:1,crit:["accuracy","interaction"],fb:"No speculation, no blame. Verified facts only."},
                 {x:"“Right, so the operator caused it. Put that in the statement.”",c:-15,inv:1,fb:"Speculation and blame of a person. Never in a holding statement."},
                 {x:"“Let's not talk about it.”",c:-6,fb:"Avoidance. Acknowledge, then redirect to verified facts."}]},
            {t:"Remote input", say:[{w:"coach",x:"Elena has had her hand up in Teams for two minutes. Nobody has noticed."}],
              o:[{x:"“Elena, I can see your hand up. Please go ahead.”",c:12,ok:1,crit:["fit","interaction"],fb:"You named a remote participant and invited her in."},
                 {x:"Carry on with the room discussion; she can write in the chat.",c:-8,fb:"Remote people disappear in hybrid meetings unless the chair brings them in."},
                 {x:"“Elena, we can't hear you well, so we'll skip you today.”",c:-10,fb:"Excluding a key person. Fix the audio or ask her to use the chat, then read it out."}]},
            {t:"Spokesperson", say:[{w:"Eng. Saad Al-Dossary",x:"A journalist is already at the gate. Who is talking to the media?"}],
              o:[{x:"“Only our approved spokesperson speaks to the media. Everyone else says: ‘Our spokesperson will update you shortly.’ I'll confirm the spokesperson's name in the chat now.”",c:15,ok:1,crit:["structure","accuracy"],fb:"One voice, one message, confirmed in writing."},
                 {x:"“Whoever is nearest to the gate can explain what happened.”",c:-12,fb:"Many voices = inconsistent messages and speculation."},
                 {x:"“Tell the journalist ‘no comment’.”",c:-12,fb:"“No comment” looks like hiding. Facts plus a next update time."}]},
            {t:"Residents", say:[{w:"coach",x:"A resident on the phone is angry: her family has had no water for an hour."}],
              o:[{x:"“I understand how difficult it is to have no water at home, and I'm sorry for the disruption. The utility is on site now. We will update you by 13:00, and thank you for telling us.”",c:15,ok:1,crit:["fit"],fb:"LAST: Listen, Apologise, Solve, Thank. Empathy before facts."},
                 {x:"“It's not our fault. Call the water company.”",c:-14,fb:"Blame and dismissal. Empathy before facts."},
                 {x:"“Your water will be back in two hours, I promise.”",c:-12,inv:1,fb:"A promise you cannot verify. Give the next update time instead."}]},
            {t:"Holding statement", say:[{w:"Eng. Saad Al-Dossary",x:"It's 11:05. Read me the holding statement."}],
              o:[{x:"“At about 10:30 today a water main burst on the access road at the WAHAT site boundary. No one was injured, and the area is closed and safe. We are working with the utility and the authorities. We understand residents' concern. We will update by 13:00.”",c:15,ok:1,crit:["accuracy","structure"],fb:"Five sentences: facts, people, actions, care, next update."},
                 {x:"“A small pipe problem happened, but it is under control and there will be no delay to the project.”",c:-12,inv:1,fb:"Minimising and promising “no delay”: an unverified estimate."},
                 {x:"“We prefer not to issue a statement until the investigation is finished.”",c:-10,fb:"Silence for days lets rumours fill the gap. Say less, but say it now."}]},
            {t:"Close", say:[{w:"coach",x:"Two minutes left. Close the meeting."}],
              o:[{x:"“Let me read back the decisions: Faisal is spokesperson; the statement goes out at 11:15; Noura sends the five-line update to Eng. Saad by 11:30; we meet again at 13:00. Elena, can you post this in the CDE?”",c:15,ok:1,crit:["structure","interaction"],fb:"Read-back of decisions, owners and times, recorded in writing."},
                 {x:"“OK, thanks everyone, let's all do our best.”",c:-8,fb:"No decisions, no owners, no dates. Nobody will act."},
                 {x:"“I'll send the minutes next week.”",c:-8,fb:"Too late. In a crisis, the record goes out immediately."}]}
          ],
          win:{w:"Eng. Saad Al-Dossary",x:"Well handled. Clear statement, one voice, and I know exactly what happens next."},
          lose:{w:"Eng. Saad Al-Dossary",x:"I'm worried. The message is not clear and I don't know who owns what. Please call me in ten minutes."},
          winTitle:"The client trusts your crisis handling.", loseTitle:"The client is still worried.",
          perform:"Chair a 10-minute version of this meeting with two classmates joining online. Produce the holding statement and the five-line update in writing."}
      ]
    },

    /* ---------------- 12:30 Supplier talks ---------------- */
    {
      title: "12:30 · Supplier Talks",
      blurb: "Negotiate a 3-week recovery with the Korean façade subcontractor. Read the signals, trade, and close in writing.",
      skill: "Missions 2 + 5",
      boss: true,
      startLabel: "Open the negotiation",
      learn: [
        {type:"scenario", title:"12:30, Day 600", text:"The façade package is three weeks behind. Mr. Choi Dong-hyun, the Korean subcontractor's manager, is formal and relationship-focused, and his head office in Seoul must approve any change. You need a recovery plan that protects the Expo-linked handover without paying for everything yourself."},
        {type:"steps", title:"Principled negotiation (Mission 05)", eyebrow:"Four principles plus your power", items:[
          {k:"1", h:"People", p:"Be soft on the person, hard on the issue."},
          {k:"2", h:"Interests", p:"Ask why. Position: “No extra cost.” Interest: “Protect our margin and reputation.”"},
          {k:"3", h:"Options", p:"Extra shifts, re-sequencing, partial handover, shared acceleration cost."},
          {k:"4", h:"Criteria", p:"Contract clause, programme data, productivity rates, market prices."},
          {k:"B", h:"BATNA", p:"Your Best Alternative To a Negotiated Agreement. Know it before you sit down."}
        ]},
        {type:"cards", title:"Cross-cultural signals (Mission 02)", items:[
          {k:"INDIRECT “NO”", h:"“That may be difficult.”", p:"Often means no. Ask: “What would make it possible?”"},
          {k:"BARE “YES”", h:"“Yes, yes.”", p:"May mean “I hear you”, not “I agree”. Ask an open, specific question."},
          {k:"HIERARCHY", h:"“I must check with Seoul.”", p:"Real, not a tactic. Agree what he can take back, and by when."},
          {k:"GLOBAL ENGLISH", h:"One idea per sentence", p:"No idioms, no sarcasm. Summarise and check understanding."}
        ]},
        {type:"phrases", title:"Trade, don't concede", groups:[
          {h:"Conditional trades", items:["“If you add a second shift, we could share the overtime cost.”","“If you can hand over Level 1–3 first, we could relax the Level 4 date.”"]},
          {h:"Exploring interests", items:["“Help me understand what matters most to your head office.”","“What would make this possible for you?”"]},
          {h:"Closing in writing", items:["“Let me summarise the four terms we agreed.”","“I'll send the summary today; please confirm by Thursday.”"]}
        ]}
      ],
      games: [
        {type:"twostep", label:"Read the signals", qlabel:"Signal",
          step1:"What is really happening?", step2:"Choose the best response",
          types:["Indirect no","Polite yes (not agreement)","Hierarchy: needs approval","Real interest revealed"],
          items:[
            {who:"Mr. Choi Dong-hyun", q:"“A second shift from next week… that may be a little difficult.”", type:0,
              o:["“I understand. What would make a second shift possible for your team?”","“Great, so we agree on the second shift.”","“Difficult is not acceptable. You must do it.”"],
              why:"“May be difficult” is often a polite no. Ask about conditions, not pressure."},
            {who:"Mr. Choi Dong-hyun", q:"“Yes, yes. I understand the new programme.”", type:1,
              o:["“Thank you. So which panels will be installed by 30 March, and how many fixers will you need?”","“Excellent, then we are finished.”","“Are you sure you understand?”"],
              why:"Never trust a bare “yes”. Ask an open, specific question that shows real agreement."},
            {who:"Mr. Choi Dong-hyun", q:"“I personally agree, but I must report to our director in Seoul.”", type:2,
              o:["“Of course. What information does your director need from us, and could we have an answer by Thursday?”","“Can't you decide yourself? You are the manager.”","“Then this meeting was a waste of time.”"],
              why:"Respect the hierarchy. Help him sell the deal internally, and agree a date."},
            {who:"Mr. Choi Dong-hyun", q:"“Our real worry is our reputation. If the façade fails inspection, our company is blamed.”", type:3,
              o:["“That's important. If your team accelerates, we could arrange joint inspections every Monday so quality is checked as you go.”","“That is your problem, not ours.”","“Don't worry about reputation, just work faster.”"],
              why:"An interest behind the position. Create an option that protects it."},
            {who:"Mr. Choi Dong-hyun", q:"“The overtime price is 25% higher. Changing it may be difficult.”", type:0,
              o:["“Let's look at the market rates together. If we commit to the full 3 weeks, could you review the rate?”","“OK, we accept 25%.”","“That's ridiculous. Everybody knows it's too much.”"],
              why:"Use objective criteria and a conditional trade instead of conceding or attacking."}
          ]},
        {type:"boss", label:"Negotiation", title:"Negotiation room · 12:30", clock:210,
          meters:["Your negotiating position","Relationship and trust"],
          intro:"Mr. Choi is formal. Start with the relationship, then interests, then options. You need a written agreement summary.",
          criteria:[
            {id:"structure", label:"Structure: relationship, interests, options, summary", need:2},
            {id:"fit", label:"Audience fit: respectful, hierarchy-aware, Global English", need:2},
            {id:"trade", label:"At least two “If you…, we…” trades", need:2},
            {id:"interaction", label:"Interaction: open questions, checks understanding"},
            {id:"noinv", label:"No invented facts or threats"},
            {id:"time", label:"Inside the time limit"}
          ],
          stages:[
            {t:"Opening", say:[{w:"Mr. Choi Dong-hyun",x:"Thank you for meeting us, Engineer."}],
              o:[{x:"“Thank you for coming, Mr. Choi. Your team's façade quality on Building A was excellent. Today I'd like us to find a recovery plan together that works for both companies.”",c:15,ok:1,crit:["fit","structure"],fb:"Relationship first and a shared goal. Right for a relationship-focused partner."},
                 {x:"“You are three weeks late. We need to fix your delay today.”",c:-12,fb:"Hard on the person. You lose trust in the first sentence."},
                 {x:"“Let's go straight to the penalty clause.”",c:-14,fb:"A threat as an opening. The BATNA is power, not an opening line."}]},
            {t:"Interests", say:[{w:"Mr. Choi Dong-hyun",x:"Our position is clear: no extra cost for us."}],
              o:[{x:"“I understand. Could you help me understand what matters most to your head office in this recovery?”",c:15,ok:1,crit:["interaction","structure"],fb:"You moved from his position to his interests with an open question."},
                 {x:"“Then we have nothing to discuss.”",c:-12,fb:"Positional bargaining. Explore interests before numbers."},
                 {x:"“Everybody pays extra cost when they are late.”",c:-8,fb:"An argument, not a question."}]},
            {t:"Signal", say:[{w:"Mr. Choi Dong-hyun",x:"Night work… that may be difficult for our workers."}],
              o:[{x:"“I understand night work is hard. What would make an extended day shift possible for your team?”",c:12,ok:1,crit:["fit","interaction"],fb:"You decoded the indirect no and looked for conditions."},
                 {x:"“Good, so night work is agreed.”",c:-12,fb:"You heard a polite no as a yes. The deal will fail on site."},
                 {x:"“Your workers must accept it.”",c:-10,fb:"Pressure on a sensitive point. Ask about conditions."}]},
            {t:"Trade 1", say:[{w:"Mr. Choi Dong-hyun",x:"An extra crew is expensive for us."}],
              o:[{x:"“If you add a second crew for three weeks, we could share the overtime cost at the agreed contract rates.”",c:15,ok:1,crit:["trade"],fb:"A conditional trade: something for something."},
                 {x:"“OK, we will pay for the extra crew.”",c:-12,fb:"A concession with nothing in return. Trade, don't concede."},
                 {x:"“It's not our problem how expensive it is.”",c:-10,fb:"Hard on the person. Create options."}]},
            {t:"Trade 2", say:[{w:"Mr. Choi Dong-hyun",x:"We also worry about failing inspection. Our reputation is important."}],
              o:[{x:"“If you can hand over Levels 1 to 3 first, we could arrange joint quality inspections every Monday, so problems are found early.”",c:15,ok:1,crit:["trade"],fb:"Your second trade protects his real interest: reputation."},
                 {x:"“Reputation is not my concern.”",c:-12,fb:"You ignored the interest he just revealed."},
                 {x:"“We guarantee you will pass every inspection.”",c:-12,inv:1,fb:"A promise you cannot keep. Offer a process, not a guarantee."}]},
            {t:"Hierarchy", say:[{w:"Mr. Choi Dong-hyun",x:"I think this is possible, but I must check with Seoul."}],
              o:[{x:"“Of course. Would it help if I sent a one-page summary for your director today? Could we have Seoul's answer by Thursday?”",c:15,ok:1,crit:["fit","interaction"],fb:"You respected the hierarchy and helped him sell the deal, with a date."},
                 {x:"“Why do you need Seoul? Just sign now.”",c:-12,fb:"Disrespects his authority structure. He cannot sign."},
                 {x:"“Fine, call us whenever they answer.”",c:-6,fb:"No date. The recovery will drift."}]},
            {t:"Summary", say:[{w:"coach",x:"Rule of the day: confirm the agreement in writing before the next station."}],
              o:[{x:"“Let me summarise the four terms: a second crew for three weeks; overtime shared at contract rates; Levels 1–3 handed over first; joint inspections every Monday. I'll email this today. Please confirm by Thursday.”",c:15,ok:1,crit:["structure"],fb:"All four terms, a written summary and a deadline."},
                 {x:"“Great, we agree. We'll remember the details.”",c:-10,fb:"Nothing in writing. Two memories, two versions."},
                 {x:"“I'll write the minutes next month.”",c:-8,fb:"Too late. Confirm today, by email."}]}
          ],
          win:{w:"Mr. Choi Dong-hyun",x:"Thank you, Engineer. This is fair for both companies. I will recommend it to our director today."},
          lose:{w:"Mr. Choi Dong-hyun",x:"I am sorry. I cannot recommend this to Seoul as it is. Perhaps we meet again next week."},
          winTitle:"Recovery plan agreed in principle.", loseTitle:"No agreement yet.",
          perform:"Run the negotiation with secret role cards in pairs. Finish with a written agreement summary email and compare the outcome with your ZOPA."}
      ]
    },

    /* ---------------- 14:15 Team tension ---------------- */
    {
      title: "14:15 · Team Tension",
      blurb: "Find the planted errors in an AI-drafted client email with VERIFY, then mediate a conflict with SBI-N.",
      skill: "Missions 4 + 7",
      boss: true,
      startLabel: "Open the AI draft",
      learn: [
        {type:"scenario", title:"14:15, Day 600", text:"Rajesh Nair (civil site supervisor) and Elena Ruiz (BIM Manager, Madrid) have argued in the project chat: the slab openings poured this morning do not match the latest BIM model. At the same time, an AI-drafted email to Eng. Saad about the water main burst is waiting for your signature."},
        {type:"steps", title:"VERIFY: six checks before AI text leaves your hands (Mission 04)", eyebrow:"Your signature is on it, not the AI's", items:[
          {k:"V", h:"Values", p:"Every number, date, quantity matches the source."},
          {k:"E", h:"Evidence", p:"Every code clause, standard, reference really exists."},
          {k:"R", h:"Remove", p:"Confidential prices, names, personal data taken out."},
          {k:"I", h:"Intent", p:"No promise, admission or instruction you didn't intend."},
          {k:"F", h:"Fit", p:"Tone and length fit this reader and the culture."},
          {k:"Y", h:"You", p:"Would you sign it? Read it aloud once."}
        ]},
        {type:"model", title:"The AI draft (not yet checked)", eyebrow:"Planted errors",
          text:"To: Eng. Saad Al-Dossary (Wahat Development Co.)\nSubject: Hey! Small water issue today\n\nDear Saad,\n\nI hope this email finds you well! Just a quick note: a small pipe leak happened at 09:30 today on the access road.\n\nAs per SBC 401 clause 22.9.4, the contractor is not responsible for utility pipes.\n\nWe guarantee the road will reopen tomorrow morning without fail.\n\nFor your information, the utility's emergency repair costs SAR 640,000, which our subcontractor will pay.\n\nBest regards",
          note:"Compare it with the facts: the burst was at about 10:30; the road reopening date is not yet known; costs are not confirmed."},
        {type:"steps", title:"SBI-N: feedback that changes behaviour (Mission 07)", eyebrow:"Based on the CCL Situation–Behaviour–Impact model, plus a Next step", items:[
          {k:"S", h:"Situation", p:"When and where.", ex:"“In this morning's slab pour…”"},
          {k:"B", h:"Behaviour", p:"What you saw or heard: a fact, not a judgement.", ex:"“…the openings were set out from the drawing issued on 2 May…”"},
          {k:"I", h:"Impact", p:"The effect on the work or team.", ex:"“…so three openings don't match the current model.”"},
          {k:"N", h:"Next", p:"A question, then agreement.", ex:"“What got in the way? How can we make sure we pour from the latest model?”"}
        ]},
        {type:"checklist", title:"Mediation moves", eyebrow:"From Faisal's hoist mediation", items:["Thank both, stay neutral","Name the shared goal","Paraphrase each position","Find the interest behind it","Propose, record, review date"]}
      ],
      games: [
        {type:"mcq", label:"Error hunt", qlabel:"Error", shuffle:false, items:[
          {ctx:"VERIFY the AI draft", q:"“A small pipe leak happened at 09:30 today.” Which VERIFY check fails?", o:["V · Values: the burst was at about 10:30, and it was a burst main, not a small leak","Y · You: the sentence is too long","R · Remove: it contains a personal name"], why:"Values: every number and time must match the source. “Small leak” also minimises a serious incident."},
          {ctx:"VERIFY the AI draft", q:"“As per SBC 401 clause 22.9.4, the contractor is not responsible for utility pipes.”", o:["E · Evidence: the clause is unverified and probably invented by the AI","F · Fit: the sentence is too formal","V · Values: the date is wrong"], why:"AI tools invent convincing references. Check every clause in the real code before you send."},
          {ctx:"VERIFY the AI draft", q:"“We guarantee the road will reopen tomorrow morning without fail.”", o:["I · Intent: a promise nobody has agreed","E · Evidence: no source is given","R · Remove: confidential data"], why:"A contractual promise you did not intend. Give the next update time instead."},
          {ctx:"VERIFY the AI draft", q:"“The utility's emergency repair costs SAR 640,000, which our subcontractor will pay.”", o:["R · Remove: confidential cost data plus an unagreed commitment for another company","F · Fit: the number format is wrong","Y · You: it's too short"], why:"Remove confidential figures. Also an admission and a cost estimate: never in early incident communication."},
          {ctx:"VERIFY the AI draft", q:"Subject: “Hey! Small water issue today” and “I hope this email finds you well!”", o:["F · Fit: wrong tone for a client and a serious incident","V · Values: the subject has no number","E · Evidence: there is no reference"], why:"Fit: the tone must match the reader and the situation. Use a factual subject such as “Water main burst at WAHAT access road: status at 14:00”."},
          {ctx:"Prompt better next time", q:"Which CRAFT element was missing if the AI wrote “Hey!” to the client?", o:["T · Tone: “Professional and factual; no promises; do not invent any facts”","R · Role: “Act as a poet”","A · Action: “Write something”"], why:"CRAFT: Context, Role, Action, Format, Tone. Tone instructions prevent casual or over-confident drafts."},
          {ctx:"The professional habit", q:"What is the two-minute VERIFY habit?", o:["Open the source beside the draft, tick every number and reference, delete anything confidential, read it aloud once","Ask the AI to check its own work, then send","Send it quickly and correct it later if the client complains"], why:"AI drafts, engineers verify. Your signature is on it, not the AI's."}
        ]},
        {type:"boss", label:"Mediation", title:"Site office · 14:30", clock:200,
          meters:["Your authority as mediator","Team trust"],
          intro:"Rajesh is in the room; Elena is on video from Madrid. Both are upset. Stay neutral.",
          criteria:[
            {id:"structure", label:"Structure: mediation moves in order, ends with a recorded plan", need:2},
            {id:"fit", label:"Audience fit: neutral, respectful to both sides", need:2},
            {id:"sbi", label:"Feedback on behaviour (SBI-N), not personality"},
            {id:"interaction", label:"Interaction: paraphrases, open questions", need:2},
            {id:"noinv", label:"No blame or invented facts"},
            {id:"time", label:"Inside the time limit"}
          ],
          stages:[
            {t:"Opening", say:[{w:"Mr. Rajesh Nair",x:"Her model changes every day! How can we build from that?"},{w:"Ms. Elena Ruiz",x:"I issued the update three days ago. Nobody on site reads the CDE!"}],
              o:[{x:"“Thank you both for joining. I can see you both want the same thing: Level 5 built right the first time. Let's look at what happened, not who's to blame.”",c:15,ok:1,crit:["structure","fit"],fb:"Thanked both, stayed neutral, named the shared goal."},
                 {x:"“Elena, you should have called the site. This is your fault.”",c:-14,inv:1,fb:"You took a side and blamed before knowing the facts."},
                 {x:"“Please both calm down. You are behaving like children.”",c:-14,fb:"A judgement on personality. It escalates the conflict."}]},
            {t:"Paraphrase Rajesh", say:[{w:"Mr. Rajesh Nair",x:"The site team prints drawings at 06:00. We can't check the model on every pour."}],
              o:[{x:"“Let me check I understand, Rajesh: your crew sets out from printed drawings at 06:00, so a change issued late in the day may not reach them?”",c:15,ok:1,crit:["interaction"],fb:"Paraphrasing shows you listened and uncovers the real constraint."},
                 {x:"“That's just an excuse.”",c:-12,fb:"Dismissive. You lose the supervisor's cooperation."},
                 {x:"“OK, next.”",c:-6,fb:"No check of understanding."}]},
            {t:"Paraphrase Elena", say:[{w:"Ms. Elena Ruiz",x:"I'm in Madrid. I can't see what is happening on site."}],
              o:[{x:"“So, Elena, you issue updates in the CDE, but you don't know when they reach the crew, and you only find out after the pour?”",c:15,ok:1,crit:["interaction","fit"],fb:"You gave the remote person the same respect as the person in the room."},
                 {x:"“Being remote is your choice, Elena.”",c:-12,fb:"Unfair and personal. Remote team members need inclusion, not blame."},
                 {x:"“Let's continue in Arabic so it's faster for the site team.”",c:-14,fb:"Excludes Elena completely. English only, stay in role."}]},
            {t:"SBI-N feedback", say:[{w:"coach",x:"Give Rajesh's team feedback about this morning's pour."}],
              o:[{x:"“In this morning's Level 5 pour, the openings were set out from the drawing issued on 2 May, so three openings don't match the current model. What got in the way, and what could we change?”",c:15,ok:1,crit:["sbi","structure"],fb:"Situation, Behaviour, Impact, then a Next-step question."},
                 {x:"“Your team is careless and never checks anything.”",c:-14,fb:"A judgement on people, not behaviour. It creates defensiveness."},
                 {x:"“Never mind, these things happen.”",c:-8,fb:"Avoiding feedback means the error repeats."}]},
            {t:"Interests", say:[{w:"Mr. Rajesh Nair",x:"If someone tells us before 06:00, we can follow it."}],
              o:[{x:"“So the key is timing. Elena, would a 17:00 cut-off for model changes for the next day's pour work for you?”",c:15,ok:1,crit:["interaction"],fb:"You found the interest behind the positions and turned it into an option."},
                 {x:"“Rajesh, you should just check the model every hour.”",c:-8,fb:"An instruction that ignores his real constraint."},
                 {x:"“Let's ask the Project Director to decide.”",c:-6,fb:"You are the mediator. Propose first, escalate only if needed."}]},
            {t:"Propose and record", say:[{w:"Ms. Elena Ruiz",x:"A 17:00 cut-off is possible, if the site confirms it has read the change."}],
              o:[{x:"“Then here's the proposal: model changes by 17:00; Elena posts a one-line change note in the site chat; Rajesh confirms by 18:00. I'll record it in the CDE and we review it on Sunday. Agreed?”",c:15,ok:1,crit:["structure","fit"],fb:"Propose, record, review date. Confirmed in writing, per the rule of the day."},
                 {x:"“Good, so everyone will try harder from now on.”",c:-10,fb:"“Try harder” is not a plan. Who does what, by when?"},
                 {x:"“I'll decide later and let you know.”",c:-8,fb:"The conflict stays open. Close with an agreed, recorded plan."}]}
          ],
          win:{w:"Mr. Rajesh Nair",x:"That's fair. Elena, sorry for the chat message this morning. Let's try the 17:00 rule."},
          lose:{w:"Ms. Elena Ruiz",x:"I don't think this solves anything. I'll raise it with Ms. Hughes."},
          winTitle:"Conflict resolved with a recorded plan.", loseTitle:"The conflict is still open.",
          perform:"In threes (leader, team member, observer), run the mediation and give one SBI-N. The observer writes the SBI feedback. Then rewrite the AI email so it passes all six VERIFY checks."}
      ]
    },

    /* ---------------- 16:00 Awards ---------------- */
    {
      title: "16:00 · Awards and Reflection",
      blurb: "Match every situation to the right framework, then recall the ten rules of the Vision Communicator.",
      skill: "All 8 missions",
      startLabel: "Start the final review",
      learn: [
        {type:"cards", title:"The ten rules of the Vision Communicator", eyebrow:"The course in one screen", items:[
          {k:"1", h:"Link to the Vision", p:"What · how big · who benefits · which goal."},
          {k:"2", h:"Quote accurately", p:"Number, unit, year, source, or nothing."},
          {k:"3", h:"Speak Global English", p:"No idioms; one idea per sentence."},
          {k:"4", h:"Never trust a bare “yes”", p:"Ask open, specific questions."},
          {k:"5", h:"Choose the channel", p:"Chat is never an approval."},
          {k:"6", h:"AI drafts, you verify", p:"CRAFT in, VERIFY out."},
          {k:"7", h:"Trade, don't concede", p:"“If you…, we could…”"},
          {k:"8", h:"Empathy before facts", p:"Listen, apologise, solve, thank."},
          {k:"9", h:"Feedback on behaviour", p:"Situation, behaviour, impact, next."},
          {k:"10", h:"Always end with an Ask", p:"Decision, owner, date."}
        ]},
        {type:"tiles", title:"Today's awards", alt:true, items:[
          {big:"Top pitch", p:"Station 1: Hook, Clarity, Numbers, Ask, Delivery, Q&A"},
          {big:"Best negotiator", p:"Station 3: interests, trades, agreement inside the ZOPA"},
          {big:"Best crisis chair", p:"Station 2: one voice, holding statement on time"},
          {big:"Vision Communicator", p:"All 8 badges and 70%+: the certificate"}
        ]}
      ],
      games: [
        {type:"sort", label:"Which framework?", title:"Which skill does each situation need?",
          hint:"Tap a situation, then tap the week it was trained in.",
          bins:[
            {id:"rep", label:"Represent", sub:"M1 Vision · M2 Global teams"},
            {id:"col", label:"Collaborate", sub:"M3 Hybrid · M4 AI"},
            {id:"inf", label:"Influence", sub:"M5 Negotiation · M6 Public"},
            {id:"lead", label:"Lead", sub:"M7 Leadership · M8 Pitch"}
          ],
          cards:[
            {t:"Foreign investors arrive in 10 minutes", b:"rep"},
            {t:"A Korean partner says “That may be difficult”", b:"rep"},
            {t:"Elena in Madrid can't get a word in during the Teams call", b:"col"},
            {t:"An AI draft cites a code clause you have never seen", b:"col"},
            {t:"A supplier refuses to move on price", b:"inf"},
            {t:"Residents complain about night works", b:"inf"},
            {t:"A junior engineer's reports are always late", b:"lead"},
            {t:"Two supervisors argue over the hoist", b:"lead"},
            {t:"You want SAR 1.2 million for a solar–battery hybrid", b:"lead"},
            {t:"A journalist is waiting at the gate after an incident", b:"inf"},
            {t:"312 unread messages in the site WhatsApp group", b:"col"},
            {t:"Linking your substation to the 2030 renewables target", b:"rep"}
          ]},
        {type:"mcq", label:"Framework recall", qlabel:"Recall", items:[
          {q:"What are the four moves of the Vision Bridge?", o:["What · How big · Who benefits · Vision link","Hook · Problem · Solution · Ask","Listen · Apologise · Solve · Thank"], why:"Mission 01. Hook–Ask is the pitch (M8); LAST handles anger (M6)."},
          {q:"What does CRAFT stand for?", o:["Context · Role · Action · Format · Tone","Check · Review · Approve · File · Track","Clarity · Respect · Accuracy · Focus · Time"], why:"Mission 04: CRAFT in, VERIFY out."},
          {q:"What is a BATNA?", o:["Your Best Alternative To a Negotiated Agreement","The best agreed target number","A bonus for agreeing quickly"], why:"Mission 05. Know your BATNA before you sit down: it is your power."},
          {q:"What does the “A” in LAST stand for?", o:["Apologise","Answer every question immediately","Argue the facts"], why:"Mission 06: Listen · Apologise · Solve · Thank. Empathy before facts."},
          {q:"Which belongs in a holding statement?", o:["The next update time","The likely cause","An estimate of the delay"], why:"Mission 06: facts, people, actions, care, next update. Never cause, blame or estimates."},
          {q:"What does the “N” in SBI-N add?", o:["A Next step: a question, then agreement","A Negative judgement","A Note for HR"], why:"Mission 07: Situation, Behaviour, Impact, Next."},
          {q:"What does PREP stand for?", o:["Point · Reason · Example · Point again","Prepare · Rehearse · Explain · Present","Problem · Result · Evidence · Price"], why:"Mission 08: answer questions in under 40 seconds with PREP."},
          {q:"In a site chat, the client writes “OK go ahead” about a design change. Is that an approval?", o:["No. Chat is never an approval: get it through the formal channel (RFI, CDE or letter)","Yes, any written message is an approval","Yes, if it has a thumbs-up"], why:"Rule 5: choose the channel. Chat is never an approval."}
        ]}
      ]
    }
  ]
};
