# London Help Finder

An inclusive social support navigator for London, not another charity directory. It helps people, including those with disabilities, low literacy, language barriers or anxiety, go from "I don't know where to get help" to a personal, practical action plan in under two minutes.

Five things set it apart:

1. **Intelligent discovery:** people explain their problem in everyday language.
2. **Personalised matching:** services matched to their need and borough.
3. **Digital inclusion:** Easy Read, any language, voice input and read aloud.
4. **Practical navigation:** who a service is for, what to bring, contact details, referral needs and what to say.
5. **Personal action plan:** save services and tick off next steps.

Built by Mosope Dada for **Merry Shipmas**, December 2026.
**Challenge:** Open Build. No sponsor power-ups: it runs entirely in the browser, with no accounts, keys or costs.

**Live link:** https://london-help-finder.vercel.app
**Pitch deck:** [PDF](docs/pitch/London_Help_Finder_Hackathon_Pitch.pdf) · [PowerPoint](docs/pitch/London_Help_Finder_Hackathon_Pitch.pptx)

![Home, matched help and a saved plan](docs/screenshots/00-demo-strip.png)

### Try the 2-minute demo

1. Open the live link on a phone.
2. Type *I'm struggling to pay my rent and don't have enough money for food this week* and enter *Newham* (or the postcode *E15 1AA*).
3. Tap **Find help**. You get **Your support plan**: food first under **Today**, then Newham Council, Citizens Advice, the Shelter helpline and a benefits check under **This week**, and work and skills under **When you're ready**. Each step says why it helps and what to do next.
4. Tap **Save my support plan**, then open **My Support Plan** and tick off steps.

## Open Build: one person, one problem

**The person:** a Londoner who is struggling (money, food, a cold home, feeling unsafe) and doesn't know what help exists or what to say when they call.

**The shortest path:** type one sentence (or choose a topic), with no sign-up → get 2 to 5 real services, each with what it is, who it's for and how to reach it, plus a script for what to say on the phone.

Anyone can try it without an account. Nothing they type is stored.

## Roadmap focus: intelligent features, My Support Plan and trust

This build follows parts 1 to 3 of the product roadmap: move from a directory to a navigator that helps people go from "I need help" to "I have found the right help".

### My Support Plan (signature feature)

People rarely have one problem. When someone describes several needs, the assistant builds a plan:

| | What the plan does |
|---|---|
| Groups by need | Your safety, Food, Home and rent, Money and advice, Health and wellbeing, Care and support, Children and young people, Work and skills |
| Puts urgent needs first | **Do now** (danger, crisis), **Today** (food, losing your home tonight), **This week** (money, rent, advice), **When you're ready** (work and skills) |
| Explains why | Each service says why it fits you, using your own words or the AI's reason |
| Shows the next action | For example: "Ask Citizens Advice or your council for a food bank referral, then choose the nearest food bank on Trussell's map." |
| Is saved and shared | Saved on your device in priority order, with notes, reminders, copy and WhatsApp sharing |

### Intelligent features (roadmap part 1)

| Roadmap feature | In the app |
|---|---|
| AI-powered support finder | The Help Finder Assistant: built-in matching, plus optional free AI that only recommends checked services |
| Eligibility checker | Tap what is true for you (benefits, children, disability, caring, food, rent, age 16 to 24 and more). Every result says why you may qualify, and can be added to your plan in one tap |
| Postcode-based matching | Postcode or borough, looked up with postcodes.io, adds your own council's help |
| Personalised support plan | My Support Plan, above |
| Verified service listings | Checked date on every card |
| Multilingual support | Google Translate for the site; the AI assistant replies in your language |
| Accessibility options | Read aloud, Easy Read, voice input, bigger text, high contrast, calm mode, dyslexia-friendly text |
| Save and share | Plan sharing by WhatsApp or copy, and a summary for an adviser |

### Trust on every service card (roadmap part 3)

Each card shows: **Free** (or a fee label), **What it is**, **Who it's for**, **Referral** (where one is needed), **How to get it**, opening times where known (including "Open now"), **Contact**, the provider's website and the date it was last checked. The assistant never invents eligibility rules and says that the provider confirms who can get help.

## The Help Finder Assistant (chatbot)

A **Chat** button sits on every page. It opens with "Hi, I'm your London Help Finder assistant." The chat page is kept simple: one short note ("Automated assistant, not a person. Please don't share names, addresses or bank details."), topic buttons that disappear once you start, and a message box that stays on screen. After each answer, any follow-up actions (save all to my plan, money check, breathing exercise) sit together in one row. The red "Call 999" button stays at the top of every page.

