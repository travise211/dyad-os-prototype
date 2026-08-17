/* Intent map for the voice console. Regex-matched against the same mock
   territory data as the queue. Replace with a live model call. */

const KB=[
 {k:/(brief|morning|catch me up|what.*i miss|summary|overview)/i,
  a:"Morning, Ray. Accounts and cash are ahead of pace — eleven live, fifty-nine forty in monthly revenue, and break-even pulled in to five point two months. Two things need you: you're two demos short for August, and Palmetto Ford is showing the volume decline that came before three of the last four cancellations. Eleven decisions are waiting. About six minutes.",
  act:'Open the queue'},

 {k:/(how am i|doing|pace|on track|behind|numbers|kpi)/i,
  a:"You're ahead where it counts. Eleven accounts against a system average of nine at week fourteen. Five hundred forty per account, right in the target band. Your demo-to-client rate is thirty-eight percent versus a system average of thirty-one. The one number that's behind is demos booked — two of four this week. That's the throttle on everything else."},

 {k:/(palmetto|quiet|churn|cancel|losing|at risk|health)/i,
  a:"Palmetto Ford. Cups per week are down thirty-four percent over three weeks — four twelve down to two seventy-two. No complaint, no ticket, no warning. Across the system that pattern preceded three of the last four cancellations, median twenty-two days before notice. I'd get in front of it Thursday morning. Want me to book nine A.M.?",
  act:'Review the alert'},

 {k:/(demo|tasting|behind on demos|book more|pipeline|more meetings)/i,
  a:"Two booked, four needed. Three ways to close that this week. Sarah Chen at Hampton Inn Ballantyne replied last night — I've drafted a response that trades the brochure for a Brand Promise Audit. Queen City Auto Group's proposal is ready to send. And the October tasting at Marriott Southpark would put twenty-two decision-makers in a room, which historically beats a hundred cold calls.",
  act:'See all three'},

 {k:/(who should i call|what should i do|today|priorit|first thing)/i,
  a:"Three things, in order. One: reply to Sarah Chen — she's warm and the draft is written. Two: book Palmetto Ford for Thursday before that volume decline becomes a cancellation. Three: send the Carolina BMW escalator notice — the window closes August thirty-first and it's eleven hundred twenty a year you're leaving on the table. Everything else can wait.",
  act:'Open the queue'},

 {k:/(cash|money|break.?even|profit|afford|financ|runway|tax)/i,
  a:"Cash on hand fourteen thousand two hundred. August revenue fifty-nine forty against thirty-one eighty in route costs and COGS. Break-even lands at five point two months, about three weeks ahead of the ramp curve. Two things on the calendar: set aside eighteen fifty for the September fifteenth estimated tax, and your second van becomes affordable around March at nineteen accounts."},

 {k:/(overdue|invoice|owes|past due|collect|receivable|paid)/i,
  a:"One thing outstanding. Coastal Hyundai, twelve hundred forty, twelve days past due on invoice forty-four seventeen. They've paid on time five of seven, and their AP contact changed in June — so I read this as a routing problem, not a refusal. I've drafted a soft check-in rather than a dunning notice.",
  act:'Approve the email'},

 {k:/(worst|bad customer|unprofitable|losing money|fire|drop a customer|cost to serve)/i,
  a:"Lakeview Dental. Three hundred ten a month against a true cost to serve of four hundred twelve — you're net negative a hundred and two. Forty-seven minutes of dead drive time, three emergency calls this quarter, forty-one day payment lag. But I wouldn't fire them. Their usage grew thirty percent — they're underpriced, not unprofitable. Reprice to three ninety-five first, and if that fails, move them to biweekly service.",
  act:'See the reprice letter'},

 {k:/(best|top customer|strongest|favorite|good customer)/i,
  a:"Marriott Southpark is your strongest — A grade, clean service record, and the natural host for the October tasting. Carolina BMW is close behind: A grade, zero service issues, a hundred percent on-time payment. Which is exactly why the four percent escalator on their renewal is safe to take."},

 {k:/(lead|new business|prospect|opportunit|intel|permit|who.*new)/i,
  a:"One worth your attention. A building permit was filed Friday for a new Toyota dealership on Highway 51 in Pineville — thirty-four thousand square feet, Hendrick-affiliated, opening around May. Pre-opening dealerships close at forty-eight percent for us versus eighteen on established stores, because there's no incumbent to displace. I'd nurture now and open outreach in December.",
  act:'Add to Tier 1A'},

 {k:/(route|drive|thursday|schedule|truck|delivery)/i,
  a:"Thursday's route is bleeding forty-seven minutes. Move Lakeview Dental to biweekly and pull two Ballantyne stops off Monday's run — that's a hundred and eighty a month in route margin. It depends on the Lakeview reprice going out first, so approve that one and this becomes the same decision.",
  act:'Review the route'},

 {k:/(machine|equipment|broke|repair|maintenance|grinder|telemetry)/i,
  a:"Unit oh-four-four-two at Marriott Southpark. Grinder burr wear is at eighty-seven percent, projecting failure in about three weeks. Swapping it on Thursday's scheduled visit costs forty-six dollars in parts. Waiting until it fails costs three hundred forty, plus a machine-down morning at a hotel breakfast bar — which is the exact failure we sell against.",
  act:'Add to Thursday'},

 {k:/(renew|contract|escalator|price increase|raise price)/i,
  a:"Carolina BMW auto-renews September thirtieth and the notice window closes August thirty-first — thirteen days. There's a four percent escalator in the contract that's gone unclaimed two cycles running. That's eleven hundred twenty a year. A grade account, zero service issues, and system-wide we've never lost an account on an escalator at or below five percent.",
  act:'Send the notice'},

 {k:/(draft|write|send|email|follow.?up|reply)/i,
  a:"Drafted. It's sitting in your queue — read it, change anything that doesn't sound like you, and approve. Nothing under your name goes out without you seeing it first.",
  act:'Read the draft'},

 {k:/(agent|team|who.*work|what.*you do|help|can you)/i,
  a:"Twelve of us. Outreach across six mailboxes, territory intel, account health, AR, CFO, route optimizer, demand forecaster, machine health, proposal and pricing, renewal watchdog, tasting producer, and profitability. Nine of us propose and you approve. Demand Forecaster has earned full autonomy — it loaded your truck at four twelve this morning. Ask me about any of them."},

 {k:/(thank|thanks|good job|nice|appreciate)/i,
  a:"That's the job. Your queue is down to whatever's left — everything else is already running."},

 {k:/(scared|nervous|worried|stress|overwhelm|doubt|mistake)/i,
  a:"Look at the actual numbers, not the feeling. Eleven accounts at week fourteen against a system average of nine. Break-even three weeks early. Retention at a hundred percent. You're ahead of every franchisee cohort we have data on. Today is three decisions and about six minutes of your attention."}
];
const FALLBACK = "I don't have that one yet. Try asking about your numbers, a specific account, what's overdue, or what you should do today.";
