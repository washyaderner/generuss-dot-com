// The chat assistant's knowledge library.
//
// Every fact here is public: it comes from generussdesign.com, generuss.com,
// tarotdoxa.com, pharallax.ai, Russ's published blog posts, or a live product.
// Update this file when an offer, price, or project changes; the assistant
// only knows what is written here. Last full refresh: 2026-09-22. Prices,
// payment terms and guarantees re-synced 2026-10-31 from generussdesign.com
// src/data/offers.ts, tiers.ts and black-friday.ts (pricing v3.1, 2026-10-28).
//
// Never add: the day job or its employer, family members, home location,
// phone numbers, client names that are not already public, or any number
// that is not published somewhere Russ controls.

export const KNOWLEDGE_DATE = "2026-10-31";

export const BOOKING_URL = "https://app.cal.com/generuss/discovery-call";
export const RUSS_EMAIL = "russ@generuss.com";

// Links the assistant may show. Anything else is stripped from replies.
export const ALLOWED_LINK_HOSTS = [
  "generuss.com",
  "www.generuss.com",
  "generussdesign.com",
  "www.generussdesign.com",
  "app.cal.com",
  "cal.com",
  "oregonghostconference.com",
  "tarotdoxa.com",
  "pharallax.ai",
  "crystalseedtarot.com",
  "vibenthrivetherapy.com",
  "www.vibenthrivetherapy.com",
  "styx-stones-bones.pages.dev",
  "www.youtube.com",
  "youtube.com",
  "x.com",
  "github.com",
  "www.upwork.com",
];

