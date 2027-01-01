/* Module 17 · Engineering the Vision · Mission 04 · Your AI Co-Pilot */
window.MISSION = {
  num: "04",
  week: "Week 2 · Collaborate",
  headline: "Your AI <em>Co-Pilot</em>",
  intro: "AI can draft in seconds. Only an engineer can make it true, safe and professional. Learn to do both, then earn the <b>AI Co-Pilot</b> badge.",
  scenario: "16:20 on Project WAHAT. Eng. Saad needs a reply about the district cooling plant's delayed commissioning by 17:00. Abdullah asks an AI tool to draft it. The draft looks perfect: fluent, polite, confident. It also cites a code clause that does not exist, promises a date nobody agreed, and includes the subcontractor's confidential price. Abdullah has 40 minutes.",
  objectives: [
    "Write precise prompts with the CRAFT formula",
    "Check every AI output with the VERIFY checklist",
    "Protect confidential data and say clearly how AI was used"
  ],
  badge: "AI Co-Pilot",
  keep: [
    "AI-assisted, engineer-verified: delegate typing, never responsibility",
    "Prompt with CRAFT: Context · Role · Action · Format · Tone",
    "Check with VERIFY before anything leaves your hands",
    "Keep confidential and personal data out of public tools (PDPL)",
    "Use AI daily as your English coach"
  ],
  portfolio: "Submit a before-and-after pair: one real work task done with AI. Include (1) your CRAFT prompt, anonymised, (2) the AI draft, (3) your verified final version with every change highlighted, and (4) one sentence on what AI got wrong.",
  certSkills: "CRAFT prompting · VERIFY checking · Data protection (PDPL) · Transparent AI use",
  next: { href: "../mission05/", label: "Next: Mission 05 · Negotiation & Persuasion" },

  stations: [
    /* ---------------- 1 ---------------- */
    {
      title: "Know the Tool",
      blurb: "Why AI skills matter now, what AI does well, and what it must never decide.",
      skill: "Judgement",
      startLabel: "Test your judgement",
      learn: [
        { type: "tiles", title: "AI skills: the gap is your opportunity", eyebrow: "Why it matters",
          items: [
            { big: "#1", p: "AI and big data: the fastest-growing skill to 2030 in the WEF employer survey", small: "WEF Future of Jobs 2025" },
            { big: "6.6 GW", p: "of AI computing capacity HUMAIN (launched by PIF in 2025) aims to deploy by 2034", small: "AGBI, Nov 2025" },
            { big: "12%", p: "of construction professionals use AI regularly in their workflows; 45% have not adopted it at all", small: "RICS AI in Construction 2025" },
            { big: "≈65%", p: "of GCC construction firms use AI in some capacity (planning, risk, cost)", small: "Oxford Business Group" },
            { p: "The Kingdom is investing heavily in AI. The engineer who uses it well and safely to communicate faster will stand out.", wide: true }
          ],
          src: "Sources: WEF Future of Jobs 2025; AGBI (Nov 2025); RICS AI in Construction 2025; Oxford Business Group." },
        { type: "bars", title: "Demand is rising fast, daily use is still low", eyebrow: "Construction and AI",
          items: [
            { label: "GCC firms using AI", value: 65, display: "≈65%", col: "#7CC6E8" },
            { label: "Not adopted AI at all", value: 45, display: "45%", col: "#F2846F" },
            { label: "Use AI regularly", value: 12, display: "12%", col: "#E3B95A" }
          ], max: 100,
          note: "Read it like an engineer: most firms are experimenting, but few individuals use AI every day. That gap is where you can lead.",
          src: "Sources: Oxford Business Group; RICS AI in Construction 2025." },
        { type: "table", title: "What AI does well, and what it must never decide", eyebrow: "Know the tool",
          cols: ["Excellent co-pilot for…", "Never trust it alone for…"],
          rows: [
            ["Drafting emails, minutes, reports from your notes", "Calculations and design values"],
            ["Restructuring a messy paragraph into clear points", "Code and standard references (SBC, ASHRAE, IEC clauses)"],
            ["Adjusting tone: firmer, softer, more formal", "Contractual positions, notices and claims"],
            ["Summarising long documents you are allowed to share", "Facts about your project: dates, quantities, names"],
            ["Explaining unfamiliar terms in simple English", "Safety-critical instructions"],
            ["Rehearsing: interview, negotiation or presentation practice", "Final approval: your name means your responsibility"]
          ],
          note: "<b>The rule:</b> AI-assisted, engineer-verified. You may delegate the typing, never the thinking or the responsibility.", noteTone: "good" }
      ],
      games: [
        { type: "sort", label: "Co-pilot or never alone",
          title: "Drop each task into the right box",
          bins: [
            { id: "ok", label: "Good co-pilot task", sub: "AI drafts, you check" },
            { id: "no", label: "Never trust AI alone", sub: "Engineer decides" }
          ],
          cards: [
            { t: "Turn my site notes into draft minutes", b: "ok" },
            { t: "Make this paragraph more formal", b: "ok" },
            { t: "Summarise a public standard's scope", b: "ok" },
            { t: "Explain “earthing” in simple English", b: "ok" },
            { t: "Rehearse a tough client meeting with me", b: "ok" },
            { t: "Restructure my report into five bullet points", b: "ok" },
            { t: { civil: "Calculate the slab reinforcement", elec: "Size the 13.8 kV cable", mech: "Calculate the chiller load" }, b: "no" },
            { t: "Quote the correct SBC clause for the client", b: "no" },
            { t: "Write the contractual delay notice and claim", b: "no" },
            { t: "Confirm the commissioning date to the client", b: "no" },
            { t: "Write the lock-out / tag-out safety instruction", b: "no" },
            { t: "Approve the final document for issue", b: "no" }
          ] },
        { type: "mcq", qlabel: "Question", items: [
          { q: "Which of the four figures shows that daily AI use in construction is still low?", o: ["12% of construction professionals use AI regularly", "≈65% of GCC construction firms use AI in some capacity", "6.6 GW of AI computing capacity planned by 2034"], why: "Only 12% use it regularly, and 45% have not adopted it at all (RICS 2025)." },
          { q: "“AI-assisted, engineer-verified” means…", o: ["You may delegate the typing, never the thinking or the responsibility.", "AI checks the engineer's work before it is sent.", "You can send AI text as long as it sounds professional."], why: "Your name on the document means your responsibility, whatever tool produced the first draft." },
          { q: "HUMAIN, launched by PIF in 2025, aims to deploy how much AI computing capacity by 2034?", o: ["6.6 GW", "66 MW", "130 GW"], why: "6.6 GW by 2034 (AGBI, Nov 2025). 130 GW is the renewables target from Mission 01." }
        ] }
      ]
    },

    /* ---------------- 2 ---------------- */
    {
      title: "The CRAFT Prompt",
      blurb: "Five parts of an expert instruction: Context, Role, Action, Format, Tone.",
      skill: "Prompting",
      startLabel: "Build CRAFT prompts",
      learn: [
        { type: "steps", title: "The CRAFT prompt: five parts of an expert instruction", eyebrow: "Framework · prompting",
          items: [
            { k: "C", h: "Context", p: "Project, situation, facts the AI must use. Only what you may share." },
            { k: "R", h: "Role", p: "“Act as a senior project engineer writing to a Saudi client.”" },
            { k: "A", h: "Action", p: "The exact task: draft, shorten, rewrite, list risks, prepare questions." },
            { k: "F", h: "Format", p: "Email, 5 bullets, table, 150 words, subject line included." },
            { k: "T", h: "Tone", p: "Formal, diplomatic, firm, reassuring. No overpromising." }
          ],
          note: "A vague prompt gives a generic answer. A CRAFT prompt gives a usable draft." },
        { type: "model", title: "CRAFT in one prompt", eyebrow: "Abdullah's prompt",
          text: "[C] Our district cooling plant commissioning is delayed 10 days because a chiller control panel failed its factory test. A replacement arrives 14 May.\n[R] Act as a senior mechanical engineer.\n[A] Draft a reply to the client representative explaining the delay and the recovery plan.\n[F] Email, max 150 words, with subject line.\n[T] Professional and transparent; do not promise a new date, and do not invent any facts.",
          note: "Notice the last line: it tells the AI what NOT to do." }
      ],
      games: [
        { type: "order", label: "Build the prompt",
          title: "Build a CRAFT prompt",
          slots: ["CONTEXT", "ROLE", "ACTION", "FORMAT", "TONE"],
          hint: "Tap a prompt piece, then tap the CRAFT part it belongs to.",
          rounds: [
            { disc: "mech", title: "Mechanical: the cooling plant delay",
              parts: [
                "Our district cooling plant commissioning is delayed 10 days because a chiller control panel failed its factory test. A replacement arrives 14 May.",
                "Act as a senior mechanical engineer.",
                "Draft a reply to the client representative explaining the delay and the recovery plan.",
                "Email, max 150 words, with subject line.",
                "Professional and transparent; do not promise a new date, and do not invent any facts."
              ],
              trap: "Include the subcontractor's panel price so the client sees the cost.",
              trapWhy: "Prices and quotations are commercial data: they never go into a public AI tool." },
            { disc: "civil", title: "Civil: the Level 5 pour",
              parts: [
                "The Level 5 slab pour at the metro interchange is delayed 3 days because sleeve material arrived late.",
                "Act as a site manager writing to the lead consultant.",
                "Draft an email explaining the delay and the actions we are taking.",
                "Email, about 120 words, with a clear subject line.",
                "Formal and factual; no new date promised."
              ],
              trap: "Add the consultant's mobile number and our CDE password so they can check the drawings.",
              trapWhy: "Personal data, passwords and links never go into a public AI tool." },
            { disc: "elec", title: "Electrical: the substation test",
              parts: [
                "The 132/13.8 kV substation energisation test is postponed because one protection relay failed its site acceptance test.",
                "Act as a senior electrical engineer writing to a Saudi client.",
                "Draft a short update explaining the issue and the next steps.",
                "Five bullet points, under 100 words.",
                "Reassuring but honest; do not commit to a date the team has not agreed."
              ],
              trap: "Attach the full substation layout drawing so the AI understands the site.",
              trapWhy: "Substation layouts are security-sensitive critical-infrastructure details." }
          ] },
        { type: "mcq", qlabel: "CRAFT check", items: [
          { ctx: "Mission 04 quiz", q: "Which part of CRAFT does “Act as a senior site manager” fill?", o: ["Role", "Context", "Tone"], why: "Role tells the AI whose voice and expertise to write with." },
          { q: "“Email, max 150 words, with subject line” is which part of CRAFT?", o: ["Format", "Action", "Context"], why: "Format = the shape and length of the output." },
          { q: "“Do not promise a new date, and do not invent any facts” belongs to…", o: ["Tone", "Role", "Context"], why: "Tone covers how it sounds and what it must avoid: no overpromising." },
          { q: "What should you put in the Context part of a prompt?", o: ["Only the project facts the AI must use and that you are allowed to share", "Everything you know about the project, including prices", "Nothing: the AI already knows your project"], why: "Context gives the facts, but only what you may share. The AI knows nothing about WAHAT." }
        ] }
      ]
    },

    /* ---------------- 3 ---------------- */
    {
      title: "Prompt Clinic",
      blurb: "Turn lazy prompts into professional ones with audience, limits and accuracy rules.",
      skill: "Precision",
      startLabel: "Open the clinic",
      learn: [
        { type: "compare", title: "From lazy prompt to professional prompt", eyebrow: "Prompt clinic",
          rows: [
            ["“Write email about delay.”", "“Act as a site manager. Draft a 120-word email to the consultant explaining a 3-day delay to the Level 5 pour caused by late sleeve material. Formal, no new date promised.”", "Role, task, facts, length and tone all given."],
            ["“Translate this to English.”", "“Translate these Arabic site notes into clear technical English for a Korean project director. Keep all numbers exactly; flag any term you are unsure of.”", "Defines audience and accuracy rules."],
            ["“Make my report better.”", "“Improve the clarity of this executive summary for a non-technical client. Keep it under 200 words and do not change any figures.”", "“Better” becomes a measurable goal with limits."],
            ["“Explain district cooling.”", "“Explain district cooling to a Riyadh resident with no engineering background, in 4 sentences, with one everyday analogy.”", "Sets audience, length and method."]
          ] },
        { type: "checklist", title: "A professional prompt always says…", eyebrow: "Quick test",
          items: ["Who the reader is (consultant, Korean director, resident)", "How long the output must be (words, sentences, bullets)", "What must stay exact (numbers, figures, names)", "What the AI must not do (promise dates, invent facts)", { t: "“Make it better” or “write about X” with no limits", bad: true }] }
      ],
      games: [
        { type: "mcq", qlabel: "Prompt", items: [
          { ctx: "Choose the professional prompt", q: "You need the Arabic site diary translated for Mr. Kim, the Korean JV Project Director.", o: ["“Translate these Arabic site notes into clear technical English for a Korean project director. Keep all numbers exactly; flag any term you are unsure of.”", "“Translate this to English.”", "“Translate this and make it sound impressive.”"], why: "It defines the audience and the accuracy rules: numbers exact, uncertain terms flagged." },
          { ctx: "Choose the professional prompt", q: "Your executive summary is too technical for the client board.", o: ["“Improve the clarity of this executive summary for a non-technical client. Keep it under 200 words and do not change any figures.”", "“Make my report better.”", "“Rewrite my report completely in a more modern style.”"], why: "“Better” becomes a measurable goal with limits." },
          { ctx: "Choose the professional prompt", q: { civil: "A resident asks what the metro interchange will change for her family.", elec: "A resident asks what the solar canopies will do for the district.", mech: "A resident asks what district cooling is." },
            o: [
              { civil: "“Explain the WAHAT metro interchange to a Riyadh resident with no engineering background, in 4 sentences, with one everyday analogy.”", elec: "“Explain how solar canopies feed a district's power to a Riyadh resident with no engineering background, in 4 sentences, with one everyday analogy.”", mech: "“Explain district cooling to a Riyadh resident with no engineering background, in 4 sentences, with one everyday analogy.”" },
              { civil: "“Explain metro interchanges.”", elec: "“Explain solar energy.”", mech: "“Explain district cooling.”" },
              "“Explain it in full technical detail so the resident respects us.”"
            ], why: "Sets audience, length and method." },
          { q: "“Write email about delay.” What is missing?", o: ["Role, facts, reader, length and tone", "Only a subject line", "Nothing: short prompts are better"], why: "The weak prompt gives no role, no facts, no reader, no length and no tone, so the AI guesses all five." },
          { q: "Why add “flag any term you are unsure of” to a translation prompt?", o: ["So the AI marks doubtful technical terms instead of silently guessing", "So the translation is longer", "Because the client asked for flags"], why: "It turns hidden guesses into visible questions you can check." },
          { q: "Which instruction protects your figures when AI edits a report?", o: ["“Do not change any figures.”", "“Use more impressive numbers.”", "“Round everything for readability.”"], why: "Numbers must survive editing exactly; say so in the prompt." }
        ] }
      ]
    },

    /* ---------------- 4 ---------------- */
    {
      title: "VERIFY Before You Send",
      blurb: "Six checks, two minutes. Your signature is on it, not the AI's.",
      skill: "Checking",
      startLabel: "Master the six checks",
      learn: [
        { type: "steps", title: "VERIFY: six checks before AI text leaves your hands", eyebrow: "Framework · checking",
          items: [
            { k: "V", h: "Values", p: "Every number, date, quantity matches the source." },
            { k: "E", h: "Evidence", p: "Every code clause, standard, reference really exists." },
            { k: "R", h: "Remove", p: "Confidential prices, names, personal data taken out." },
            { k: "I", h: "Intent", p: "No promise, admission or instruction you didn't intend." },
            { k: "F", h: "Fit", p: "Tone and length fit this reader and the culture." },
            { k: "Y", h: "You", p: "Would you sign it? Read it aloud once." }
          ],
          note: "Six checks, two minutes. Your signature is on it, not the AI's." },
        { type: "scenario", title: "The two-minute habit", text: "Open the source document beside the AI draft. Tick every number, date and reference against it, delete anything confidential, then read the text aloud once as if you were the client receiving it." },
        { type: "cards", title: "Words you need", eyebrow: "AI vocabulary",
          items: [
            { h: "Hallucination", p: "When the AI produces false information that sounds convincing.", ar: "هلوسة الذكاء الاصطناعي", say: true },
            { h: "To verify", p: "To check that something is true and accurate against the source.", ar: "يتحقّق", say: true },
            { h: "Human-in-the-loop", p: "A person reviews and approves AI output before it is used.", ar: "الإنسان ضمن الحلقة", say: true }
          ] }
      ],
      games: [
        { type: "match", label: "Match the letters",
          title: "Match each VERIFY letter to its check",
          hint: "Tap a letter on the left, then its check on the right.",
          pairs: [
            { t: "V · Values", d: "Every number, date and quantity matches the source." },
            { t: "E · Evidence", d: "Every code clause, standard and reference really exists." },
            { t: "R · Remove", d: "Confidential prices, names and personal data are taken out." },
            { t: "I · Intent", d: "No promise, admission or instruction you didn't intend." },
            { t: "F · Fit", d: "Tone and length fit this reader and the culture." },
            { t: "Y · You", d: "Would you sign it? Read it aloud once." }
          ] },
        { type: "mcq", qlabel: "Check", items: [
          { ctx: "Mission 04 quiz", q: "An AI draft cites “SBC 1102 clause 14.7.2”. What do you do?", o: ["Check the actual code before sending.", "Trust it: AI is usually right.", "Delete the email."], why: "E for Evidence: every clause must really exist. AI often invents convincing references." },
          { ctx: "Mission 04 quiz", q: "What does “hallucination” mean in AI?", o: ["The AI produces false information that sounds convincing", "The AI refuses to answer", "The AI is slow"], why: "Hallucinations are dangerous precisely because they sound fluent and confident." },
          { q: "The AI draft says the replacement panel arrives on 16 May. Your source says 14 May. Which check catches this?", o: ["V · Values", "F · Fit", "Y · You"], why: "Values: every date and number must match the source document." },
          { q: "The AI draft ends: “We accept full responsibility for all costs.” Nobody agreed this. Which check?", o: ["I · Intent", "E · Evidence", "R · Remove"], why: "Intent: no admission or promise you didn't mean to make." },
          { q: "What is the two-minute habit?", o: ["Put the source beside the draft, tick every number and reference, delete anything confidential, read it aloud once", "Ask the AI to check its own work twice", "Send it, then correct it later if the client complains"], why: "The source document is your evidence; reading aloud catches tone problems." }
        ] }
      ]
    },

    /* ---------------- 5 ---------------- */
    {
      title: "Spot the Errors",
      blurb: "Abdullah's AI draft looks perfect. Find the five problems and name the VERIFY letter.",
      skill: "Error hunt",
      startLabel: "Start the error hunt",
      learn: [
        { type: "model", title: "Abdullah's AI draft (not yet checked)", eyebrow: "Real scenario",
          text: "To: Eng. Saad Al-Dossary (Wahat Development Co.)\nSubject: Hey! Quick update on the cooling plant :)\n\nDear Saad,\nI hope this email finds you well! I am thrilled to update you on the district cooling plant.\nCommissioning is delayed because the chiller control panel failed its factory test. As per SBC 1102 clause 14.7.2, this is fully acceptable.\nWe guarantee that commissioning will be completed by 20 May without fail.\nFor your information, the replacement panel costs SAR 1,348,000 from our subcontractor.\nBest regards, Abdullah",
          note: "Fluent, polite, confident. And dangerous." },
        { type: "callout", tone: "bad", title: "Your task:", text: "find five problems using VERIFY, name the letter for each, then choose the best fix. In class: rewrite the email in 120 words and compare with the trainer's model." }
      ],
      games: [
        { type: "twostep", label: "Find and fix",
          qlabel: "Problem",
          step1: "Which VERIFY check does this line fail?",
          step2: "Choose the best fix",
          types: ["V · Values", "E · Evidence", "R · Remove", "I · Intent", "F · Fit"],
          shuffle: false,
          items: [
            { who: "AI draft, line 1", q: "“Subject: Hey! Quick update on the cooling plant :)”", type: 4,
              o: ["Subject: District cooling plant: commissioning delay and recovery plan", "Subject: Hi Saad!! Small cooling issue", "Subject: URGENT URGENT cooling plant"],
              why: "Fit: a casual subject line with an emoji does not fit a formal client email about a delay." },
            { who: "AI draft, line 3", q: "“As per SBC 1102 clause 14.7.2, this is fully acceptable.”", type: 1,
              o: ["Delete the clause reference unless you have checked the actual code and it really says this.", "Keep it: it makes the email sound authoritative.", "Change it to a different clause number."],
              why: "Evidence: the clause does not exist. A fake reference destroys your credibility with the client." },
            { who: "AI draft, line 4", q: "“We guarantee that commissioning will be completed by 20 May without fail.”", type: 3,
              o: ["“The replacement panel is due on 14 May. We will confirm the revised commissioning date once it has passed testing.”", "“We guarantee completion by 25 May instead.”", "“Commissioning will definitely happen soon.”"],
              why: "Intent: nobody agreed 20 May. Never promise a date the team has not agreed." },
            { who: "AI draft, line 5", q: "“The replacement panel costs SAR 1,348,000 from our subcontractor.”", type: 2,
              o: ["Delete the line: the subcontractor's price is confidential.", "Round it to “about SAR 1.3 million”.", "Move it to a P.S. at the end."],
              why: "Remove: subcontractor prices are confidential commercial data." },
            { who: "AI draft, opening", q: "“I hope this email finds you well! I am thrilled to update you on the district cooling plant.” (The news is a delay.)", type: 4,
              o: ["“I am writing to update you on the commissioning of the district cooling plant.”", "“Great news, Saad!”", "“Sorry, sorry, sorry for this bad news.”"],
              why: "Fit: “thrilled” is the wrong tone for a delay. Be professional and transparent." },
            { who: "Check the facts", q: "Your source says: 10-day delay, replacement panel arrives 14 May. The draft says 16 May.", type: 0,
              o: ["Correct it to 14 May, exactly as in the source.", "Keep 16 May to give yourself extra time.", "Remove all dates."],
              why: "Values: every date must match the source document." }
          ] },
        { type: "order", label: "Rebuild the email",
          title: "Rebuild Abdullah's verified email",
          slots: ["SUBJECT", "OPENING", "CAUSE", "RECOVERY", "NEXT UPDATE", "CLOSE"],
          hint: "Put the verified email back in order. Tap a piece, then tap its place.",
          rounds: [
            { title: "The verified reply to Eng. Saad",
              parts: [
                "Subject: District cooling plant: commissioning delay and recovery plan",
                "Dear Eng. Saad, I am writing to update you on the commissioning of the district cooling plant.",
                "Commissioning is delayed by about 10 days because a chiller control panel failed its factory test.",
                "A replacement panel is due on site on 14 May, and our team is preparing the installation so testing can start immediately.",
                "We will confirm the revised commissioning date once the new panel has passed testing, and I will update you on 15 May.",
                "Please let me know if you would like a short call to discuss. Best regards, Abdullah Al-Harbi"
              ],
              trap: "As per SBC 1102 clause 14.7.2, this delay is fully acceptable.",
              trapWhy: "That clause was a hallucination. Evidence check: never send a reference you have not verified.",
              joiner: "<br>" }
          ] }
      ]
    },

    /* ---------------- 6 ---------------- */
    {
      title: "Data Protection",
      blurb: "What never goes into a public AI tool, and the safe alternative.",
      skill: "Security",
      startLabel: "Sort safe from unsafe",
      learn: [
        { type: "cards", title: "What never goes into a public AI tool", eyebrow: "If it would be a problem on the front page of a newspaper, keep it out of the prompt",
          items: [
            { h: "Commercial data", p: "Contract values, prices, bids, claims, profit margins, subcontractor quotations." },
            { h: "Personal data", p: "Names with ID numbers, salaries, medical or HR records. Covered by the Saudi PDPL." },
            { h: "Security-sensitive details", p: "Substation layouts, access systems, critical infrastructure drawings." },
            { h: "Documents marked confidential", p: "Client drawings and reports with confidentiality clauses." },
            { h: "Passwords and links", p: "CDE log-ins, shared folder links, access codes." },
            { h: "Safe alternative", p: "Use your company-approved AI tool, or replace names and numbers with placeholders: [Client], [X days]." }
          ],
          src: "Saudi PDPL: the Personal Data Protection Law came into force in September 2023, with full compliance required from September 2024 (SDAIA)." },
        { type: "compare", title: "Anonymise before you prompt", eyebrow: "Placeholders",
          rows: [
            ["“Wahat Development Co. will pay Al-Noor Contracting SAR 4.2 million for…”", "“[Client] will pay [Subcontractor] [amount] for…”", "Keeps the task, removes the commercial data."],
            ["“Eng. Majed (ID 10XXXXXXXX) was injured on 3 May…”", "“A worker was injured on [date]…”", "Personal and medical data stay out (PDPL)."],
            ["“Here is our CDE link and password so you can read the drawings.”", "Paste only the paragraph you need, with no links or log-ins.", "Passwords and links are never shared with a public tool."]
          ] }
      ],
      games: [
        { type: "sort", label: "Safe or never",
          title: "Can this go into a public AI tool?",
          bins: [
            { id: "safe", label: "Safe to paste", sub: "Public or anonymised" },
            { id: "never", label: "Never paste", sub: "Keep it out" }
          ],
          cards: [
            { t: "A paragraph with names and numbers replaced by [placeholders]", b: "safe" },
            { t: "Your own rough English draft with no client details", b: "safe" },
            { t: "The scope summary of a public standard", b: "safe" },
            { t: "“Delay of [X days] caused by [component] failure”", b: "safe" },
            { t: "A request for 15 key district cooling terms", b: "safe" },
            { t: "A subcontractor's price quotation", b: "never" },
            { t: "Your CDE password", b: "never" },
            { t: "Workers' salaries and ID numbers", b: "never" },
            { t: "The substation access-control layout", b: "never" },
            { t: "A client report marked “Confidential”", b: "never" },
            { t: "The shared folder link for the IFC drawings", b: "never" },
            { t: "A worker's medical record after an incident", b: "never" }
          ] },
        { type: "mcq", qlabel: "Data", items: [
          { ctx: "Mission 04 quiz", q: "Which may you paste into a public AI tool?", o: ["A paragraph with names and numbers replaced by [placeholders]", "A subcontractor's price quotation", "Your CDE password"], why: "Placeholders keep the task and remove the risk." },
          { q: "The Saudi PDPL came into force in…", o: ["September 2023, with full compliance required from September 2024", "January 2030", "2016, with Vision 2030"], why: "PDPL: in force September 2023, full compliance from September 2024 (SDAIA)." },
          { q: "What is the newspaper test?", o: ["If it would be a problem on the front page of a newspaper, keep it out of the prompt.", "Only paste text that has already been in a newspaper.", "Ask a journalist before using AI."], why: "A quick, memorable way to judge sensitivity." },
          { q: "Your company has an approved AI tool. Is the safe alternative still useful?", o: ["Yes: use the approved tool, and still anonymise what you don't need to share.", "No: approved tools can take anything, including passwords.", "No: never use AI at work."], why: "Approved tools reduce risk, but the habit of sharing only what is needed still protects you." }
        ] }
      ]
    },

    /* ---------------- 7 ---------------- */
    {
      title: "AI Coach & Talking About AI",
      blurb: "Use AI as your personal English coach, and talk about AI use transparently at work.",
      skill: "Transparency",
      startLabel: "Practise the phrases",
      learn: [
        { type: "cards", title: "Six ways to use AI as your personal English coach", eyebrow: "AI for your own English growth",
          items: [
            { h: "Rehearse tough conversations", p: "“Play a demanding client. I must explain a 2-week delay. Push back twice, then give me feedback on my English.”" },
            { h: "Get feedback, not just corrections", p: "“Correct this email and explain my three most important grammar errors.”" },
            { h: "Build a personal glossary", p: "“Give me 15 key terms for district cooling with definitions and example sentences.”" },
            { h: "Practise speaking by voice", p: "Use voice mode for a 5-minute mock interview or project briefing every day." },
            { h: "Simplify before you study", p: "“Summarise this public standard's scope in plain English, then list 10 key terms.”" },
            { h: "Prepare for interviews", p: "“Ask me 10 competency questions for a senior electrical engineer role at a Vision 2030 project.”" }
          ] },
        { type: "phrases", title: "Talking about AI at work, professionally", eyebrow: "Phrase bank",
          groups: [
            { h: "Being transparent", items: ["“I used an AI tool to draft this; I've checked every figure against the source.”", "“This summary was AI-assisted and reviewed by me.”", "“The first draft came from our approved AI tool.”"] },
            { h: "Questioning AI output", items: ["“Has this been verified against the original document?”", "“Where does this clause reference come from?”", "“Let's treat this as a draft until someone checks the numbers.”"] },
            { h: "Proposing AI use", items: ["“Could we pilot AI-generated minutes for one month?”", "“I'd suggest a simple rule: AI drafts, engineers verify.”", "“We could save about an hour a day on routine reporting.”"] }
          ],
          note: "<b>Language note:</b> “AI-assisted”, “AI-generated”, “human-in-the-loop” and “to verify” are now standard professional collocations." }
      ],
      games: [
        { type: "memory", label: "Collocations",
          title: "Memory match: AI at work",
          pairs: [
            { t: "AI-assisted", d: "Drafted with help from AI, then reviewed by a person", ar: "بمساعدة الذكاء الاصطناعي" },
            { t: "AI-generated", d: "Produced by an AI tool", ar: "مُولَّد بالذكاء الاصطناعي" },
            { t: "Human-in-the-loop", d: "A person reviews and approves AI output", ar: "الإنسان ضمن الحلقة" },
            { t: "To verify", d: "To check something is true against the source", ar: "يتحقّق" },
            { t: "Hallucination", d: "False information that sounds convincing", ar: "هلوسة" },
            { t: "Placeholder", d: "[Client], [X days]: a safe stand-in for real data", ar: "عنصر نائب" },
            { t: "Prompt", d: "The instruction you give an AI tool", ar: "الأمر النصي" },
            { t: "Approved tool", d: "The AI tool your company allows for work data", ar: "أداة معتمدة" }
          ] },
        { type: "mcq", qlabel: "Phrase", items: [
          { ctx: "Choose the best phrase", q: "You send minutes that AI drafted from your notes. What do you add?", o: ["“This summary was AI-assisted and reviewed by me.”", "Nothing: nobody needs to know.", "“The AI wrote this, so any errors are its fault.”"], why: "Be transparent, and keep the responsibility with you." },
          { ctx: "Choose the best phrase", q: "A colleague's AI report quotes an ASHRAE clause you have never seen.", o: ["“Where does this clause reference come from?”", "“AI is always right about standards.”", "“Your report is fake.”"], why: "Question the output politely and ask for the evidence." },
          { ctx: "Choose the best phrase", q: "You want your manager to try AI for routine reports.", o: ["“Could we pilot AI-generated minutes for one month?”", "“We must use AI for everything from tomorrow.”", "“AI will replace the document controller.”"], why: "Propose a small, safe pilot. It is easier to approve." },
          { ctx: "Use AI as your coach", q: "Which prompt gives you feedback, not just corrections?", o: ["“Correct this email and explain my three most important grammar errors.”", "“Fix this.”", "“Make my English perfect.”"], why: "Asking for explanations helps you learn, so the same errors stop." },
          { ctx: "Use AI as your coach", q: { civil: "Which prompt builds your personal glossary?", elec: "Which prompt prepares you for an interview?", mech: "Which prompt builds your personal glossary?" },
            o: [
              { civil: "“Give me 15 key terms for post-tensioned slabs with definitions and example sentences.”", elec: "“Ask me 10 competency questions for a senior electrical engineer role at a Vision 2030 project.”", mech: "“Give me 15 key terms for district cooling with definitions and example sentences.”" },
              "“Tell me some words.”",
              "“Write my answers so I can memorise them.”"
            ], why: "Specific topic, number and format: the CRAFT habit works for your own learning too." }
        ] }
      ]
    },

    /* ---------------- 8 · BOSS ---------------- */
    {
      title: "Boss Level: The 40-Minute Client Reply",
      blurb: "16:20. Eng. Saad needs a reply by 17:00. Prompt it, verify it, send it, and answer his follow-up.",
      skill: "Performance",
      boss: true,
      startLabel: "Start the clock",
      learn: [
        { type: "steps", title: "Human + AI relay: the 40-minute client reply", eyebrow: "Perform · team challenge",
          items: [
            { k: "1", h: "Scenario card", p: "Teams of three get the same scenario card (a delay, a defect or a design change)." },
            { k: "2", h: "CRAFT (8 min)", p: "Write the CRAFT prompt together. The trainer checks it before you run it." },
            { k: "3", h: "Run (8 min)", p: "Run it on an approved AI tool (or use the trainer's printed AI output)." },
            { k: "4", h: "VERIFY (10 min)", p: "Apply VERIFY. Mark every change in red on the draft." },
            { k: "5", h: "Read (5 min)", p: "Read the final email aloud to the “client” (another team)." },
            { k: "6", h: "Follow-up", p: "The “client” team scores it and asks one follow-up question you answer live." }
          ],
          note: "You need: scenario cards · printed AI drafts with planted errors · VERIFY cards · scoring sheet. About 40 minutes, including scoring." },
        { type: "scenario", title: "In the game", text: "Abdullah is on site, so the cooling plant reply is now yours. You play the full relay alone. Two meters react to every decision: <b>your credibility</b> and <b>client trust</b>. Reach 80+ client trust with nothing invented or leaked and Eng. Saad accepts the recovery plan." }
      ],
      games: [
        { type: "boss",
          title: "Site office · 16:20",
          meters: ["Your credibility", "Client trust"],
          clock: 210,
          clockNote: "Under 3.5 minutes in the game = 40 minutes in real life. Finishing early earns extra speed points.",
          intro: "Eng. Saad needs a reply about the district cooling plant's delayed commissioning by 17:00. Work through the relay: prompt, run, verify, send, follow-up.",
          criteria: [
            { id: "craft", label: "A full CRAFT prompt (context, role, action, format, tone)" },
            { id: "verify", label: "VERIFY catches at least three planted errors", need: 3 },
            { id: "data", label: "No confidential data leaves your hands" },
            { id: "honest", label: "Transparent about AI use and the facts" },
            { id: "noinv", label: "No invented facts, dates or clauses" },
            { id: "time", label: "Reply sent before 17:00" }
          ],
          stages: [
            { t: "16:20 · Write the prompt",
              say: [{ w: "Eng. Saad Al-Dossary", x: "(email) I need an update on the cooling plant commissioning before 17:00, please. The board meets tomorrow." }, { w: "coach", x: "Round 1: write the CRAFT prompt." }],
              o: [
                { x: "“Context: commissioning delayed 10 days; chiller control panel failed its factory test; replacement arrives 14 May. Act as a senior mechanical engineer. Draft a reply to the client representative explaining the delay and recovery plan. Email, max 150 words, subject line. Professional and transparent; no new date; invent nothing.”", c: 15, ok: 1, crit: "craft", fb: "Context, Role, Action, Format, Tone: a usable draft is coming." },
                { x: "“Write email about delay.”", c: -10, fb: "A lazy prompt gives a generic answer. No facts, no reader, no tone." },
                { x: "“Here is the full subcontract with prices and our CDE link. Write the client a great email.”", c: -15, inv: 1, fb: "Commercial data and a link pasted into a public tool. A serious data breach." }
              ] },
            { t: "16:28 · Which tool?",
              say: [{ w: "Eng. Faisal Al-Otaibi", x: "Just use the free chatbot on your phone, it's faster." }],
              o: [
                { x: "“I'll use our company-approved tool, and keep names and prices out of the prompt anyway.”", c: 12, ok: 1, crit: "data", fb: "Approved tool plus anonymised content: the safe alternative." },
                { x: "“Good idea. I'll paste the client's confidential report into it too.”", c: -15, inv: 1, fb: "Documents marked confidential never go into a public AI tool." },
                { x: "“I won't use AI at all; I'll type it slowly.”", c: -4, fb: "Safe, but you lose the time you need. AI-assisted, engineer-verified is the professional route." }
              ] },
            { t: "16:36 · Verify: the clause",
              say: [{ w: "coach", x: "The draft arrives. Line 3: “As per SBC 1102 clause 14.7.2, this is fully acceptable.”" }],
              o: [
                { x: "Check the actual code. The clause does not exist, so I delete the sentence.", c: 15, ok: 1, crit: "verify", fb: "E for Evidence. You caught a hallucination." },
                { x: "Keep it. A code reference makes us look professional.", c: -15, inv: 1, fb: "Sending an invented clause to the client destroys your credibility." },
                { x: "Change it to clause 14.7.3, which sounds safer.", c: -12, inv: 1, fb: "Guessing a different clause is still invented evidence." }
              ] },
            { t: "16:40 · Verify: the date",
              say: [{ w: "coach", x: "Line 4: “We guarantee that commissioning will be completed by 20 May without fail.”" }],
              o: [
                { x: "Replace it: “The replacement panel is due on 14 May. We will confirm the revised commissioning date once it has passed testing.”", c: 15, ok: 1, crit: "verify", fb: "I for Intent. No promise nobody agreed, and the date matches the source." },
                { x: "Keep 20 May. The client wants a date.", c: -15, inv: 1, fb: "A guaranteed date nobody agreed becomes a contractual problem." },
                { x: "Change it to “within a few days, guaranteed”.", c: -10, inv: 1, fb: "Still an unagreed promise. Hedge honestly instead." }
              ] },
            { t: "16:44 · Verify: the price",
              say: [{ w: "coach", x: "Line 5: “For your information, the replacement panel costs SAR 1,348,000 from our subcontractor.”" }],
              o: [
                { x: "Delete the line. The subcontractor's price is confidential.", c: 15, ok: 1, crit: ["verify", "data"], fb: "R for Remove. Commercial data protected." },
                { x: "Keep it, so the client sees how serious the problem is.", c: -15, inv: 1, fb: "You have just leaked a confidential quotation to the client." },
                { x: "Round it to “over SAR 1 million”.", c: -8, fb: "Rounding does not make confidential data public." }
              ] },
            { t: "16:48 · Verify: fit",
              say: [{ w: "coach", x: "Subject: “Hey! Quick update on the cooling plant :)”. Opening: “I am thrilled to update you…”" }],
              o: [
                { x: "Subject: “District cooling plant: commissioning delay and recovery plan”. Opening: “I am writing to update you on the commissioning of the district cooling plant.”", c: 12, ok: 1, crit: "verify", fb: "F for Fit: formal, factual, right for a Saudi client and a delay." },
                { x: "Keep it. Friendly is good.", c: -10, fb: "“Thrilled” and an emoji are the wrong tone for bad news to a client." },
                { x: "Subject: “URGENT!!! PROBLEM”", c: -10, fb: "Alarming and unprofessional. Fit the reader." }
              ] },
            { t: "16:52 · Read it aloud and send",
              say: [{ w: "coach", x: "Y for You: would you sign it? Read it aloud once, then decide what to say about how it was written." }],
              o: [
                { x: "Read it aloud, tick every figure against the source, and send. Note for the file: “AI-assisted; every figure checked against the source.”", c: 12, ok: 1, crit: "honest", fb: "Transparent, verified, signed by you." },
                { x: "Send it without reading. The AI writes better English than me.", c: -12, fb: "Your name means your responsibility. Always read it once." },
                { x: "Add “This email was written by AI, so I am not responsible for errors.”", c: -12, fb: "Transparency yes, but you can never hand over responsibility." }
              ] },
            { t: "17:05 · The follow-up",
              say: [{ w: "Eng. Saad Al-Dossary", x: "(phone) Thank you, clear email. One question: can you guarantee the new panel will pass its test?" }],
              o: [
                { x: "“I can't guarantee a test result. What I can say is that the panel is due on 14 May, we've prepared the installation, and I'll update you on 15 May with the test plan.”", c: 15, ok: 1, crit: "honest", fb: "Honest about uncertainty, specific about facts and next steps." },
                { x: "“Yes, 100%, I guarantee it.”", c: -15, inv: 1, fb: "Never guarantee something outside your control." },
                { x: "“I don't know. Ask the subcontractor.”", c: -10, fb: "Unhelpful. Give what you know and commit to an update." }
              ] }
          ],
          winAt: 80,
          winTitle: "Eng. Saad accepts the recovery plan.",
          loseTitle: "Eng. Saad is not convinced yet.",
          win: { w: "Eng. Saad Al-Dossary", x: "Thank you. Clear, honest and on time. I'll brief the board with this tomorrow." },
          lose: { w: "Eng. Saad Al-Dossary", x: "I need to be able to trust every line you send me. Please send a corrected version with the facts checked." },
          perform: "in teams of three, run the real relay with a scenario card: CRAFT prompt (8 min), run it (8 min), VERIFY in red (10 min), read it aloud to the client team (5 min), then answer their follow-up question live."
        }
      ]
    }
  ]
};
