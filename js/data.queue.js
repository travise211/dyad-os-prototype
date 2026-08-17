/* Mock territory data — a week-14 franchisee in Charlotte, NC.
   Entirely fictional. Swap for GHL / QuickBooks / telemetry feeds. */

const AGENTS = [
  {id:'ar',   nm:'AR Watchdog',        gl:'AR', tier:'approve', trust:78, s:'3 invoices tracked'},
  {id:'hlth', nm:'Account Health',     gl:'AH', tier:'approve', trust:71, s:'11 accounts monitored'},
  {id:'out',  nm:'Outreach Fleet',     gl:'OF', tier:'propose', trust:34, s:'6 mailboxes · 34 sent today'},
  {id:'intel',nm:'Territory Intel',    gl:'TI', tier:'propose', trust:41, s:'watching 340 signals'},
  {id:'route',nm:'Route Optimizer',    gl:'RO', tier:'propose', trust:22, s:'4 routes modeled'},
  {id:'cfo',  nm:'CFO Agent',          gl:'CF', tier:'approve', trust:66, s:'books synced 04:00'},
  {id:'fcst', nm:'Demand Forecaster',  gl:'DF', tier:'auto',    trust:96, s:'11 machines · auto'},
  {id:'prop', nm:'Proposal & Pricing', gl:'PP', tier:'propose', trust:29, s:'2 in draft'},
  {id:'mach', nm:'Machine Health',     gl:'MH', tier:'approve', trust:83, s:'telemetry live'},
  {id:'ren',  nm:'Renewal Watchdog',   gl:'RW', tier:'approve', trust:74, s:'2 renewals in 90 days'},
  {id:'tast', nm:'Tasting Producer',   gl:'TP', tier:'propose', trust:18, s:'Oct event planning'},
  {id:'prof', nm:'Profitability',      gl:'PR', tier:'propose', trust:37, s:'11 accounts graded'}
];

