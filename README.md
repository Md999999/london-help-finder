# London Help Finder

A friendly, mobile-first web app that helps anyone in London find free support. People describe their situation in their own words and get matched to real services for money, food, housing, health, mental health, safety, older people and carers. It then helps them act: a saved plan, phone scripts, reminders and a summary to show an advisor.

Built by Mosope Dada for **Merry Shipmas**, December 2026.
**Challenge:** Open Build. No sponsor power-ups: it runs entirely in the browser, with no accounts, keys or costs.

**Live link:** _add your Vercel link here once deployed_

![Home screen](docs/screenshots/01-home.png)

## Open Build: one person, one problem

**The person:** a Londoner who is struggling (money, food, a cold home, feeling unsafe) and doesn't know what help exists or what to say when they call.

**The shortest path:** type one sentence (or tap a picture), with no sign-up → get 2 to 5 real services, each with what it is, who it's for and how to reach it, plus a script for what to say on the phone.

Anyone can try it without an account. Nothing they type is stored.

## Optional extras already in the code (not used in this entry)

The repo also contains two switched-off server features, for anyone who deploys it with their own keys:

- **Live check** ([`api/check.js`](api/check.js)): an agent opens a service's website in a Luxor Sandbox and reports whether it's up and what it says about opening hours.
- **AI chat** ([`api/match.js`](api/match.js)): matching with an open model on Nebius Token Factory, showing the model name and response time.

Both need paid accounts, so the Merry Shipmas demo doesn't use them. Without keys, their buttons simply don't appear.

## All features

| Feature | What it gives people |
|---|---|
| Chat in any language | Type or speak your situation; get matched services with reasons. |
| Borough picker | All 32 boroughs and the City, with your council's own website. |
| My help plan | Save cards, tick steps off, notes, copy or send on WhatsApp. |
| Reminders | A calendar file (.ics) with a 15 minute alert. |
| "What do I say?" | A short phone script for each service. |
| Money you might be missing | Tick-box checker: free school meals (all Universal Credit families from September 2026), social tariffs, Council Tax Reduction, free prescriptions, PIP, Attendance Allowance, Carer's Allowance, Freedom Pass. |
| Winter and Christmas help | Warm spaces, heating bills, StreetLink, food banks over Christmas, helplines open on Christmas Day. |
| Jargon buster | 22 confusing words explained in plain English. |
| Free things for kids | "I'm bored!" button and free activities with filters. |
| Help others | Donate, volunteer, befriend or report someone sleeping rough. |
| Accessibility | Simple words, bigger text, high contrast, read aloud, breathing exercise. |

## Safety by design

- **Quick exit** on every screen, plus Esc twice.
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

| | |
|---|---|
| ![Card with phone script](docs/screenshots/02-matched-card-with-script.png) | ![Help plan](docs/screenshots/03-help-plan.png) |
| ![Money check](docs/screenshots/04-money-check.png) | ![Winter help](docs/screenshots/05-winter-help.png) |
| ![Jargon buster](docs/screenshots/06-jargon-buster.png) | ![Safety response](docs/screenshots/07-safety-response.png) |

## What I built this week

Starting from my earlier prototypes, this week I added the borough picker, help plan with reminders and WhatsApp sharing, phone scripts, the money checker, winter help, jargon buster and help-others section. I also built optional server features (Luxor live checks and Nebius AI chat) that switch on with keys, but kept the demo free to run.

## One thing I learned

_Write this in your own words before submitting._

## Earlier code this builds on

1. **Barking Help Finder**: the first version, for the London Borough of Barking and Dagenham (chat, service cards, quick exit, accessibility aids, advisor summary).
2. **London Help Finder v1** (11 December 2026): all of London, plus "Free things to do" for children.

**New for Merry Shipmas:** everything listed in "What I built this week" above, and new services (free school meals, social tariffs, water help, Council Tax Reduction, prescriptions, PIP, Attendance Allowance, Carer's Allowance, Freedom Pass, StreetLink, Samaritans).

## Limits and what's next

- The built-in matcher uses keywords, so it can miss unusual wording. The optional AI chat fixes this when switched on.
- Service details were checked on 19 December 2026 and need regular review.
- Next: translate the whole page, an "open now" filter, a support worker version, sharing a plan with a trusted person.

## Licence

MIT. See [LICENSE](LICENSE).
