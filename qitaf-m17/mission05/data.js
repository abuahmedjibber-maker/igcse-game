/* Module 17 · Mission 05 · Negotiation & Persuasion · Deal Maker */
(function(){
/* Procurement deal used by the electrical and mechanical boss levels (fictional figures, from the deck's role-play cards) */
function deal(p){
  return [
    {t:"Open",say:[{w:p.who,x:"Welcome to our factory. I hope you had a good drive from Riyadh."},{w:"coach",x:"Stage 2: Open. Build rapport, agree the agenda, state the shared goal."}],
     o:[{x:"“Thank you, it's good to see the production line. We share the same goal: "+p.item+" that arrive on time and are made in the Kingdom. Today I'd like to cover price, delivery, warranty and training, and leave with a written summary.”",c:12,ok:1,fb:"Rapport, a shared goal and a clear four-point agenda."},
        {x:"“Let's be quick. What is your best price?”",c:-8,fb:"You jumped straight to stage 4. That is where engineers lose value."},
        {x:"“Your prices are always too high, so I hope you are ready to be reasonable today.”",c:-12,fb:"Hard on the person. Be soft on people and hard on the issue."}]},
    {t:"Explore",say:[{w:p.who,x:"Let's talk numbers. Our price is "+p.open+" per "+p.unit+"."},{w:"coach",x:"That is an anchor. Explore interests before you discuss numbers."}],
     o:[{x:"“Before we get to numbers, could I understand what matters most to you on this order: volume, cash flow, or future references?”",c:15,ok:1,crit:"interests",fb:"A question about interests. Interests open more solutions than positions."},
        {x:"“We can pay "+p.low+". That's it.”",c:-8,fb:"A counter-anchor with no exploration. You learned nothing about their interests."},
        {x:"“"+p.open+" is fine.”",c:-15,fb:"You accepted the anchor, far above your walk-away point."}]},
    {t:"The anchor",say:[{w:p.who,x:"Cash flow matters to us, and a reference for giga-projects would help us a lot. But "+p.open+" is a fair price."}],
     o:[{x:"“Thank you, that helps. "+p.open+" is well above the benchmarks we have. Could you walk me through the cost breakdown?”",c:15,ok:1,fb:"Objective criteria: benchmarks and a cost breakdown, not feelings."},
        {x:"“That is a crazy price.”",c:-10,fb:"Emotional, not objective. Ask how they arrived at the price."},
        {x:"“Another Saudi supplier offered us "+p.low+" yesterday.”",c:-15,inv:1,fb:"An invented offer. If they check, your credibility is gone. Your real BATNA is "+p.batna+"."}]},
    {t:"Bargain: trade 1",say:[{w:p.who,x:"We could come down to "+p.mid+"."}],
     o:[{x:"“If you can deliver by "+p.early+" and include a 5-year warranty, we could offer 20% advance payment.”",c:15,ok:1,crit:"trade",fb:"A conditional trade: “If you…, we could…”. Every give has a get."},
        {x:"“OK, "+p.mid+". Deal.”",c:-10,fb:"You closed too early and gained nothing on delivery, warranty or training."},
        {x:"“This is our final price: "+p.low+". Take it or leave it.”",c:-12,fb:"Take-it-or-leave-it closes the door and is below their walk-away."}]},
    {t:"Nibbling",say:[{w:p.who,x:"One small thing: training for your technicians would be extra."}],
     o:[{x:"“Happy to look at that. If training for "+p.trainees+" Saudi technicians is included, we could provide a reference letter on completion.”",c:15,ok:1,crit:"trade",fb:"You answered a nibble with a trade, using something they value: the reference letter."},
        {x:"“Fine, we'll pay for it separately.”",c:-8,fb:"A free concession. Never give without getting."},
        {x:"“Then there is no deal.”",c:-10,fb:"Overreaction to a small request. Trade instead."}]},
    {t:"Deadline pressure",say:[{w:p.who,x:"I need an answer now. If you leave without signing, the price goes back to "+p.open+"."}],
     o:[{x:"“I understand the urgency. I need until 14:00 to confirm with my director.”",c:12,ok:1,fb:"Calm, with a clear time limit. You did not let pressure decide for you."},
        {x:"“OK, OK, we accept everything.”",c:-12,fb:"Pressure made the decision, not your preparation."},
        {x:"“You are trying to trick us.”",c:-10,fb:"Name the tactic to yourself, not to them. Respond with a technique."}]},
    {t:"Close",say:[{w:p.who,x:"Final offer: "+p.final+" per "+p.unit+", with the 5-year warranty, training and delivery by "+p.early+", if you pay 20% in advance and give us the reference letter."}],
     o:[{x:"“That works for us, subject to our director's approval. Let me confirm the four terms.”",c:15,ok:1,crit:"zopa",fb:p.final+" is inside the ZOPA and close to your target, with value gained on delivery, warranty and training."},
        {x:"“We'll walk away and import instead.”",c:-12,fb:"Your BATNA ("+p.batna+") is worse than this offer. Use the BATNA only when there is no overlap."},
        {x:"“We accept, and we'll also pay "+p.over+" to keep you happy.”",c:-15,fb:"Above your walk-away point. Never pay more than your limit."}]},
    {t:"Written summary",say:[{w:p.who,x:"Good. So we have a deal?"}],
     o:[{x:"“So, to summarise: "+p.qty+" at "+p.final+" each, delivery by "+p.early+", a 5-year warranty and training for "+p.trainees+" technicians; 20% advance and a reference letter on completion. I'll send a written summary today. Could you confirm by Thursday?”",c:15,ok:1,crit:"summary",fb:"All four terms plus their conditions, confirmed in writing."},
        {x:"“Yes. See you on site.”",c:-10,fb:"No summary, no written confirmation. Misunderstandings start here."},
        {x:"“Yes, we'll both remember what we agreed.”",c:-12,fb:"Memory is not a contract. Confirm in writing."}]}
  ];
}
const ELEC={who:"Mr. Fahad Al-Mutairi",item:"12 switchgear panels",qty:"12 panels",unit:"panel",open:"SAR 440k",low:"SAR 300k",mid:"SAR 400k",final:"SAR 375k",over:"SAR 420k",early:"15 February",trainees:"6",batna:"imported panels at SAR 340k, arriving three months later"};
const MECH={who:"Mr. Fahad Al-Mutairi",item:"18 air-handling units",qty:"18 units",unit:"unit",open:"SAR 125k",low:"SAR 80k",mid:"SAR 112k",final:"SAR 101k",over:"SAR 118k",early:"15 February",trainees:"4",batna:"imported units at SAR 92k, arriving three months later"};

/* Zip three parallel stage lists into one list of per-discipline values (same structure, same correct option) */
function zip3(a,b,c){return a.map((x,i)=>({civil:x,elec:b[i],mech:c[i]}))}
function merge(C,E,X){
  const d=(a,b,c)=>({civil:a,elec:b,mech:c});
  return C.map((cs,i)=>{const es=E[i],xs=X[i];
    const n=Math.max(cs.say.length,es.say.length);
    const say=[];for(let k=0;k<n;k++){const a=cs.say[k]||cs.say[cs.say.length-1],b=es.say[k]||es.say[es.say.length-1],c=xs.say[k]||xs.say[xs.say.length-1];say.push({w:d(a.w,b.w,c.w),x:d(a.x,b.x,c.x)})}
    return {t:d(cs.t,es.t,xs.t),say:say,o:cs.o.map((o,j)=>({x:d(o.x,es.o[j].x,xs.o[j].x),c:d(o.c,es.o[j].c,xs.o[j].c),ok:o.ok?1:0,inv:d(o.inv?1:0,es.o[j].inv?1:0,xs.o[j].inv?1:0),crit:o.crit,fb:d(o.fb,es.o[j].fb,xs.o[j].fb)}))};
  });
}
const CIVIL_BOSS=[
  {t:"Open",say:[{w:"Eng. Saad Al-Dossary",x:"Faisal, I'll be honest. My board will not accept a 45-day delay before Expo."},{w:"coach",x:"Separate the people from the problem. Empathy first."}],
   o:[{x:"“I understand completely, and we share that priority. Let's look at the rock problem together.”",c:12,ok:1,fb:"Soft on the person, hard on the issue."},
      {x:"“It's not our fault. The rock is the problem, not us.”",c:-10,fb:"Blame closes the conversation. Use objective criteria instead."},
      {x:"“Then your board will have to accept it.”",c:-12,fb:"A position against a position. Nobody moves."}]},
  {t:"Explore interests",say:[{w:"Eng. Saad Al-Dossary",x:"So what are you proposing?"}],
   o:[{x:"“Could I ask first what matters most to the board: the overall opening date, or the date of each section?”",c:15,ok:1,crit:"interests",fb:"A question about interests before any numbers."},
      {x:"“We need 45 days. That's final.”",c:-10,fb:"A position, not an interest. You learned nothing."},
      {x:"“Why is your board always so difficult?”",c:-12,fb:"Hard on the people. Separate people from the problem."}]},
  {t:"Evidence",say:[{w:"Eng. Saad Al-Dossary",x:"The interchange must be operational for Expo testing in mid-2029. The rest is less critical."}],
   o:[{x:"“That helps. The boreholes show rock 8 m higher than the tender data, across 40% of the footprint. On that basis, we are requesting an extension under the contract.”",c:15,ok:1,fb:"Objective criteria: survey data and the contract, not “we feel”."},
      {x:"“The rock is very hard. Everybody on site knows it.”",c:-8,fb:"Vague. Use the geotechnical data."},
      {x:"“The rock is 20 m higher than the tender data everywhere.”",c:-15,inv:1,fb:"An exaggerated figure. If the client checks the report, your credibility is gone."}]},
  {t:"Options",say:[{w:"Eng. Saad Al-Dossary",x:"And what do you want from us?"}],
   o:[{x:"“We have two options. Option A: 45 days, no extra cost to you. Option B: 20 days, if we add a night shift and you share the acceleration cost 50/50.”",c:15,ok:1,crit:"trade",fb:"Two options, not one demand, and Option B is a conditional trade."},
      {x:"“We need 45 days and SAR 10 million extra.”",c:-12,fb:"One demand, no options for mutual gain."},
      {x:"“Whatever you think is best.”",c:-10,fb:"No preparation, no proposal. You gave away your position."}]},
  {t:"Bargain",say:[{w:"Eng. Saad Al-Dossary",x:"50/50 is too much. I could consider 30% from our side."}],
   o:[{x:"“If you can approve night-time working permits this month, we could accept 35%, and we would still protect the mid-2029 milestone.”",c:15,ok:1,crit:"trade",fb:"“If you…, we could…”: a concession linked to a get."},
      {x:"“OK, 30% is fine.”",c:-8,fb:"A concession for free. Every yes should be linked to an if."},
      {x:"“50/50 or nothing.”",c:-12,fb:"Take-it-or-leave-it. The door closes."}]},
  {t:"Pressure",say:[{w:"Eng. Saad Al-Dossary",x:"I'm seeing the board in an hour. Can you go lower, right now?"}],
   o:[{x:"“I understand the timing. 35% is what I can confirm within my authority. Anything lower I would need to take to our director, and I can come back to you by 14:00.”",c:12,ok:1,fb:"You showed your authority limit with a clear next step."},
      {x:"“Fine, the client can pay nothing.”",c:-15,fb:"Pressure made you give everything away."},
      {x:"“If you push us, we will stop work on the interchange.”",c:-15,fb:"A threat damages the relationship and is not a BATNA you control."}]},
  {t:"Close",say:[{w:"Eng. Saad Al-Dossary",x:"I'll take 35% and 20 days to the board."}],
   o:[{x:"“Thank you. Can we confirm: a 20-day extension, a 35% client share of the acceleration cost, and night permits approved this month, subject to board approval?”",c:15,ok:1,crit:"zopa",fb:"Agreement inside your limits, with every condition stated."},
      {x:"“Great. We'll start night shifts tonight, even without the permits.”",c:-15,fb:"Working without permits is a safety and contract risk. Never promise it."},
      {x:"“Fine. We'll see what happens.”",c:-8,fb:"No clear close. Summarise and confirm."}]},
  {t:"Written summary",say:[{w:"Eng. Saad Al-Dossary",x:"Send me the summary today."}],
   o:[{x:"“I'll send the written summary today: the 20 days, the 35% share, the permit condition and the mid-2029 milestone. Could you confirm by Thursday?”",c:15,ok:1,crit:"summary",fb:"All terms, conditions and a confirmation date in writing."},
      {x:"“No need to write it down. We trust each other.”",c:-10,fb:"Trust is good. A written summary protects both sides."},
      {x:"“I'll email you next month.”",c:-12,fb:"Too late. The board meets today."}]}
];

window.MISSION={
  num:"05",
  week:"Week 3 · Influence",
  headline:"Winning Without Losing the <em>Relationship</em>",
  intro:"Every extension of time, price and design change is a negotiation. Learn to get a good outcome and keep the trust, then win the <b>Deal Maker</b> badge.",
  scenario:"Excavation for the metro interchange hit unexpected hard rock across 40% of the footprint. The JV needs 45 more days and extra cost. Eng. Saad says the client “cannot accept any delay before Expo”. Meanwhile Noura must agree the price and delivery of locally made switchgear with a Saudi manufacturer.",
  objectives:["Prepare with interests, options, objective criteria and your BATNA","Use conditional, tentative language to trade without conceding","Persuade a client with credibility, evidence and benefit"],
  badge:"Deal Maker",
  keep:["Prepare interests, BATNA, walk-away and evidence before you meet","Separate people from the problem; be soft on people, hard on issues","Trade with “If you…, we could…”; never concede for free","Use tentative grammar with clear numbers","Persuade with credibility → evidence → benefit, at the right time"],
  portfolio:"Write the negotiation summary email after the switchgear role-play (or a real negotiation): all agreed terms, open points, conditions (“subject to…”) and next steps, in under 200 words, to be confirmed by the other party.",
  certSkills:"Principled negotiation · BATNA and ZOPA · Conditional trading · Persuasion with evidence",
  next:{href:"../mission06/",label:"Next: Mission 06 · When Engineering Meets the Public"},
  stations:[
  /* 1 */
  {title:"Four Rules From Harvard",skill:"Principles",blurb:"The method from “Getting to Yes”: people, interests, options and objective criteria.",
   learn:[
    {type:"scenario",title:"The scenario",text:"Hard rock across 40% of the interchange footprint. The JV needs 45 more days. Eng. Saad's position: “No delay before Expo.” How do you move from positions to a plan both sides can present to their management?"},
    {type:"cards",cols:2,title:"Principled negotiation: four rules",eyebrow:"Fisher & Ury, Getting to Yes",items:[
      {k:"RULE 1",h:"Separate the people from the problem",p:"Be soft on the person, hard on the issue. “Eng. Saad, I understand the Expo pressure on you. Let's look at the rock problem together.”"},
      {k:"RULE 2",h:"Focus on interests, not positions",p:"Position: “No delay.” Interest: “The interchange must open before Expo 2030.” Interests open more solutions."},
      {k:"RULE 3",h:"Invent options for mutual gain",p:"Extra shifts, re-sequencing, partial early handover, shared acceleration cost. Brainstorm before you decide."},
      {k:"RULE 4",h:"Insist on objective criteria",p:"Use the contract clause, the geotechnical report, productivity rates and market prices, not “we feel” or “you must”."}],
     src:"Source: Fisher, Ury & Patton, Getting to Yes. The most widely used negotiation method in professional life."},
    {type:"callout",tone:"good",title:"Plus your BATNA:",text:"the Best Alternative To a Negotiated Agreement. Know yours before you sit down: it is your power."}],
   games:[
    {type:"sort",title:"Which rule is this engineer using?",hint:"Tap a sentence, then tap the rule it shows.",bins:[{id:"p",label:"People vs problem",sub:"Rule 1"},{id:"i",label:"Interests",sub:"Rule 2"},{id:"o",label:"Options",sub:"Rule 3"},{id:"c",label:"Objective criteria",sub:"Rule 4"}],
     cards:[{t:"“I understand the Expo pressure on you.”",b:"p"},{t:"“Let's look at the rock problem together.”",b:"p"},
            {t:"“What matters most to the board: the opening date or each section's date?”",b:"i"},{t:"“Why is the March date so important for you?”",b:"i"},
            {t:"“We could add a night shift or re-sequence the works.”",b:"o"},{t:"“What about a partial early handover of the platform level?”",b:"o"},
            {t:"“Clause 8.4 of the contract covers unforeseen ground conditions.”",b:"c"},{t:"“The borehole data shows rock 8 m higher than the tender data.”",b:"c"}]},
    {type:"mcq",qlabel:"Position or interest",items:[
      {ctx:"Mission 05 quiz",q:"“No delay” is a position. Which is the underlying interest?",o:["The interchange must operate before Expo testing.","Saying no to the contractor.","Signing the contract."],why:"An interest is the reason behind the position. Interests open more solutions."},
      {q:"The supplier says: “We need 20% advance payment.” What is the most likely interest?",o:["Cash flow to buy raw materials","Winning the argument","Ending the meeting quickly"],why:"Ask “why” to find the interest. Cash flow can be met in several ways."},
      {q:"Which is the best way to be “soft on the person, hard on the issue”?",o:["“I understand your board's concern. The survey data still shows a 45-day impact.”","“Your board doesn't understand engineering.”","“OK, we'll forget the delay.”"],why:"Empathy for the person, firmness on the facts."},
      {q:"Which is an objective criterion?",o:["The geotechnical report and the contract clause","“We feel this is fair.”","“You must accept it.”"],why:"Objective criteria are independent of either side's will."},
      {q:"Why invent several options before deciding?",o:["More options create more chances of mutual gain","It confuses the other side","It delays the meeting"],why:"Brainstorm first, decide later. One demand creates one fight."}]}
   ]},
  /* 2 */
  {title:"BATNA and the Bargaining Zone",skill:"Preparation",blurb:"Read the ZOPA diagram, find the walk-away points and spot the anchor.",
   learn:[
    {type:"scale",title:"ZOPA: where an agreement is possible",eyebrow:"Switchgear price per panel, SAR thousands (fictional)",left:"SAR 300k",right:"SAR 460k",items:[
      {label:"340k · Your BATNA",pos:25,note:"Imported, 3 months later"},
      {label:"360k · Supplier walk-away",pos:37.5,note:"Supplier accepts ≥ 360k"},
      {label:"370k · Your target",pos:43.75,note:"Where Noura aims"},
      {label:"410k · Your walk-away",pos:68.75,note:"Noura can pay ≤ 410k"},
      {label:"440k · Opening anchor",pos:87.5,note:"Supplier opens high"}],
     note:"The ZOPA (Zone of Possible Agreement) is the overlap between the two walk-away points: SAR 360k–410k per panel."},
    {type:"tiles",title:"Read the diagram",items:[
      {big:"BATNA",p:"Walk-away points come from each side's BATNA."},
      {big:"360–410k",p:"ZOPA = the overlap where a deal is possible."},
      {big:"440k",p:"The supplier opens high: an anchor. Don't let it pull you up."},
      {big:"Value+",p:"Your goal: agree low in the ZOPA and gain value elsewhere: delivery, warranty, training.",wide:true},
      {big:"No overlap",p:"If there is no overlap: no deal. Use your BATNA."}]}],
   games:[
    {type:"mcq",qlabel:"Bargaining zone",items:[
      {ctx:"Mission 05 quiz",q:"What is a BATNA?",o:["Your best alternative if no agreement is reached","Your opening price","A type of contract clause"],why:"BATNA = Best Alternative To a Negotiated Agreement. It sets your walk-away point."},
      {q:"The supplier accepts ≥ 360k. Noura can pay ≤ 410k. What is the ZOPA?",o:["SAR 360k–410k","SAR 340k–440k","SAR 410k–440k"],why:"The ZOPA is the overlap of the two walk-away points."},
      {q:"The supplier opens at 440k. What is this called?",o:["An anchor","A BATNA","A walk-away point"],why:"An extreme first number designed to pull the deal towards it."},
      {q:"Where should Noura aim to agree?",o:["Low in the ZOPA, and gain value on delivery, warranty and training","At 440k to keep the supplier happy","Exactly at 410k"],why:"Agree low in the zone and trade for extra value elsewhere."},
      {q:"Your walk-away is 410k and the seller's minimum is 430k. What should you do?",o:["There is no overlap: no deal. Use your BATNA.","Pay 430k anyway","Keep negotiating forever"],why:"No overlap means no ZOPA. Your BATNA protects you."},
      {q:"Why is local content important in Noura's BATNA?",o:["The imported option is cheaper but arrives 3 months later and adds no local content","Imports are always better","Local content doesn't matter on WAHAT"],why:"BATNAs are judged on all terms: price, time and local content, not price alone."}]},
    {type:"memory",title:"Memory match: negotiation terms",pairs:[
      {t:"BATNA",d:"Best alternative if no agreement is reached",ar:"أفضل بديل للاتفاق"},
      {t:"ZOPA",d:"The zone where an agreement is possible",ar:"منطقة الاتفاق الممكن"},
      {t:"Anchor",d:"An extreme first offer that pulls the deal",ar:"الرقم المرجعي (المرساة)"},
      {t:"Walk-away point",d:"The worst deal you will still accept",ar:"نقطة الانسحاب"},
      {t:"Position",d:"What a side says it wants: “No delay.”",ar:"الموقف"},
      {t:"Interest",d:"Why a side wants it: open before Expo",ar:"المصلحة"},
      {t:"Objective criteria",d:"Contract, data and market prices, not feelings",ar:"المعايير الموضوعية"},
      {t:"Conditional trade",d:"“If you…, we could…”",ar:"المقايضة المشروطة"}]}
   ]},
  /* 3 */
  {title:"Five Stages of a Negotiation",skill:"Process",blurb:"Prepare, open, explore, bargain, close. Most engineers jump straight to stage 4.",
   learn:[
    {type:"steps",title:"Five stages of a professional negotiation",eyebrow:"Don't jump to stage 4",items:[
      {k:"1",h:"Prepare",p:"Interests, BATNA, walk-away point, options and evidence for both sides."},
      {k:"2",h:"Open",p:"Build rapport, agree the agenda, state the shared goal."},
      {k:"3",h:"Explore",p:"Ask questions, listen, test assumptions, find interests."},
      {k:"4",h:"Bargain",p:"Trade with “If you… then we…”. Never give without getting."},
      {k:"5",h:"Close",p:"Summarise, confirm in writing, agree the next steps."}],
     note:"Most engineers jump straight to stage 4. That is where they lose value."},
    {type:"model",title:"Opening line (Faisal)",eyebrow:"Stage 2 · Open",text:"“Eng. Saad, thank you for meeting us. We share the same goal: an interchange that opens safely before Expo. Today I'd like to show you what the rock survey found, explore the options together, and agree a plan we can both present to our management.”",note:"Thanks · shared goal · agenda · outcome"}],
   games:[
    {type:"order",title:"Put the negotiation in stage order",hint:"Tap a line, then tap the stage it belongs to.",slots:["Prepare","Open","Explore","Bargain","Close"],rounds:[
      {disc:"civil",title:"The rock negotiation (Faisal)",parts:["Check the borehole data, our BATNA and two acceleration options before the meeting.","“Thank you for meeting us. We share the same goal: an interchange that opens safely before Expo.”","“What matters most to the board: the overall opening date, or each section?”","“If you can approve night permits this month, we could accept 35% of the acceleration cost.”","“So, to summarise: 20 days, 35% shared. I'll send the written summary today.”"],trap:"“We need 45 days. That's final. Take it or leave it.”",trapWhy:"A position with no exploration. It belongs in no stage."},
      {disc:"elec",title:"The switchgear deal (Noura)",parts:["Set the target (370k), walk-away (410k) and BATNA (imported, 340k, three months later).","“It's good to see your production line. We both want panels made in the Kingdom, on time.”","“What matters most to you on this order: volume, cash flow or future references?”","“If you can deliver by 15 February, we could offer 20% advance payment.”","“To confirm: 12 panels at 375k, delivery 15 February. Could you confirm in writing by Thursday?”"],trap:"“Your prices are always too high.”",trapWhy:"Hard on the person. It belongs in no stage."},
      {disc:"mech",title:"The chiller-plant variation (Abdullah)",parts:["Prepare the cost of the extra chiller, the programme impact and the client's likely interests.","“Thank you for your time. We both want the district cooling plant ready for the summer peak.”","“Is the main concern the capital cost, or the cooling capacity for phase 2?”","“If you can approve the variation this week, we could hold last month's unit price.”","“Let me summarise the agreed scope, price and dates, and send it today for your confirmation.”"],trap:"“OK, fine, we'll install it for free.”",trapWhy:"A free concession. Never give without getting."}]},
    {type:"mcq",qlabel:"Stage",items:[
      {q:"Asking “What matters most to your board?” belongs to which stage?",o:["Explore","Close","Prepare"],why:"Explore: ask questions, listen and find interests."},
      {q:"Which stage do most engineers jump to, losing value?",o:["Stage 4: Bargain","Stage 1: Prepare","Stage 5: Close"],why:"Without preparing and exploring, you bargain blind."},
      {q:"What must happen at the Close stage?",o:["Summarise, confirm in writing and agree next steps","Start a new topic","Make one last free concession"],why:"A deal is not finished until it is confirmed in writing."}]}
   ]},
  /* 4 */
  {title:"The Language of Bargaining",skill:"Phrase bank",blurb:"Propose, trade, reject softly and close, without conceding for free.",
   learn:[
    {type:"phrases",title:"Phrase bank: the language of bargaining",groups:[
      {h:"Proposing and trading",items:["“What if we were to add a night shift on the rock zone?”","“If you can approve the re-sequencing this week, we could absorb the cost of the extra shift.”","“We could consider a 30-day extension, provided that the acceleration cost is shared.”"]},
      {h:"Rejecting softly",items:["“I'm afraid that would be very difficult for us, because…”","“I understand your position. However, the survey data shows…”","“That's not something I can agree to today, but I can take it to our director.”"]},
      {h:"Summarising and closing",items:["“So, to summarise what we've agreed so far…”","“Can we confirm that the extension is 30 days, subject to board approval?”","“I'll send a written summary today. Could you confirm by Thursday?”"]}],
     note:"Never concede for free. Every “yes” you give should be linked to an “if” you receive."}],
   games:[
    {type:"sort",title:"Sort the phrases",bins:[{id:"t",label:"Proposing and trading"},{id:"r",label:"Rejecting softly"},{id:"c",label:"Summarising and closing"}],
     cards:[{t:"“What if we were to add a night shift?”",b:"t"},{t:"“We could consider 30 days, provided that the cost is shared.”",b:"t"},{t:"“If you increase the quantity, we could review the price.”",b:"t"},
            {t:"“I'm afraid that would be very difficult for us, because…”",b:"r"},{t:"“I understand your position. However, the data shows…”",b:"r"},{t:"“That's not something I can agree to today.”",b:"r"},
            {t:"“So, to summarise what we've agreed so far…”",b:"c"},{t:"“Can we confirm 30 days, subject to board approval?”",b:"c"},{t:"“I'll send a written summary today.”",b:"c"}]},
    {type:"mcq",qlabel:"Gap fill",items:[
      {q:"“We could consider a 30-day extension, ______ the acceleration cost is shared.”",o:["provided that","because","although"],why:"“Provided that” attaches a condition to your offer."},
      {q:"“______ you can approve the re-sequencing this week, we could absorb the cost of the extra shift.”",o:["If","Unless","Because"],why:"If you…, we could…: the core conditional trade."},
      {q:"“I'm ______ that would be very difficult for us.”",o:["afraid","sorry for","scared"],why:"“I'm afraid…” softens a refusal politely."},
      {q:"“Can we ______ that the extension is 30 days, subject to board approval?”",o:["confirm","promise","guess"],why:"Confirming terms is part of the Close stage."},
      {q:{civil:"The client asks for a free extra survey. Best reply?",elec:"The supplier asks for a bigger advance payment. Best reply?",mech:"The client asks for a free extra chiller test. Best reply?"},o:["“Happy to look at that. What could you offer on the programme in return?”","“OK, no problem.”","“No. Never.”"],why:"Never concede for free: link every give to a get."}]}
   ]},
  /* 5 */
  {title:"Grammar for Diplomacy",skill:"Grammar",blurb:"The same message, softer grammar: distance, modals, conditionals, softeners, questions.",
   learn:[
    {type:"table",title:"Direct vs. diplomatic: the same message, softer grammar",eyebrow:"Tentative language keeps doors open",cols:["Technique","Direct (risky)","Diplomatic (professional)"],rows:[
      ["Past tense for distance","“We want 45 days.”","“We were hoping for around 45 days.”"],
      ["Modal verbs","“You must pay the extra cost.”","“The extra cost would need to be addressed.”"],
      ["Conditionals","“Give us the extension.”","“If the extension were granted, we could guarantee the Expo date.”"],
      ["Softeners","“Your proposal is wrong.”","“I'm not sure your proposal fully reflects the rock data.”"],
      ["Questions instead of statements","“That price is too high.”","“How did you arrive at that price?”"],
      ["Positive framing","“We can't start until March.”","“We can start as early as March.”"]],
     note:"Tentative grammar is not weak. Keep the numbers clear: “around 45 days” still says 45.",noteTone:"good"}],
   games:[
    {type:"match",title:"Match each direct line to its diplomatic version",hint:"Tap a direct line on the left, then its professional version on the right.",pairs:[
      {t:"“We want 45 days.”",sub:"Past tense",d:"“We were hoping for around 45 days.”"},
      {t:"“You must pay the extra cost.”",sub:"Modal verb",d:"“The extra cost would need to be addressed.”"},
      {t:"“Give us the extension.”",sub:"Conditional",d:"“If the extension were granted, we could guarantee the Expo date.”"},
      {t:"“Your proposal is wrong.”",sub:"Softener",d:"“I'm not sure your proposal fully reflects the rock data.”"},
      {t:"“That price is too high.”",sub:"Question",d:"“How did you arrive at that price?”"},
      {t:"“We can't start until March.”",sub:"Positive framing",d:"“We can start as early as March.”"}]},
    {type:"mcq",qlabel:"Diplomatic version",items:[
      {q:{civil:"Direct: “You must pay for the extra piling.” Choose the diplomatic version.",elec:"Direct: “You must pay for the extra cable.” Choose the diplomatic version.",mech:"Direct: “You must pay for the extra ductwork.” Choose the diplomatic version."},o:[{civil:"“The cost of the extra piling would need to be addressed.”",elec:"“The cost of the extra cable would need to be addressed.”",mech:"“The cost of the extra ductwork would need to be addressed.”"},"“You pay. That's the rule.”","“Maybe you pay, maybe not, whatever.”"],why:"A modal verb (would need to) keeps the message firm but polite."},
      {q:"Which sentence uses past tense for distance?",o:["“We were hoping for a decision this week.”","“We want a decision this week.”","“Decide this week.”"],why:"“We were hoping” sounds less demanding but the request is clear."},
      {q:"Which sentence uses positive framing?",o:["“We can deliver as early as 15 February.”","“We can't deliver before 15 February.”","“Delivery is impossible before February.”"],why:"Same date, but the listener hears what is possible."},
      {q:"“That price is too high.” Which replacement turns it into a question?",o:["“How did you arrive at that price?”","“That price is far too high.”","“Your price is wrong.”"],why:"A question invites the other side to justify the anchor with objective data."},
      {q:"Which is still too vague, even though it is polite?",o:["“We were hoping for some more time, maybe.”","“We were hoping for around 45 days.”","“If the extension were granted, we could guarantee the Expo date.”"],why:"Use tentative grammar with clear numbers."}]}
   ]},
  /* 6 */
  {title:"The Persuasion Pyramid",skill:"Persuasion",blurb:"Credibility opens the door, evidence convinces the mind, benefit moves the decision.",
   learn:[
    {type:"steps",title:"The engineer's persuasion pyramid",eyebrow:"Aristotle, adapted for technical audiences",items:[
      {k:"ETHOS",h:"Credibility",p:"Your track record, preparation and honesty.",ex:"“Our team excavated the Line 2 station in similar rock.”"},
      {k:"LOGOS",h:"Evidence",p:"Data, survey results, comparisons and contract clauses.",ex:"“The boreholes show rock at 6 m, not 14 m.”"},
      {k:"PATHOS",h:"Benefit",p:"What the listener cares about: Expo, the board, the public.",ex:"“This plan protects the Expo opening.”"},
      {k:"KAIROS",h:"Timing",p:"The right moment and channel.",ex:"Before the board meeting, not after the deadline."}],
     note:"Order matters: credibility opens the door, evidence convinces the mind, benefit moves the decision."},
    {type:"dialogue",title:"The rock negotiation: Faisal and Eng. Saad",setting:"Client meeting room. Faisal brings the geotechnical report, a re-sequenced programme and two options.",lines:[
      {w:"Eng. Saad",x:"Faisal, I'll be honest. My board will not accept a 45-day delay before Expo.",col:"#A9EBC8"},
      {w:"Faisal",x:"I understand completely, and we share that priority. Could I ask what matters most to the board: the overall opening date, or the date of each section?",col:"var(--civil)"},
      {w:"Eng. Saad",x:"The interchange must be operational for Expo testing in mid-2029. The rest is less critical.",col:"#A9EBC8"},
      {w:"Faisal",x:"That helps. The boreholes show rock 8 m higher than the tender data. We have two options. Option A: 45 days, no extra cost to you. Option B: 20 days, if we add a night shift and you share the acceleration cost 50/50.",col:"var(--civil)"},
      {w:"Eng. Saad",x:"50/50 is too much. I could consider 30% from our side.",col:"#A9EBC8"},
      {w:"Faisal",x:"If you can approve night-time working permits this month, we could accept 35%, and we would still protect the mid-2029 milestone.",col:"var(--civil)"},
      {w:"Eng. Saad",x:"I'll take 35% and 20 days to the board. Send me the summary today.",col:"#A9EBC8"}],
     notice:["Empathy first, then a question about interests","Evidence from the borehole data","Two options, not one demand","Conditional trade: “If you can…, we could…”","Ends with a written summary"]}],
   games:[
    {type:"sort",title:"Credibility, evidence, benefit or timing?",bins:[{id:"e",label:"Credibility",sub:"Ethos"},{id:"l",label:"Evidence",sub:"Logos"},{id:"p",label:"Benefit",sub:"Pathos"},{id:"k",label:"Timing",sub:"Kairos"}],
     cards:[{t:"“Our team excavated the Line 2 station in similar rock.”",b:"e"},{t:"“I've commissioned three substations of this size.”",b:"e"},
            {t:"“The boreholes show rock at 6 m, not 14 m.”",b:"l"},{t:"“Clause 8.4 covers unforeseen ground conditions.”",b:"l"},
            {t:"“This plan protects the Expo opening.”",b:"p"},{t:"“Your board can report a safe, on-time interchange.”",b:"p"},
            {t:"Send the proposal before the board meeting, not after the deadline.",b:"k"},{t:"Raise the variation in the weekly meeting, before the order is placed.",b:"k"}]},
    {type:"order",title:"Build a persuasive case in the right order",hint:"Credibility first, then evidence, then benefit, then your ask.",slots:["Credibility","Evidence","Benefit","The ask"],rounds:[
      {disc:"civil",title:"Faisal: the rock extension",parts:["“Our team excavated the Line 2 station in similar rock.”","“The boreholes show rock 8 m higher than the tender data, across 40% of the footprint.”","“Option B protects the mid-2029 Expo testing milestone.”","“If you can approve night permits this month, we could deliver in 20 days with a 35% cost share.”"],trap:"“Trust me, it's very hard rock.”",trapWhy:"No evidence. Feelings don't persuade engineers or boards."},
      {disc:"elec",title:"Noura: choosing the local switchgear",parts:["“I've specified and commissioned switchgear on two Riyadh substations.”","“The local offer is inside our budget, and the imported option arrives three months later.”","“Buying locally protects the energisation date and raises our local content.”","“I recommend we approve the local order at 375k per panel this week.”"],trap:"“Local is always better, everybody knows that.”",trapWhy:"An unsupported claim. Use evidence."},
      {disc:"mech",title:"Abdullah: the thermal storage tank",parts:["“I led the cooling plant design review with the consultant last year.”","“The design figures show the tank shifts part of the peak cooling load to night-time.”","“That is expected to lower the peak electrical demand the district pays for in summer.”","“I recommend we approve the design study before the board meets on Sunday.”"],trap:"“It will definitely cut energy bills by 70%, guaranteed.”",trapWhy:"An unsupported, unhedged figure. It destroys credibility."}]}
   ]},
  /* 7 */
  {title:"Clinic: Lines That Cost You",skill:"Composure",blurb:"Fix weak negotiation lines and stay calm under five classic pressure tactics.",
   learn:[
    {type:"compare",title:"Negotiation lines that cost you, and better ones",rows:[
      ["“This is our final price. Take it or leave it.”","“This price reflects the material and testing costs. If the quantity increases, we can review it.”","Keeps the door open; explains the basis."],
      ["“You must give us more time. It's not our fault.”","“The rock levels differ from the tender data by 8 m. On that basis, we are requesting an extension under the contract.”","Objective criteria replace blame."],
      ["“OK, fine, we'll do it.”","“We can accept that, provided you approve the night permits by the 15th.”","No free concession: every give has a get."],
      ["“I can't do that.”","“I'm not able to agree to that today, but I'll discuss it with our director and come back to you on Sunday.”","Shows authority limits with a next step."]]},
    {type:"table",title:"Pressure tactics, and calm professional responses",eyebrow:"Recognise · name it to yourself · respond with a technique",cols:["Tactic","What it sounds like","Your response"],rows:[
      ["Deadline pressure","“Decide now or the offer is gone.”","“I understand the urgency. I need until 14:00 to confirm with my director.”"],
      ["Extreme anchor","“The price is SAR 600k per panel.”","“That's well above the benchmarks we have. Could you walk me through the cost breakdown?”"],
      ["Good cop / bad cop","“I'd like to help, but my boss won't accept…”","“Then perhaps we should include your director in the next meeting.”"],
      ["Silence","Long pause after your offer","Wait. Don't fill it with a concession. Then: “How does that sound to you?”"],
      ["Nibbling","“One small thing: can you add free training?”","“Happy to look at that. What could you offer on delivery in return?”"]],
     note:"Respond with a technique, not with emotion."}],
   games:[
    {type:"twostep",qlabel:"Tactic",step1:"Which pressure tactic is this?",step2:"Choose the calm, professional response",types:["Deadline pressure","Extreme anchor","Good cop / bad cop","Silence","Nibbling"],items:[
      {who:"Supplier sales director",q:"“Decide now or the offer is gone.”",type:0,o:["“I understand the urgency. I need until 14:00 to confirm with my director.”","“OK, we sign now.”","“You're bluffing.”"],why:"Acknowledge the urgency, set your own time limit."},
      {who:"Supplier sales director",q:"“The price is SAR 600k per panel.”",type:1,o:["“That's well above the benchmarks we have. Could you walk me through the cost breakdown?”","“OK, then we offer 300k.”","“That's ridiculous.”"],why:"Don't counter-anchor wildly. Ask for the basis."},
      {who:"Subcontractor manager",q:"“I'd like to help, but my boss will never accept that.”",type:2,o:["“Then perhaps we should include your director in the next meeting.”","“Fine, we'll give more.”","“Your boss is unreasonable.”"],why:"Bring the real decision-maker into the room."},
      {who:"Eng. Saad Al-Dossary",q:"(Says nothing for 15 seconds after your offer.)",type:3,o:["Wait. Then: “How does that sound to you?”","“OK, we can do 10% less.”","Leave the meeting."],why:"Silence is pressure. Don't fill it with a concession."},
      {who:"Supplier sales director",q:"“One small thing: can you add a free spare-parts kit?”",type:4,o:["“Happy to look at that. What could you offer on delivery in return?”","“Sure, no problem.”","“No more requests, please.”"],why:"Answer a nibble with a trade."},
      {who:"Client representative",q:"“We need your answer by end of day, or we give the work to another contractor.”",type:0,o:["“I understand. I'll confirm the price with our director and reply by 16:00.”","“Then we'll drop the price by 20% right now.”","“Go ahead, give it to them.”"],why:"Calm, a clear time, and no panic concession."}]},
    {type:"mcq",qlabel:"Quick check",items:[
      {ctx:"Mission 05 quiz",q:"Which is a conditional trade?",o:["“If you increase the quantity, we could reduce the price.”","“OK, we'll reduce the price.”","“You must reduce the price.”"],why:"If you…, we could…: you only give when you get."},
      {ctx:"Mission 05 quiz",q:"The other side goes silent after your offer. Best response?",o:["Wait, then ask a question.","Add a discount quickly.","Leave the meeting."],why:"Don't fill silence with a concession."},
      {q:"Replace “I can't do that.”",o:["“I'm not able to agree to that today, but I'll discuss it with our director and come back to you on Sunday.”","“No way.”","“Maybe, we'll see.”"],why:"Show your authority limit with a next step."},
      {q:"Replace “It's not our fault.”",o:["“The rock levels differ from the tender data by 8 m. On that basis, we are requesting an extension under the contract.”","“It's the client's fault.”","“Nobody could know.”"],why:"Objective criteria replace blame."}]}
   ]},
  /* 8 boss */
  {title:{civil:"Boss Level: The Rock Negotiation",elec:"Boss Level: The Local Switchgear Deal",mech:"Boss Level: The Local AHU Deal"},skill:"Performance",boss:true,
   blurb:{civil:"Eng. Saad's board will not accept 45 days. Protect the Expo milestone and the relationship.",elec:"12 switchgear panels from a Saudi manufacturer. Price, delivery, warranty and training. Four minutes.",mech:"18 locally made air-handling units. Price, delivery, warranty and training. Four minutes."},
   startLabel:"Start the negotiation",
   learn:[
    {type:"scenario",title:"The role-play",text:{civil:"Client meeting room. You are Faisal. Hard rock across 40% of the footprint, 8 m higher than the tender data. Your options: A) 45 days, no extra cost; B) 20 days with a night shift and a shared acceleration cost. Your limit: you can accept down to a 35% client share within your authority. Eng. Saad's interest: the interchange must be operational for Expo testing in mid-2029.",elec:"Pairs with confidential instructions in class; here you play Noura against the manufacturer's sales director. Negotiate 12 switchgear panels for the WAHAT substation: price, delivery, warranty and training for Saudi technicians. Reach a written agreement, or walk away.",mech:"You play Abdullah against a Saudi manufacturer's sales director. Negotiate 18 air-handling units for the WAHAT office towers: price, delivery, warranty and training for Saudi technicians. Reach a written agreement, or walk away."}},
    {type:"cards",cols:2,title:"Your confidential card",eyebrow:"Card A",items:zip3([{h:"Your position",p:"Option A: 45 days, no extra cost. Option B: 20 days with a night shift, acceleration cost shared 50/50."},{h:"Your limit",p:"You can accept a client share down to 35% within your authority. Anything lower goes to your director."},{h:"Your evidence",p:"Borehole data: rock 8 m higher than the tender data, across 40% of the footprint."},{h:"What you need",p:"Night-time working permits approved this month."}],[{h:"Budget",p:"Max SAR 410k per panel; target SAR 370k."},{h:"Delivery",p:"Panels needed on site by 1 March at the latest."},{h:"Your BATNA",p:"Imported panels at SAR 340k, but they arrive 3 months later and add no local content."},{h:"You would value",p:"A 5-year warranty and training for 6 Saudi technicians."}],[{h:"Budget",p:"Max SAR 115k per unit; target SAR 100k (fictional)."},{h:"Delivery",p:"Units needed on site by 1 March at the latest."},{h:"Your BATNA",p:"Imported units at SAR 92k, but they arrive 3 months later and add no local content."},{h:"You would value",p:"A 5-year warranty and training for 4 Saudi technicians."}])},
    {type:"checklist",title:"Success criteria",items:["Interests explored before numbers","At least two “If you… we…” trades","Agreement inside your limits (the ZOPA)","Written summary of all the terms","No invented facts or bluffs","Under 4 minutes"]}],
   games:[{type:"boss",title:{civil:"Client meeting room",elec:"Manufacturer's meeting room",mech:"Manufacturer's meeting room"},clock:240,clockNote:"Real role-play: prep 5 · talk 15 · debrief 10 min. Here: finish inside 4 minutes for extra speed points.",
     meters:["Your credibility",{civil:"Client trust",elec:"Supplier trust",mech:"Supplier trust"}],
     criteria:[{id:"interests",label:"Interests explored before numbers"},{id:"trade",label:"At least two “If you… we…” trades",need:2},{id:"zopa",label:"Agreement inside your limits (the ZOPA)"},{id:"summary",label:"Written summary of all the terms"},{id:"noinv",label:"No invented facts or bluffs"},{id:"time",label:"Under 4 minutes"}],
     stages:merge(CIVIL_BOSS,deal(ELEC),deal(MECH)),
     win:{w:{civil:"Eng. Saad Al-Dossary",elec:"Mr. Fahad Al-Mutairi",mech:"Mr. Fahad Al-Mutairi"},x:{civil:"Good. I can defend this plan to the board. Send me the summary and I'll confirm by Thursday.",elec:"We have a deal. I'll look out for your summary and confirm by Thursday.",mech:"We have a deal. I'll look out for your summary and confirm by Thursday."}},
     lose:{w:{civil:"Eng. Saad Al-Dossary",elec:"Mr. Fahad Al-Mutairi",mech:"Mr. Fahad Al-Mutairi"},x:"I'm not comfortable with how this went. Let's meet again when you have a clearer proposal."},
     winTitle:"Deal agreed, relationship intact.",loseTitle:"No deal yet.",
     perform:"In pairs, play the full role-play with the confidential cards from the deck (prep 5 · talk 15 · debrief 10 min). Then write the summary email: all four terms, conditions and a confirmation date."}]}
  ]
};
})();