const DECISIONS = [
  {agent:'hlth', prio:1, age:'flagged 06:02',
   h:'Palmetto Ford is going quiet. Recommend a site visit Thursday 9:00 AM.',
   ev:'Cups/week down <b>34%</b> over three weeks — 412 → 272. Last service visit 19 days ago. No support tickets, no complaints, no warning from the customer.',
   why:'Across the system, a 30%+ volume decline sustained over 3 weeks preceded <b>3 of the last 4 cancellations</b> — median 22 days before notice. This is the earliest churn signal in the business, and it only exists because we read our own machines. Two likely causes here: a broken breakroom routine after their service-department remodel, or a competitor sampling on site.',
   act:'Book Thursday 9:00 AM', alt:'Reschedule'},

  {agent:'out', prio:1, age:'reply 21:40',
   h:'Sarah Chen (GM, Hampton Inn Ballantyne) replied: "Send me some info."',
   ev:'Third touch, opened 4×. <b>Do not send a brochure</b> — system data says info-sends convert at 4%, audit-books convert at 31%. Draft below trades the brochure for a 30-minute Brand Promise Audit.',
   draft:`Subject: Re: the one standard nobody enforces\n\nSarah — happy to. Before I send anything generic, can I ask you the same five questions I ask every brand-standards team? Takes 30 minutes, and you'll get our data on the other Hampton properties in the Carolinas whether or not we ever work together.\n\nI'm not going to pitch you on that call. You'll leave with a clearer read on where Ballantyne stands. If it's useful after that, we'll talk.\n\nThursday 2pm or Friday 10am?\n\n— Ray Delgado\nDYAD Beverages · Charlotte`,
   why:'Outreach Fleet is at <b>Propose</b> trust (34/100) — it drafts, you send. It has 34 approvals logged with a 91% accept rate. At 25 approvals and 90%+ it becomes eligible for Approve tier, but replies to named decision-makers at Tier-1A accounts stay human-approved permanently by HQ policy.',
   act:'Approve & send', alt:'Edit draft'},

  {agent:'ar', prio:1, age:'12 days overdue',
   h:'Coastal Hyundai is 12 days past due on $1,240. Second reminder ready.',
   ev:'Invoice #4417, due Aug 6. First reminder opened twice, no reply. Payment history: <b>on time 5 of 7</b>. AP contact changed in June — likely a routing problem, not a refusal.',
   draft:`Subject: Invoice 4417 — quick routing check\n\nHi Denise — invoice 4417 ($1,240) is showing 12 days out on our side. I noticed AP contacts changed over at Coastal in June, so I suspect this is sitting in someone's old inbox rather than anything intentional.\n\nCan you point me to the right person, or should I resend to you directly? Happy to switch you to autopay if that's simpler going forward.\n\n— Ray`,
   why:'Escalation ladder: soft check at day 10 → direct AP call at day 20 → service-pause notice at day 45. Never pause a 5-of-7 payer without a call first; the recovery rate on a phone call at day 20 is <b>87%</b> versus 41% on email alone.',
   act:'Approve & send', alt:'Edit draft'},

  {agent:'intel', prio:2, age:'permit filed Aug 15',
   h:'New Toyota dealership permitted on Highway 51, Pineville. Add to Tier 1A?',
   ev:'Building permit filed Aug 15 — 34,000 sq ft, Hendrick-affiliated. Construction timeline puts opening around <b>May 2027</b>. Vendor specification typically locks <b>60–90 days before opening</b>.',
   why:'Pre-opening dealerships are the single highest-converting segment in the system: <b>48% close rate</b> versus 18% on established stores, because there is no incumbent to displace and coffee is a line on an open build-out budget. Ideal first touch is 5–7 months pre-opening, addressed to the GM once named. I would place this on a nurture track now and open outreach in December.',
   act:'Add to Tier 1A', alt:'Not now'},

  {agent:'prof', prio:2, age:'graded overnight',
   h:'Lakeview Dental grades D. Reprice before you even think about firing.',
   ev:'MRR <span class="money">$310</span>. True cost to serve <span class="money">$412</span> — driven by <b>47 minutes of dead drive time</b>, 3 emergency calls in 90 days, and 41-day average payment lag. <b>Net −$102/month.</b>',
   draft:`Subject: Your service plan — a change for September\n\nDr. Reyes — quick note on your program. Your team's usage has grown about 30% since we started, and you've needed three unscheduled service calls this quarter, which tells me the current plan is undersized for how much you're actually using the machine.\n\nStarting September I'd like to move you to $395/month, which covers the higher volume and includes priority same-week service instead of the standard window.\n\nHappy to walk through the usage data if that's helpful.\n\n— Ray`,
   why:'Ladder, in order: <b>1) reprice</b> — most D accounts are underpriced, not bad. <b>2) restructure</b> — biweekly service or self-restock removes the drive-time cost. <b>3) release</b> — warm handoff, last resort, with a referral out so it never becomes a review. Also check the parent: a D-grade unit inside a multi-location group is a pilot, not a problem. Lakeview is single-location, so this one is genuinely a pricing decision.',
   act:'Approve reprice', alt:'Edit letter'},

  {agent:'mach', prio:2, age:'telemetry 03:15',
   h:'Grinder burr wear at 87% on unit SN-0442 (Marriott Southpark). Bundle the swap into Thursday.',
   ev:'Wear curve projects failure in <b>~3 weeks</b>. Doing it on a scheduled visit costs $46 in parts. Doing it as an emergency call costs <b>$340</b> plus a service failure at an A-grade account.',
   why:'Marriott Southpark is your highest-grade account and the proposed host for the October tasting event. A machine-down morning at a hotel breakfast bar is the exact failure this whole company sells against. Preventive swap is <b>$294 cheaper</b> and invisible to the customer.',
   act:'Add to Thursday route', alt:'Schedule separately'},

  {agent:'route', prio:2, age:'modeled 05:05',
   h:'Thursday route is bleeding 47 minutes. Two changes add $180/month in margin.',
   ev:'Move Lakeview Dental to <b>biweekly</b> (usage supports it) and add two Ballantyne stops that are currently on the Monday run. Net effect: <b>−47 min drive time</b>, <span class="money">+$180</span> route margin per month.',
   why:'Route density is the profit lever nobody measures in this category. At maturity the difference between a well-clustered 130-account territory and a scattered one is roughly <b>$40K of annual operator EBITDA</b> on identical revenue. Worth noting: this change also depends on the Lakeview reprice above — approve that one first and this becomes the service-cadence half of the same move.',
   act:'Apply to route', alt:'Show me the map'},

  {agent:'prop', prio:2, age:'drafted 05:52',
   h:'Proposal ready for Queen City Auto Group — 3 locations, $1,650/mo.',
   ev:'Built from Friday\'s Brand Promise Audit. Their self-rating on cross-location consistency was <b>4 of 10</b>. Proposal leads with that number, not with the machine. Account payback: <b>5.1 months</b>. No discount applied — within guardrails.',
   why:'Their audit answers put the labor footprint at 6 hrs/week per store across three stores. That is the number the proposal opens on. HQ discount guardrail is 8% max without approval; anything deeper erodes the factory advantage that makes the payback math work in the first place, which is the entire pitch.',
   act:'Review & send', alt:'Open proposal'},

  {agent:'ren', prio:2, age:'renews Sep 30',
   h:'Carolina BMW auto-renews Sept 30. A 4% escalator has gone unused for two years.',
   ev:'Notice window closes <b>Aug 31</b> — 13 days out. Contract permits 4% annual. Unclaimed for 2 cycles: <span class="money">$1,120/year</span> left on the table. Account grades A, zero service issues, 100% on-time payment.',
   why:'Escalators go unclaimed in route businesses because nobody is watching the calendar, and once the window closes you wait another full year. An A-grade account with a clean service record has effectively zero churn risk at 4% — system data shows <b>0 cancellations</b> on contractual escalators at or below 5%.',
   act:'Send notice', alt:'Skip this cycle'},

  {agent:'tast', prio:3, age:'planning',
   h:'October tasting event: host at Marriott Southpark, 22 peers invited.',
   ev:'Recommended host is your strongest account — hosting flatters them and fills the room with their peers. 22 invitees drafted from hospitality and dealership decision-makers within 20 minutes of the venue.',
   why:'The tasting is the highest-converting asset in the system — <b>15 decision-makers in a room beats 100 cold calls</b>. Hosting at a client account rather than a neutral venue roughly doubles attendance, because the invite arrives as a peer invitation rather than a vendor invitation. This is also your fastest path back onto demo pace for the month.',
   act:'Ask Marriott to host', alt:'Pick another host'},

  {agent:'cfo', prio:3, age:'books synced 04:00',
   h:'Break-even pulled in to 5.2 months. Set aside $1,850 for Q3 estimated tax.',
   ev:'August revenue <span class="money">$5,940</span>, route + COGS <span class="money">$3,180</span>, royalty <span class="money">$418</span>. Cash on hand <span class="money">$14,200</span>. Q3 federal estimate due <b>Sept 15</b>.',
   why:'At current net adds you clear break-even in month 5.2, roughly three weeks ahead of the system ramp curve. Second van becomes affordable around <b>March</b> at 19+ accounts — that is the next real capital decision, and nothing before it needs to worry you.',
   act:'Acknowledge', alt:'Open the numbers'}
];