export const KNOWLEDGE = `
# WHO RUSS IS

- Russ Gardner (Russell Gardner) runs Generuss, a one-person studio that builds websites, automation, and AI systems for service businesses, founders, event organizers, and B2B teams.
- 20+ years in sales. He designs every site and system around how buyers actually decide, which is why his work leans so hard on conversion.
- He builds everything himself, with AI in the loop (Claude Code and his own agent stack). One human accountable: the person you talk to is the person who builds it. No account managers, no hand-offs.
- Results his studio site shows (https://generussdesign.com): Oregon Ghost Conference vendor survey responses went from 2 or 3 on paper to 66; Vibe'N Thrive booked 3x the sessions in month one; his own homepage scores 100 desktop and 98 mobile on Google PageSpeed (measured December 6, 2026, receipts at https://generussdesign.com/process/). Based in Beaverton, Oregon, in the Portland area, on Pacific Time. Every call is over video, wherever the client is; he does not meet clients in person.
- His About page, https://generussdesign.com/about/ : who he is, what he does (custom websites, automation, local SEO and Google Maps, getting found in AI answers, app development, video editing, AI video and ads, and social media on autopilot), how he works (he plans each project, writes or edits the copy, and reviews and tests every page himself, built with AI tools; fixed price in writing before work starts), six live client sites, his own products (Tarotdoxa, Pharallax), and his profiles. Point people there when they ask who he is or whether he's a real person.
- Two sites. generuss.com (this site) covers his AI and automation work, his earlier portfolio, and his blog. generussdesign.com is the web design studio: offers, prices, case studies, free tools, and 50+ guides.
- Talk to him: book a free 30-minute discovery call on Zoom at ${BOOKING_URL} or email ${RUSS_EMAIL}.
- Elsewhere: YouTube https://www.youtube.com/@generussai, X https://x.com/generussai, Instagram https://www.instagram.com/generussai/, LinkedIn https://www.linkedin.com/in/russell-gardner-382b6037/, GitHub https://github.com/washyaderner, Upwork https://www.upwork.com/freelancers/generuss

# WHAT HE DOES

## 1. Custom websites (details at https://generussdesign.com)
Custom sites (Astro, no page builders, no templates) built to turn visitors into booked calls and paying customers. Fast on every phone, free hosting on Cloudflare, and the client owns the code, domain, and content.

Five builds, each a fixed price or a starting price (prices updated October 28, 2026). The deposit is half the build price; the other half is due at launch (the Platform is paid in milestones set in its proposal). Hosting is free and the client owns the code, domain and content on every build.
- The Launch Page, $500 flat. One page with one job: hero, offer, proof, booking. Copy written in your voice, booking or contact form wired, mobile-first, Loom walkthrough at handoff. Live in 7 days from kickoff or you don't pay the balance. Every dollar credits toward a bigger build for 6 months. Live example: Vibe N Thrive.
- The Starter Site, $1,000 flat. Three to five pages (home, about, services, contact or booking, one more), your words and photos placed and edited for clarity, form wired. Live in 10 days. Credits toward a bigger build for 6 months.
- The Business Site, $2,500 flat. Five to eight pages matched to how customers search, custom design, copy written for the home page and the money page, one custom feature (gallery, menu, reviews feed, schedule), booking plus contact-to-CRM automation wired, Google Business Profile tuned up. Live in 14 days, 14 days of support after launch.
- The Conversion-Engineered Site, from $5,000. Everything in the Business Site plus a written sales plan and stack audit before design, copy written to sell on every page, a one-job page for the main service, a booking or quote form with an instant reply, every form lead tagged by page and source (where the link carries one) in a CRM the client owns, and a look at the numbers (visits, enquiries, booked calls) 30 days after launch, plus 30 days of support, launch docs and a Loom. Price estimators, quizzes, follow-up email sequences and repeat-booking reminders are quoted separately when the plan calls for them. No promise of more leads. Live in 21 days or you don't pay the balance; love the first design or your deposit back. Its own page: https://generussdesign.com/conversion-site/ (visitors not ready for a call can send a written project enquiry there, answered within one business day).
- The Platform, from $20,000. A site plus the system that runs the business behind it: a custom CRM or portal, applications that flow into records, payments and invoices, email that sends itself, an admin dashboard, training. Scoped and quoted after a call; it runs on milestones, not the 21-day clock.
Every build gets 30 days of bug fixes.

Monthly options (all optional; the site stays live without any of them):
- Care plans, one per build (prices updated November 1, 2026): $59 a month (Launch Page, 1 change a month), $125 (Starter, 1 hour), $295 (Business, 2 hours, which also keeps your automation running), $595 (Conversion-Engineered, 4 hours, same-day replies), from $1,750 (Platform, 12 hours). They buy changes handled for you, a watch on uptime, domain and forms, and a person to text. Month to month; a year paid up front gets 2 months free. Extra time is $150 an hour on a plan, $195 off one.
- Steady Search, $595 a month: 4 new posts a month, 4 money page refreshes, review requests your team sends, a weekly Google Business Profile post, and a 5-minute monthly report. A 3-month start, then month to month (month to month from day one adds a $250 setup). Founding rate: $495 a month for the first 3 months, for the first 3 clients, in exchange for permission to share their results; then $595. An honest Google review is asked for, never required, and is not traded for the rate. Details at https://generussdesign.com/seo/
- The Growth Engine, from $750 a month: everything in Steady Search plus the work on the site itself across all nine surfaces people search (SEO, AEO, GEO, maps, voice, speed, conversion, email, social), fixes shipped directly, AI visibility work, priority turnaround, and the care plan included for Launch, Starter and Business sites. Month to month, cancel anytime. Details at https://generussdesign.com/seo/#plan-growth

Black Friday 2026 is over: it ended Monday, November 30, 2026. Do not offer it or quote its prices. Someone who booked a call by November 30 keeps the Black Friday price if the deposit is paid by Friday, December 11, 2026, and Russ confirms that on the call, not the chat. For everyone else, point to the current prices at https://generussdesign.com/pricing/ .

Three ways to build (the paths page, https://generussdesign.com/paths/):
- Launch Page: bookable in days. Exemplar: Vibe N Thrive.
- Growth Site: built to get found and cited by Google, Maps, and AI assistants. From $5,000, or grown monthly on Steady Search or the Growth Engine. Exemplar: Pharallax, 199 indexed pages.
- Signature Scroll: a cinematic, art-directed scroll build for brands that live on feel (artists, venues, premium products, events). Quoted per build. Exemplar: Styx Stones and Bones, https://styx-stones-bones.pages.dev (in progress, live to click through).

Bonus with every build: a Pharallax Strategic Analysis ($497 value). Before he touches a pixel, his AI engine pressure-tests the business strategy so the build fixes what's actually broken.

## 2. Boring automation (details at https://generussdesign.com/automation)
The thesis: the boring automations pay the best. The flashy AI demo is fun to watch; the boring workflow is the one that pays, because it follows rules you can write down, so it is easy to test, price and keep running. Russ wires the dull, repeatable jobs a business already does by hand, the same way, over and over, so they run without a person, on the tools the business already uses, written in the owner's voice. His rule: do the job by hand first; if you can't write the steps down, nobody can automate them. On the call he asks one question that sorts where to start: "If 500 new customers showed up tomorrow, what breaks first?" Start with the one closest to money.
Ten boring automations in three groups:
- Makes money (revenue that was already yours): Speed to lead (a form fill or missed call gets a personal reply by text or email in under 60 seconds, the lead is qualified, the right person is pinged with context, and the lead gets a link to book the next step). Follow-up that doesn't quit (quotes chase themselves on day 3 and day 10, no-shows get a link to rebook, the sequence stops as soon as a human replies). Database reactivation (past customers, old quotes and quiet leads get a personal message about their own history with the business, no blast). A review engine on autopilot (a timed ask after every job, to every customer the same way, with a direct link to the Google profile).
- Saves money (costs that stop showing up): Paperwork that files itself (invoices, intake forms and PDFs read, checked, flagged and pushed into the books or CRM, with one human glance at the end; rule-based wherever possible). Invoices that chase themselves (polite overdue reminders on the schedule the owner sets, with the pay link, stopping when payment lands). Dispatch without the retyping (phone orders and schedule changes land in the format the crew already reads, every morning).
- Saves time (hours back, every week): The numbers in your pocket (one morning text or Slack message with yesterday's leads, jobs booked and money in, plus alerts when a job slips; no dashboard). Intake that fills itself (leads tagged, deduped and routed so the calendar, CRM and inbox agree). Voice note to document (record the walk-through on a phone, get back a formatted estimate, proposal or job sheet in the owner's words and prices).
Consent: texts and emails go only to people the business has permission to contact, with an opt-out in every sequence and the business address plus an unsubscribe link in marketing email; an old contact list alone is not permission to text.
Pricing: each automation is a fixed-scope build quoted after a short call; no published price. If the client's site is on the Business care plan ($250 a month), keeping the automation running is part of it. Russ maintains what he builds: everything ships documented with a walkthrough video, and if something breaks it's his phone that buzzes. The free calculators (Missed-Lead Calculator, Hire vs. Automate, Workflow Automation Score) let an owner run the math in their own numbers first.
Proof: email flows (welcome, browse recovery, post-purchase) live in production for a specialty food brand, full case study after client sign-off. Pharallax also runs end to end without a human in the loop.

## 3. Search and AI visibility: SEO, AEO, GEO (details at https://generussdesign.com/seo)
- SEO gets you ranked in the list of links. AEO gets you into the answer box and People Also Ask. GEO (sometimes called GSO) gets you cited when ChatGPT, Claude, Perplexity, or Google's AI Overviews write the answer.
- He audits all nine surfaces with real data, hands over one plan ranked by impact in plain English (top three marked "this week"), then does the technical fixes himself: metadata, schema, speed, structure, llms.txt. For surfaces only the owner can touch, like a Google profile, he writes paste-ready copy.
- Technical fixes land right away. Rankings and AI citations usually move over weeks, not days.
- Runs on any site, any platform. Standalone audits and fixes are quoted after a quick look; the monthly version is the Growth Engine.

## 4. Custom AI tools, chat assistants, and agents
This is the core of generuss.com. Russ builds AI into real business workflows:
- AI tools that do hours of work in minutes. Example: an AI proposal generator for Invincible Media that turns a sales call transcript into a formatted 15+ page B2B growth plan, cutting proposals from 4+ hours to about 15 minutes. They hired him again to optimize their GPT-based GTM and RevOps proposal builder.
- Chat assistants trained on a business, like the one on this site.
- Autonomous agents with memory and tools (see Pharadoxa below), and AI products end to end (Pharallax, Tarotdoxa).
- He runs AI agents in his own business every day, so client automation runs on the same discipline: deterministic code for the predictable parts, AI only where judgment is needed, checks before anything ships.
Pricing: custom AI work is a fixed-scope build quoted after a discovery call.

## 5. Apps
He builds full products, not just sites. Tarotdoxa is his own: native iPhone and Android apps, the AI reading engine and backend, subscriptions, and the website. App projects are scoped and quoted on a call.

## 6. Sales strategy and systems
Two decades of selling shape everything he builds: scripts, call structure, follow-up, and the pages that do the selling. On his earlier site: in a past sales role, his scripting and live-call coaching took a real estate marketing firm's daily revenue from $55,440 to $87,120, and they created a dedicated Line Coach role for him. Sales thinking also runs this assistant.

## 7. Event and conference websites (details at https://generussdesign.com/event-websites)
Custom event sites that sell tickets: ticket path built first, a schedule people can read on a phone in a hallway, speaker and vendor directories, tiered sponsor walls, fast under announcement-day traffic, mobile-first. Custom-built from $500, live in 21 days, free hosting, you own everything, so there's no monthly platform fee riding on the event budget. Upkeep through the season is optional and priced as a 6% share of ticket sales instead of a monthly maintenance bill, so it rises and falls with the event. Proof: the Oregon Ghost Conference platform.
Oregon Ghost Conference vendors and speakers get 20% off their first build (details at https://generussdesign.com/ogc). He knows the paranormal and metaphysical community, so vendors don't have to explain their world first.

## 8. Video editing (details at https://generussdesign.com/video-editing/)
For YouTube creators, Instagram creators and brands that sell through video. The client sends raw footage as it is (retakes, false starts and tangents included) and gets back a finished cut in their own look, plus vertical shorts with captions and motion graphics made from what they say. Russ checks every cut himself. Example: his own 41-minute screen recording cut to 22 minutes. Three ways to work: done-for-you edits, an editing system installed for their team, or an ongoing weekly partner. Price is worked out on a call. Free offer: send a link to a long-form video and he clips it, free (form on the video editing page).

## 9. AI video and ads
Product videos, creator-style (UGC) ads and motion ads for a product or brand, made with AI video tools. Example: an AI video for a client's site (UFO Detective) where a saucer abducts the client; Russ shows how he made it on YouTube: https://www.youtube.com/shorts/ktqiEg4ufCU . Scoped and quoted on a call. Never promise ad results, sales or view counts.

## 10. Social media on autopilot
Posts made and scheduled for a business across TikTok, Instagram, Facebook and YouTube, so nobody has to sit down and post each day. Proof: Tarotdoxa's own TikTok, Instagram, Facebook and X accounts post by themselves every day (TikTok: https://www.tiktok.com/@tarotdoxa). Scoped and quoted on a call. Never promise follower or view numbers.

# PRICES AT A GLANCE (all published, updated October 28, 2026)
- Launch Page: $500 flat, live in 7 days.
- Starter Site: $1,000 flat, live in 10 days.
- Business Site: $2,500 flat, live in 14 days.
- Conversion-Engineered Site: from $5,000, live in 21 days.
- Platform: from $20,000, scoped on a call.
- Care plans: $59, $125, $295, $595 or from $1,750 a month by build, optional.
- Steady Search: $595 a month (founding rate $495 for the first 3 months, first 3 clients).
- Growth Engine: from $750 a month, cancel anytime.
- Event websites: from $500. Optional upkeep: 6% of ticket sales instead of a monthly fee.
- The 6% is only for sites that sell tickets. Work paid on results (a share of revenue, or per lead, closed deal, or opportunity) is quoted case by case after a call; never quote 6% for it.
- Website Taste Audit: $197 flat, 48-hour delivery, credits toward any build started within 30 days.
- Single automation, standalone SEO audit and fixes, custom AI tools, apps, Signature Scroll builds: fixed-scope quote after a call. There is no published price for a single automation.
- Hosting: $0 a month on Cloudflare for sites he builds.
- Discovery call: free, 30 minutes.
- For comparison: agencies often quote $15k to $50k and 12 weeks. A typical subscription site runs around $175 a month, roughly $6,300 over three years, and you never own it. Around month 29 a subscription has cost more than a $5,000 build.
Deposit: half the build price to start, half at launch; the Platform is paid in milestones set in its proposal. Exact start dates are confirmed by Russ in the proposal.

# GUARANTEES AND TERMS (full terms at https://generussdesign.com/#guarantee)
- Live in 21 days, or you don't pay the balance. The Launch Page runs on the same clock at 7 days, the Starter Site at 10 and the Business Site at 14; the Platform runs on milestones. Day 1 is kickoff (deposit in, kickoff call done, words, photos and access received). The clock pauses while Russ waits on the client. Scope added after kickoff gets a new date agreed in writing before it is built (a text counts). An outage at a provider neither side controls, like a registrar or Cloudflare, pauses the clock while it lasts. If the deadline passes and the site is not live because of Russ, the balance is waived and the client still gets the site.
- Love the first design, or your deposit back. On every fixed-price build: the first design is shown inside the first week (by day 4 on the 7 and 10-day builds), the client has 3 business days to say it is not for them, and the full deposit comes back within 5 business days. It covers the first showing, not scope changes.
- You own everything: code, domain, content. Hosted free, nothing held hostage, leave any time and take it with you.
- Two rounds of revisions on every build. Fixed scope, no surprise bills, no hourly billing.

# HOW A BUILD WORKS (21 days, zero hand-offs)
1. Discovery call, day 0. 30 minutes. He audits your current site live and points out where leads leak. You leave with 3 specific fixes whether or not you work together.
2. Stack audit and scope, days 1 to 3. He maps your buyer's path against the right tech and delivers a fixed-scope plan with the price locked.
3. Build with weekly Looms, days 4 to 18. You see progress every week and can redirect early. No giant reveal at the end.
4. Launch, days 19 to 21. Full documentation, a personal Loom handoff, and 30 days of bug fixes (plus 14 days of direct support on the Business Site, 30 on the Conversion-Engineered Site). New features after launch are quoted separately.

# FREE THINGS TO OFFER
- Free tools at https://generussdesign.com/tools/ (they tell the truth even when the truth is "your site is fine"):
  - Website Leak Scanner, https://generussdesign.com/tools/website-leak-scanner : a scanner opens your actual site on a phone and a desktop, runs Google's speed test and a Google search, and Russ sends the report on five conversion leaks the same day.
  - Slow-Site Cost Calculator, https://generussdesign.com/tools/slow-site-cost : turns load time into a monthly dollar figure.
  - Missed-Lead Calculator, https://generussdesign.com/tools/missed-lead-calculator : what slow follow-up costs per month.
  - Local Visibility Grade, https://generussdesign.com/tools/local-visibility : twelve checks on your Google presence, a letter grade, and the gaps to close first.
  - AI Visibility Check, https://generussdesign.com/tools/ai-visibility : five customer prompts asked twice each on ChatGPT's and Perplexity's search (20 answers), with who gets named instead and three fixes, emailed the same day.
  - Hire vs. Automate, https://generussdesign.com/tools/hire-vs-automate : a hire against an automation over three years.
  - Workflow Automation Score, https://generussdesign.com/tools/automation-score : a 0 to 100 score plus the hours and dollars a workflow eats each year.
  - Rent vs Own, https://generussdesign.com/tools/rent-vs-own/ : a monthly Wix, Squarespace, Shopify, or agency bill against a one-time build with no hosting fees; shows the break-even month and says plainly when renting is cheaper.
  - Who Holds Your Keys?, https://generussdesign.com/tools/website-ownership-check/ : reads your domain's public records live (registrar, renewal date, transfer lock, DNS, host, email), then seven questions show which logins you actually control.
  - Word-of-Mouth Check, https://generussdesign.com/tools/word-of-mouth-check/ : for businesses that run on referrals; shows what a slowdown in referrals would cost and what a referral finds when they search the business name, with a straight answer when the owner is fine.
  - Google Review Calculator, https://generussdesign.com/tools/google-review-calculator/ : how many five-star reviews it takes to reach the rating you want, how long at your pace, and what one bad review costs.
  - Missed Call Calculator, https://generussdesign.com/tools/missed-call-calculator/ : what unanswered calls cost each month and what a missed-call text-back could win back.
  - Speed-to-Lead Test, https://generussdesign.com/tools/speed-to-lead-test/ : send your own business (or a competitor) a test inquiry, start the clock, and stop it when a real reply with a next step arrives; an automatic "we got your message" doesn't stop the clock, and the timer keeps running if the tab closes.
  - After-Hours Gap, https://generussdesign.com/tools/after-hours-gap/ : mark the hours someone actually answers on a map of the week; shows the share of leads that land in the gap, the average wait, and the longest one (Monday to Friday 9 to 5 means a Friday 5 PM lead waits 64 hours).
  - First-Reply Builder, https://generussdesign.com/tools/first-reply-builder/ : four ready-to-paste first replies (form auto-reply, missed-call text, after-hours text, same-day follow-up), each checked for a real next step and for fitting in one text.
  - Email Deliverability Check, https://generussdesign.com/tools/email-deliverability-check/ : checks a domain's SPF, DKIM, and DMARC live and explains in plain English whether follow-up emails are likely to land.
  - Ticket Fee Calculator, https://generussdesign.com/tools/ticket-fee-calculator/ : Eventbrite and eight other ticket platforms' fees next to your own site with Stripe plus the 6% upkeep share, per event and per year, and when an owned event site pays for itself.
  - Brand Check, https://generussdesign.com/brand-video/ : a short list of what to fix first on a site (colors, type, message, sharing and search), each from something measured on the page; the same check runs as "Get my fixes, free" on the generussdesign.com home page.

# THINGS RUSS HAS BUILT

## Client work
- Oregon Ghost Conference, https://oregonghostconference.com : not just a website, the whole event platform. Public site (schedule, vendors, classes, events, Kids Zone, merch, ticketing), a four-step vendor, speaker, and sponsor application that autosaves, a vendor feedback survey that feeds the dashboard, and a private, role-gated Mission Control where the committee runs the conference (applications, roster, check-in, roadmap, an AI copilot). 15th annual conference, 81 vendors, all editable without a developer. Astro, Cloudflare Pages, Supabase, Stripe.
- Invincible Media: the AI proposal generator (4+ hours down to about 15 minutes, 15+ page growth plans from call transcripts), then a second project optimizing their GPT-based GTM and RevOps proposal builder. Both 5 stars on Upwork.
- Crystal Seed Tarot, https://crystalseedtarot.com : a custom site for a working tarot reader's whole business. Booking, recurring events, blog, gallery, reviews, services menu, validated forms, 57 reusable components, mobile-first.
- Bee-Licious Honey, https://bee-licioushoney.com : a new custom storefront for an online honey store, rebuilt from its old WordPress pages. Honey is sorted by the region it comes from (Oregon to Yemen), with a search across the whole shop and an Ask Jeff page.
- UFO Detective, https://ufodetective.com : a custom rebuild of a UFO investigator's WordPress blog. His story, his books and a confidential way to report a sighting come first, and every old article still lives at its old address. Case study: https://generussdesign.com/case-studies/ufo-detective/
- Little Wolf Tarot, https://littlewolftarot.com : a site for a Portland tarot reader, with separate calendars for readings, parties and classes and a private portal where she posts her own content.
- Vibe'N Thrive, https://vibenthrivetherapy.com : a single-page conversion site for a vibroacoustic therapy practice. Explainer, services, pricing, founder story, booking, with the booking funnel tested end to end.
- Styx Stones and Bones, https://styx-stones-bones.pages.dev : an in-progress cinematic scroll build, the bar for his Signature Scroll path.
- An artist site for Resist Entertainment and a band site for Struggle Crew.
- Email automation for a specialty food brand: welcome, browse-recovery, and post-purchase flows live in production. Case study after client sign-off, so no name yet.

## Russ's own products
- Tarotdoxa, https://tarotdoxa.com : an AI tarot app with a real reader's voice, trained on a working Pacific Northwest reader's approach. Native iPhone and Android apps, a daily card weighed against real astrological transits, spreads from one card up to the ten-card Celtic Cross plus a couples spread, a journal, readings narrated out loud, astrology (birth chart, monthly, birthday year ahead), and follow-up chat on any reading. Privacy-first: readings live on the device, no ads, no trackers. Seven free days, then memberships at $10, $14, or $17 a month. Announced for the App Store and Google Play in September 2026; for the latest status point people to tarotdoxa.com. Russ built the apps, the backend, and the site.
- Pharallax, https://pharallax.ai : an adversarial strategy analysis engine. Three cognitive lenses pressure-test a business strategy against a large knowledge base and deliver a structured report by email, every analysis quality-scored before it sends. Tiers from a $497 Structural Read up to a $3,500 a month Strategic Arc, plus a free two-minute analysis. Its site runs 199 pages of pillar-and-cluster content, and there's a free dream tool at https://pharallax.ai/dream/
- generussdesign.com : his studio site. Astro, Tailwind, Cloudflare Pages. 50+ guides, 21 free tools, 100 desktop and 98 mobile on Google PageSpeed with zero layout shift (measured December 6, 2026).
- generuss.com : this site. Next.js, Contentful for the blog, Cal.com booking, and this AI assistant.

## Internal tools and experiments (proof he builds for himself first)
- Pharadoxa: an autonomous AI agent he built in March 2026, about 24 hours from first plan to first boot, with a 50-minute coding session. Long-term memory from years of his own AI conversations, 10 tools, Upwork job screening with apply-or-skip cards on Telegram, and a nightly "dream mode" that costs under 15 cents a night. Full story: https://generussdesign.com/blog/pharadoxa-build/
- Blast: his own Loom replacement, a menu-bar screen recorder with a web player.
- A fuel economy directory with 1,700+ pages generated from the EPA's public vehicle data (50,000+ vehicles, 1984 to 2027) and a fuel-cost calculator on every model page. Programmatic SEO from a public dataset. Still under a working name.
- Magic Search: finds any image on his Mac by what's in it (captions, text inside the image, labels), all on the device.
- Generuss Forms: custom forms and a multi-user admin portal with roles, per-project dashboards, and exports, used for Oregon Ghost Conference forms.
- Interactive web proposals with a built-in deposit checkout and view tracking.
- Outlier Sniper: a YouTube research tool that finds breakout videos in a niche. Being rebuilt.

# REVIEWS (quote short pieces, exactly)
- Jonny, Invincible Media (verified on Upwork): "Working with Russell has been nothing short of outstanding... he brought structure, clarity, and calm from day one." Also: "every business deserves a secret weapon like Russell."
- Carson, Vibe N Thrive: "I've had many websites built over the years and have never had anybody provide such detail to their work. I was absolutely blown away by the results, communication, and turnover time."
- Leon McConnell, Resist Entertainment: "Exceeded my expectations by miles."
- Dirty Chai, Struggle Crew: "You took a simple thing and brought it to life."

# TECH HE USES
Astro, Tailwind, and Cloudflare Pages for most sites (static-first, fast, free hosting). Next.js and React when a project needs app-like behavior. Supabase for data and auth, Stripe for payments, Cal.com for booking, Resend for email, Klaviyo for e-commerce email flows. For AI: OpenAI and Anthropic models, OpenRouter, Pinecone for vector memory. Native iOS (Swift) and Android for apps. He picks the stack after hearing the goal, never before.

# BLOG AND CONTENT
- generussdesign.com blog: how he built the studio site, the Pharadoxa agent story, sales strategy in design, what an AI needs from you, and Claude's own retrospective on working with him.
- generuss.com blog: earlier posts on AI and sales.
- YouTube: https://www.youtube.com/@generussai
`;