**It works in two modes:**

| Mode | When | What it does |
|---|---|---|
| Built-in assistant | Always, with no key and no cost | Matches your words to services, spots your borough, answers "What is PIP?" style questions from the jargon buster, handles hello, thanks, "how do I apply?" and "are you a real person?" |
| AI assistant | When one free AI key is set on Vercel | Holds a real conversation in any language and answers follow-up questions, but may only suggest services from the checked directory. Any service the AI invents is thrown away by the server. |

Safety rules run in the browser in both modes: words about abuse, danger or self-harm always show human help first.

**Switch on the AI assistant (free):**

1. Create a free key at [console.groq.com](https://console.groq.com) (recommended; Groq says it does not train on your data) or [Google AI Studio](https://aistudio.google.com) (on Google's free tier, prompts may be used to improve Google's products).
2. In Vercel, open the project, then **Settings > Environment Variables**, and add `GROQ_API_KEY` (or `GEMINI_API_KEY`). Never put the key in the code or in GitHub.
3. Redeploy. The chat page then says "AI assistant (Groq), not a person".

Model names change often. If the provider retires the default model, set `GROQ_MODEL` or `GEMINI_MODEL` to a current one. The server code is in [`api/match.js`](api/match.js) and [`api/_lib/common.js`](api/_lib/common.js); it is rate-limited per visitor.

**Also in the code, switched off:** Live check ([`api/check.js`](api/check.js)), where an agent opens a service's website in a Luxor Sandbox to see if it's up. It needs a paid Luxor account.

## All features

The app shows **one thing at a time**: a picture-led home screen, then one focused view per topic, with a tab bar at the bottom. Long details sit behind "Tell me more".

| Feature | What it gives people |
|---|---|
| Search first | "What do you need help with?" in your own words, "Where in London?" (postcode or borough, looked up with postcodes.io), and a **Find help** button. |
| Browse by need | Nine topics in plain cards (Money, Food, Home and rent, Health, Wellbeing, Jobs and skills, then Disability, Older people and carers, Children and families behind "Show more topics"). |
| Need urgent help? | A red link on every page to 999 (and 55 if you can't speak), NHS 111, Samaritans, Shout, the domestic abuse helpline, Childline and StreetLink. |
| Language | A language picker that opens the live site through Google Translate. Chat replies match the language you write in when the AI is on. |
| Trust on every service | Free or fee, who it's for, referral, how to get it, contact, provider website and the date it was last checked; the provider confirms eligibility. |
| Chatbot | A Chat button on every page. Type or speak your situation or ask a question; get matched services with reasons. Optional free AI for real conversations in any language. |
| Accessibility toolbar | Read aloud and Easy Read at the top of every page; the settings button adds bigger text, calm mode, dyslexia-friendly spacing and high contrast. Remembered on the device. |
| Learn a trade or skill | A route map by age (7 to 13, 13 to 16, 16 to 18, 19+) and a trade picker (building, electrics, health and care, coding, cooking) showing how to start at home, at 16 and at 19+. |
| Who helps, and how (in About) | An infographic of how the UK Government, the Mayor and councils, charities and companies each help, with tap-to-open service cards. |
| Disability, neurodiversity and mental health | Scope, PIP, Access to Work, National Autistic Society, ADHD Foundation, YoungMinds, Blue Badge, Disabled Persons Railcard, Disabled Facilities Grant. |
| Eligibility checker | Tap what is true for you; see what you may qualify for (benefits, free school meals, social tariffs, energy funds, disability support, food, rent help, work and training) and why. Add results to your plan. |
| My Support Plan | Needs grouped and ordered by urgency (Do now, Today, This week, When you're ready), with why and the next step for each; progress ring, notes, WhatsApp sharing, calendar reminders. |
| "What do I say?" | A short phone script for each service. |
| Winter help, free things to do, jargon buster, help others | Each on its own simple screen. |

## Designed for disabled and neurodivergent people

- **Less on screen:** one view at a time, short headings that say what to do, details hidden until asked for.
- **Pictures with words:** every topic has an icon and a plain label, never an icon alone.
- **Easy Read mode** hides extra detail and enlarges text; the chat answers in very short sentences.
- **Calm mode** softens colours and stops all movement. Motion also stops automatically if the device asks for reduced motion.
- **Dyslexia-friendly mode** adds letter and word spacing, with no italics. The body font, Atkinson Hyperlegible, is designed for readability.
- **Read aloud** speaks page titles, replies and scripts.
- **Large touch targets** (44px+), visible focus, keyboard and screen reader labels, no timers, and a one-minute breathing exercise offered with wellbeing and health answers.

## Works with City Hall, not against it

London Help Finder points people to the **Mayor of London's Cost of Living Hub** and its benefits calculator. It is recommended for money worries, appears first in the eligibility checker for people on Universal Credit or a low-income benefit, has its own step in the support plan, and sits in the "Mayor and councils" column of Who helps.

### Your council's own money help, for all 33 areas

When someone sets their borough, money answers, the support plan and the eligibility checker also show that council's own money help page, next to the Hub. Barking and Dagenham gets **BD Money**, Newham gets **Our Newham Money**, Greenwich gets **Greenwich Supports**, Havering gets **Havering Helps**, Hackney, Haringey and Islington get their **Here to Help** teams, and every other borough gets its council's cost of living page. Each link was found on the council's own website and is marked "Checked 21 Dec 2026". A phone number is shown only where the council publishes one for money help. The list lives in `MONEY` in `index.html` and is copied to the API by `node scripts/build-directory.mjs`.

The aim is to be the front door for people who don't know what to search for, have several problems at once, or find forms hard, and then hand them on to the Hub, their council and advice services.

## Tested on iPhone and Android

Checked in light and dark mode, at normal and large text sizes, on every page:

| Phone size | Examples | Result |
|---|---|---|
| 360px | Samsung Galaxy S and A series | Header, 999 button, toolbar and chat box all fit; no sideways scrolling |
| 375px and 393px | iPhone SE, mini and standard | Same |
| 384px and 412px | Mid-size Android, Google Pixel | Same |

- The chat window measures the screen, so the message box always sits above the bottom tabs.
- With large phone text, the toolbar moves onto a second line instead of being cut off, and "Call 999" never breaks.
- Dark mode works on older phones too: browsers that don't support the CSS `light-dark()` colour feature (older Samsung Internet and Android WebView, iOS before 17.5) get a small script that picks the right light or dark colours, and switches if the phone changes mode.
- The page tells Android browsers it has its own dark mode, so Samsung Internet doesn't darken it a second time, and it colours the browser bar to match.

## Safety by design

- **Quick exit** on every screen, plus Esc twice: clears the page, opens BBC Weather and replaces this page with a search page. It can't remove the site from browser history, so the About page suggests a private window.
- **Abuse detection without the word "abuse":** phrases like "checks my phone" or "takes my money" always put a human helpline and 999 first, even if the AI is down.
- **No promises:** "you may be able to get", never "you will get".
- **Privacy:** chats are not stored; plan, notes and borough stay in the person's own browser.

## How it works

```
Person types, speaks or taps a picture
      |
      v
Safety rules (in the browser, always)
      |
      v
Built-in assistant (keywords, ages, borough, jargon)   or   AI assistant (/api/match, if a key is set)
      |                                                    picks only from the checked directory
      v
Service cards  ->  Save to plan  ->  Phone script / reminder / share / advisor summary
```

With no AI key, chat stays in the browser. A typed postcode is sent only to postcodes.io. With an AI key, chat messages go to that AI provider.

## Tech stack

- **Front end:** one `index.html`, plain HTML, CSS and JavaScript. No framework or build step. Fonts: Plus Jakarta Sans and Atkinson Hyperlegible.
- **Hosting:** Vercel (static page; optional serverless functions in `api/` are switched off without keys).
- **Matching:** built-in keyword and safety rules in the browser, so no AI account or key is needed.
- **Chatbot AI (optional, free tier):** Groq or Google Gemini through their OpenAI-compatible APIs, from a Vercel serverless function (`api/match.js`). Nebius also supported.
- **Optional (off in this demo):** Luxor Agent Cloud via `@luxorai/sandbox` for Live check.
- Also runs as a Claude artifact, where it uses Claude's page capabilities instead.

## Deploy your own (Vercel)

1. Import this GitHub repo at vercel.com/new. No build settings needed.
2. Environment variables:
   - None are needed. Optional: `GROQ_API_KEY` or `GEMINI_API_KEY` switches on the AI chatbot (see [The Help Finder Assistant](#the-help-finder-assistant-chatbot)); `LUXOR_API_KEY` switches on Live check. See `.env.example`.
3. Deploy.

 To run locally without a server, just open `index.html`.

If you edit services in `index.html`, run `npm run directory` to refresh the server's copy.

## Demo evidence

Screenshots from the live prototype on a phone, 20 December 2026.

| | | |
|---|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Matched help](docs/screenshots/02-matched-help.png) | ![Help plan](docs/screenshots/03-help-plan.png) |
| **Home:** search, postcode and Call 999 | **Matched help** with source and checked date | **My help plan** |
| ![Urgent help](docs/screenshots/04-urgent-help.png) | ![Browse help](docs/screenshots/05-browse-help.png) | ![Eligibility checker](docs/screenshots/06-money-check.png) |
| **Urgent help** page | **Browse help:** topics and tools | **Eligibility checker** |
| ![Support plan in chat](docs/screenshots/10-support-plan.png) | ![Trust details on a card](docs/screenshots/11-trust-card.png) | ![Saved support plan](docs/screenshots/12-my-support-plan.png) |
| **Your support plan** in the chat | **Trust details** on a card | **My Support Plan**, most urgent first |
| ![Winter help](docs/screenshots/07-winter-help.png) | ![Easy Read](docs/screenshots/08-easy-read.png) | ![Dark mode](docs/screenshots/09-dark-mode.png) |
| **Winter help** | **Easy Read** mode | **Dark mode** |

## What I built this week

Starting from my earlier prototypes, this week I built My Support Plan (needs grouped and ordered by urgency, with why and the next step), an eligibility checker, trust details on every card, rebuilt the home page around one search box (with postcode lookup), added the urgent help page, the Help Finder Assistant chatbot (built-in, with optional free AI), language picker, voice input, the borough picker, help plan with reminders and WhatsApp sharing, phone scripts, the money checker, winter help, jargon buster and help-others section. I also built optional server features (Luxor live checks and Nebius AI chat) that switch on with keys, but kept the demo free to run.

## What changed after feedback

Testers, reviewers and a design review shaped the app during the week.

| Feedback | What I changed |
|---|---|
| Tester abidil (Merry Shipmas): asking for food help in Camden gave generic results | The app now spots the borough in a message and adds that council's help |
| Tester duc-34 (Merry Shipmas): show whether services are open | Cards show "Open now", "Opens Monday 8am" or "Open 24/7", in London time |
| Design review: the homepage tried to do too much | One search box first, then six topics with "Show more", plain white cards and a calmer palette |
| Design review: "Talk to me" was unclear | Renamed to **Find help** |
| Design review: don't overclaim | Removed "all 33 areas" and "No forms"; every card shows its source and checked date and says providers decide eligibility |
| Design review: test quick exit and explain its limits | Quick exit clears the page and opens BBC Weather; the About page explains it can't erase browser history |
| Design review: accessibility must really work | Read aloud, Easy Read, voice input, bigger text, high contrast and calm mode were tested on a phone |
| My own test on a phone with large text | "In danger? Call 999" moved to the top of every page and never gets cut off |

## One thing I learned

Innovation is not always about building something new, but making what already exists accessible. Feedback taught me that my homepage was trying to do too much. The app became more effective when I simplified it around one question: “What do you need help with?”

## Earlier code this builds on

1. **Barking Help Finder**: the first version, for the London Borough of Barking and Dagenham (chat, service cards, quick exit, accessibility aids, advisor summary).
2. **London Help Finder v1** (11 December 2026): all of London, plus "Free things to do" for children.

**New for Merry Shipmas:** everything listed in "What I built this week" above, and new services (free school meals, social tariffs, water help, Council Tax Reduction, prescriptions, PIP, Attendance Allowance, Carer's Allowance, Freedom Pass, StreetLink, Samaritans).

## Limits and what's next

- The built-in assistant uses keywords, so it can miss unusual wording. The free AI assistant fixes this when a key is set.
- AI answers can be wrong. The assistant says it is automated, suggests only checked services, and tells people to check details with each service.
- Service details were checked on 19 December 2026 and need regular review.
- Coverage is national and London-wide services plus a link to each council's help pages. Local services are not yet listed borough by borough.
- Results are matches, not promises: providers decide eligibility.
- Translation uses Google Translate, so quality varies by language.
- Next: test with residents and advisers, list local services borough by borough (starting with Barking and Dagenham, Newham and Tower Hamlets), switch on AI matching over the verified records, a support worker version, and sharing a plan with a trusted person.

## Licence

MIT. See [LICENSE](LICENSE).
