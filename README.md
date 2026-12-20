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
2. Type *I'm behind on rent and short of food* and enter the postcode *E15 1AA* (Newham).
3. Tap **Find help**. You get the Trussell food bank finder, Citizens Advice, the Shelter helpline and Newham Council, each with its source and the date it was checked.
4. Tap **Save all to my plan**, then open **My plan** and tick off steps.

## Open Build: one person, one problem

**The person:** a Londoner who is struggling (money, food, a cold home, feeling unsafe) and doesn't know what help exists or what to say when they call.

**The shortest path:** type one sentence (or choose a topic), with no sign-up → get 2 to 5 real services, each with what it is, who it's for and how to reach it, plus a script for what to say on the phone.

Anyone can try it without an account. Nothing they type is stored.

## Optional extras already in the code (not used in this entry)

The repo also contains two switched-off server features, for anyone who deploys it with their own keys:

- **Live check** ([`api/check.js`](api/check.js)): an agent opens a service's website in a Luxor Sandbox and reports whether it's up and what it says about opening hours.
- **AI chat** ([`api/match.js`](api/match.js)): matching with an open model on Nebius Token Factory, showing the model name and response time.

Both need paid accounts, so the Merry Shipmas demo doesn't use them. Without keys, their buttons simply don't appear.

## All features

The app shows **one thing at a time**: a picture-led home screen, then one focused view per topic, with a tab bar at the bottom. Long details sit behind "Tell me more".

| Feature | What it gives people |
|---|---|
| Search first | "What do you need help with?" in your own words, "Where in London?" (postcode or borough, looked up with postcodes.io), and a **Find help** button. |
| Browse by need | Nine topics in plain cards (Money, Food, Home and rent, Health, Wellbeing, Jobs and skills, then Disability, Older people and carers, Children and families behind "Show more topics"). |
| Need urgent help? | A red link on every page to 999 (and 55 if you can't speak), NHS 111, Samaritans, Shout, the domestic abuse helpline, Childline and StreetLink. |
| Language | A language picker that opens the live site through Google Translate. Chat replies match the language you write in when the AI is on. |
| Sources on every service | Each card shows its source website and the date it was last checked, and says the provider decides who can get help. |
| Chat in any language | Type or speak your situation; get matched services with reasons. |
| Accessibility toolbar | Read aloud and Easy Read at the top of every page; the settings button adds bigger text, calm mode, dyslexia-friendly spacing and high contrast. Remembered on the device. |
| Learn a trade or skill | A route map by age (7 to 13, 13 to 16, 16 to 18, 19+) and a trade picker (building, electrics, health and care, coding, cooking) showing how to start at home, at 16 and at 19+. |
| Who helps, and how (in About) | An infographic of how the UK Government, the Mayor and councils, charities and companies each help, with tap-to-open service cards. |
| Disability, neurodiversity and mental health | Scope, PIP, Access to Work, National Autistic Society, ADHD Foundation, YoungMinds, Blue Badge, Disabled Persons Railcard, Disabled Facilities Grant. |
| Money you might be missing | Tap-the-picture checker covering benefits, free school meals, social tariffs, energy hardship funds, disability support and free courses. |
| My help plan | "Save all to my plan" after each answer, a progress ring, notes, WhatsApp sharing, calendar reminders. |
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
Built-in matcher (keywords, ages, borough) + safety rules, all in the browser
      |
      v
Service cards  ->  Save to plan  ->  Phone script / reminder / share / advisor summary
```

Nothing is sent to a server. The only network requests are for fonts.

## Tech stack

- **Front end:** one `index.html`, plain HTML, CSS and JavaScript. No framework or build step. Fonts: Nunito and Atkinson Hyperlegible.
- **Hosting:** Vercel (static page; optional serverless functions in `api/` are switched off without keys).
- **Matching:** built-in keyword and safety rules in the browser, so no AI account or key is needed.
- **Optional (off in this demo):** Luxor Agent Cloud via `@luxorai/sandbox` for Live check.
- Also runs as a Claude artifact, where it uses Claude's page capabilities instead.

## Deploy your own (Vercel)

1. Import this GitHub repo at vercel.com/new. No build settings needed.
2. Environment variables:
   - None are needed. Optional: `LUXOR_API_KEY` switches on Live check, and `NEBIUS_API_KEY` (with `NEBIUS_MODEL`) switches on AI chat.
3. Deploy.

 To run locally without a server, just open `index.html`.

If you edit services in `index.html`, run `npm run directory` to refresh the server's copy.

## Demo evidence

Screenshots from the live prototype on a phone, 20 December 2026.

| | | |
|---|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Matched help](docs/screenshots/02-matched-help.png) | ![Help plan](docs/screenshots/03-help-plan.png) |
| **Home:** search, postcode and Call 999 | **Matched help** with source and checked date | **My help plan** |
| ![Urgent help](docs/screenshots/04-urgent-help.png) | ![Browse help](docs/screenshots/05-browse-help.png) | ![Money check](docs/screenshots/06-money-check.png) |
| **Urgent help** page | **Browse help:** topics and tools | **Money check** |
| ![Winter help](docs/screenshots/07-winter-help.png) | ![Easy Read](docs/screenshots/08-easy-read.png) | ![Dark mode](docs/screenshots/09-dark-mode.png) |
| **Winter help** | **Easy Read** mode | **Dark mode** |

## What I built this week

Starting from my earlier prototypes, this week I rebuilt the home page around one search box (with postcode lookup), added the urgent help page, language picker, voice input, the borough picker, help plan with reminders and WhatsApp sharing, phone scripts, the money checker, winter help, jargon buster and help-others section. I also built optional server features (Luxor live checks and Nebius AI chat) that switch on with keys, but kept the demo free to run.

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

- The built-in matcher uses keywords, so it can miss unusual wording. The optional AI chat fixes this when switched on.
- Service details were checked on 19 December 2026 and need regular review.
- Coverage is national and London-wide services plus a link to each council's help pages. Local services are not yet listed borough by borough.
- Results are matches, not promises: providers decide eligibility.
- Translation uses Google Translate, so quality varies by language.
- Next: test with residents and advisers, list local services borough by borough (starting with Barking and Dagenham, Newham and Tower Hamlets), switch on AI matching over the verified records, a support worker version, and sharing a plan with a trusted person.

## Licence

MIT. See [LICENSE](LICENSE).