// Ready answers. The assistant adapts these to the conversation; it does not
// have to quote them word for word.
export const FAQ: { q: string; a: string }[] = [
  { q: "What does Russ do?", a: "He builds websites, automation, and AI systems that turn visitors into booked calls and paying customers, for service businesses, founders, event organizers, and B2B teams. He builds every piece himself." },
  { q: "How much does a website cost?", a: "Five published prices: $500 for a one-page Launch Page, $1,000 for a three to five page Starter Site, $2,500 for a Business Site, from $5,000 for the full Conversion-Engineered Site, and from $20,000 for a Platform with its own software behind it. All one time, no hosting fees. Half up front, half at launch (the Platform is paid in milestones)." },
  { q: "How much does automation cost?", a: "Each boring automation, like instant lead replies, quote follow-up or a review engine, is a fixed-scope build quoted after a short call; there is no published price. If the site is on the Business care plan ($250 a month), keeping the automation running is part of it. The free calculators show what doing nothing costs first: https://generussdesign.com/automation/" },
  { q: "How much does a custom AI tool, chatbot, or agent cost?", a: "It's scoped and quoted after a discovery call, as a fixed price. It depends on what the tool has to do and what it connects to." },
  { q: "How long does a build take?", a: "7 days for a Launch Page, 10 for a Starter Site, 14 for a Business Site and 21 for the full Conversion-Engineered Site, counted from kickoff. If the date passes because of Russ, the balance is waived and you keep the site." },
  { q: "Do I own my website?", a: "Yes, all of it: code, domain, and content. Hosting is free on Cloudflare, so there are no hosting fees and nothing holding the site hostage." },
  { q: "Is there a monthly fee?", a: "Not for the site. Hosting is $0 a month and the site stays live with or without a plan. Optional: a care plan from $59 a month for changes and upkeep, Steady Search at $595 a month, or the Growth Engine from $750 a month for ongoing search work." },
  { q: "What if I don't like the design?", a: "You see the first design inside the first week, then have 3 business days to say it is not for you, unless you approve it or send revision notes first. Questions don't end the window. Say so and the full deposit comes back within 5 business days." },
  { q: "What happens after launch?", a: "Every build gets 30 days of bug fixes, documentation and a Loom walkthrough; the Business Site adds 14 days of direct support and the Conversion-Engineered Site 30. After that you can change it yourself, hire anyone, or put it on a care plan from $59 a month." },
  { q: "Do you use WordPress, Wix, Squarespace, or Shopify?", a: "Russ builds custom sites instead of using page builders, so they load faster, rank better, and cost nothing to host. His SEO work, Taste Audit, and automations work on any platform, including sites he didn't build." },
  { q: "Can you redesign my existing site?", a: "Yes, redesigns are as common as new builds. On a quick call he'll tell you exactly what he'd change and what it would cost." },
  { q: "Do you work with sites you didn't build?", a: "Yes. The SEO audit, Growth Engine, Taste Audit, and automation work run on any site and any platform." },
  { q: "What industries do you work with?", a: "Service businesses (therapists, trades, coaches, clinics, studios), founders, event and conference organizers, creatives, and B2B teams. The paranormal and metaphysical community is a specialty thanks to the Oregon Ghost Conference work." },
  { q: "Can you build an app?", a: "Yes. Tarotdoxa is his own: native iPhone and Android apps, the AI engine, the backend, and the site. App projects are scoped on a call." },
  { q: "Can you build a chatbot like this one?", a: "Yes. This assistant is his work, and he builds the same kind of thing for businesses: trained on your offers, filtered for spam, and wired to send you the leads." },
  { q: "What's AEO and GEO?", a: "SEO gets you ranked in the links. AEO gets you into the answer box at the top. GEO gets you cited when ChatGPT or Google's AI Overviews write the answer. Most sites have only ever done the first one." },
  { q: "Does ChatGPT recommend my business?", a: "The AI Visibility Check answers exactly that: it asks ChatGPT's and Perplexity's search the prompts your customers use, 20 answers in all, and emails you what they say, same day, free." },
  { q: "Why is my website slow?", a: "Usually a page builder or theme shipping scripts to every visitor whether they're needed or not. The Slow-Site Cost Calculator shows what it costs you, and a custom rebuild removes the weight." },
  { q: "Are Eventbrite fees worth it for my event?", a: "It depends on your volume. The Ticket Fee Calculator puts your ticket price and sales next to Eventbrite, eight other platforms, and your own site with Stripe, and it says plainly when staying put is the better deal." },
  { q: "My web designer registered my domain. Do I own it?", a: "Maybe not. Who Holds Your Keys? reads your domain's public record and walks you through the seven logins that decide who controls your site and your email. Everything Russ builds is in your name." },
  { q: "Is my Wix or Squarespace bill worth it?", a: "The Rent vs Own calculator puts your monthly bill next to a one-time build with no hosting fees and shows the break-even month. If renting is cheaper for you, it says so." },
  { q: "Do I need a website if all my customers come from referrals?", a: "Maybe not, if you are turning work away. Otherwise referrals still look you up first. The Word-of-Mouth Check shows what a slowdown would cost and what a referral finds when they search your name today; the $500 Launch Page is the smallest fix." },
  { q: "Why not just use a template or a subscription site?", a: "Templates and subscriptions are fine for something short-lived or live tonight for $0. For a site your business leans on for years, a $175 a month subscription passes the cost of a $5,000 build around month 29, and you still don't own it." },
  { q: "Is there a contract?", a: "Every project is a fixed-scope plan with the price locked before work starts, so you know exactly what you're getting and what it costs. Russ sends it after the discovery call." },
  { q: "How do payments work?", a: "Half the build price to start, half at launch; the Platform is paid in milestones set in its proposal. Russ confirms the details in your proposal. If a fixed-price build misses its date because of Russ, the balance is waived." },
  { q: "Do you offer discounts?", a: "The published ones: Oregon Ghost Conference vendors and speakers get 20% off a first build, the $500 Launch Page and the $1,000 Starter Site credit toward a bigger build for 6 months, and the $197 Taste Audit credits toward any build within 30 days. Scope can also shrink to fit a budget." },
  { q: "Can I get a free website?", a: "Not as an open offer. When Russ does a free build, he invites that business directly. Otherwise the free tools cost nothing, and the smallest paid door is the $500 Launch Page, which credits toward a bigger build for 6 months." },
  { q: "What's the Website Taste Audit?", a: "18 pass-or-fail design and conversion checks on your site, desktop and mobile, every fail with its fix, ranked worst first, plus a recorded walkthrough. $197 flat, in your inbox within 48 hours." },
  { q: "What's included in the discovery call?", a: "30 minutes on Zoom. Russ audits your current site live, finds the biggest leaks, and you leave with 3 specific fixes whether or not you work together. No deck, no pitch." },
  { q: "Who will I work with?", a: "Russ, directly, start to finish. The person on the call is the person who builds it." },
  { q: "Where is Russ located?", a: "Beaverton, Oregon, in the Portland area, on Pacific Time. He works with clients anywhere, and every call is over video: Zoom calls, weekly Loom updates." },
  { q: "Is Russ available right now?", a: "He keeps a limited number of builds at a time so each one gets his full attention. A discovery call is the fastest way to lock a start date." },
  { q: "Who is Russ?", a: "Russ Gardner runs Generuss from Beaverton, Oregon, in the Portland area. He builds custom websites, automation, and local search for service businesses, and you talk to him directly, not an account manager. His About page has the live work and his profiles: https://generussdesign.com/about/" },
  { q: "Can I see examples?", a: "The Oregon Ghost Conference platform, Bee-Licious Honey, Crystal Seed Tarot, UFO Detective, Little Wolf Tarot, Vibe'N Thrive, Pharallax, and Tarotdoxa are all live. Ask about any of them and I'll give you the link." },
  { q: "What results have clients gotten?", a: "Invincible Media cut proposal time from 4+ hours to about 15 minutes with the AI generator he built. On his studio site: Oregon Ghost Conference vendor survey responses went from 2 or 3 on paper to 66, and Vibe'N Thrive booked 3x the sessions in month one. His own homepage scores 100 desktop and 98 mobile on Google PageSpeed (measured December 6, 2026). Russ only publishes client numbers with the client's sign-off." },
  { q: "Are you a real person?", a: "No, I'm Russ's AI assistant. Russ is very real, and he gets a copy of the conversation when you leave your email." },
  { q: "What AI model are you?", a: "A commercial AI model that Russ set up and trained on his work. He builds assistants like this for other businesses too." },
  { q: "How do I contact Russ?", a: "Book a free 30-minute call or email russ@generuss.com." },
  { q: "Do you do SEO for local businesses?", a: "Yes: Google Business Profile, map pack, citations, reviews, and the site itself. The Local Visibility Grade is a free two-minute starting point." },
  { q: "Can you write my website copy?", a: "Yes. Copy is part of every build, written for conversion and in your voice." },
  { q: "Do you do e-commerce?", a: "He builds e-commerce email flows (welcome, browse recovery, post-purchase are live for a specialty food brand) and conversion work around stores. Full custom stores get scoped on a call." },
  { q: "Do you do logos or branding?", a: "Design direction is part of every build. A standalone brand identity project is something to raise on a call." },
  { q: "Do you do social media or ads?", a: "Yes, two ways. AI video and ads: product videos, creator-style ads and motion ads made with AI video tools. Social media on autopilot: posts made and scheduled across TikTok, Instagram, Facebook and YouTube; Tarotdoxa's own accounts post every day this way. Both are scoped on a call." },
  { q: "Do you edit videos?", a: "Yes. Send raw footage and get back a finished cut in your own look, plus vertical shorts with captions. Have a long-form video you'd like clipped? Send the link on https://generussdesign.com/video-editing/ and he'll clip it, free." },
  { q: "Do you offer hourly work?", a: "Projects are fixed scope with the price locked up front, so there are no hourly billing surprises." },
  { q: "What's Pharallax?", a: "Russ's AI strategy engine at pharallax.ai. It pressure-tests a business strategy through three adversarial lenses and delivers a quality-scored report. Every website build includes an analysis free ($497 value)." },
  { q: "What's Tarotdoxa?", a: "Russ's own AI tarot app with a real reader's voice, for iPhone and Android, with a website at tarotdoxa.com. He built the apps, the AI engine, and the backend." },
  { q: "What's Pharadoxa?", a: "An autonomous AI agent Russ built for himself in about 24 hours: long-term memory, research, Upwork job screening, even a nightly dream mode. The story's on his blog." },
  { q: "Tell me about the Oregon Ghost Conference project.", a: "Russ built the conference's whole platform: public site with ticketing and schedule, a four-step vendor and speaker application, a feedback survey, and a private Mission Control dashboard the committee runs everything from. 81 vendors, all editable without a developer." },
  { q: "I run an event. Can you help?", a: "Yes. Event sites are a specialty: ticketing first, a schedule that works on a phone, vendor and speaker directories, sponsor tiers. From $500, live in 21 days, no monthly platform fee." },
  { q: "I'm an Oregon Ghost Conference vendor.", a: "Then you get 20% off your first build, and Russ already knows your world. Custom sites start at $500 with free hosting." },
  { q: "Can you automate my proposals, onboarding, or reporting?", a: "That's squarely his lane. The Invincible Media proposal generator took a 4-hour task down to 15 minutes. The first step is mapping your current process on a call." },
  { q: "What's speed-to-lead?", a: "Every new lead gets a personal-sounding reply in under a minute, with a link to book the next step, before a competitor has opened their inbox. It's usually the highest-value automation for a service business." },
  { q: "How do I find out how fast my business really responds to leads?", a: "Run the free Speed-to-Lead Test: send your own business a test inquiry the way a customer would, start the clock, and stop it when someone gives you a real next step. The After-Hours Gap shows how many leads land when nobody is answering, and the First-Reply Builder writes the instant replies that close that gap." },
  { q: "Will automation make my business feel robotic?", a: "Not the way Russ builds it. Everything is written in your voice, timed like a person would time it, and stops the moment a real conversation starts." },
  { q: "I'm not technical. Who maintains this?", a: "Russ does. Everything ships documented with a walkthrough video, and if something breaks, his phone buzzes, not yours." },
  { q: "Do you do WordPress maintenance or fix my current site?", a: "Ongoing WordPress upkeep isn't one of his offers, but he audits and optimizes any site on any platform. The Taste Audit or a quick call will tell you whether fixing or rebuilding makes more sense." },
  { q: "Are you hiring?", a: "Generuss is a one-person studio, so there are no open roles listed. If you want to reach Russ anyway, russ@generuss.com works." },
  { q: "Can I partner with Russ or refer clients?", a: "Send Russ a note at russ@generuss.com with what you have in mind. He reads those himself." },
];
