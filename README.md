# London Help Finder

A friendly, mobile-first web app that helps anyone in London find free support. People describe their situation in their own words, in any language, and get matched to real services for money, food, housing, health, mental health, safety, older people and carers. It then helps them act: a saved plan, phone scripts, reminders, and a **live check** where an agent opens the service's website on its own computer to see if it's up and what it says about opening hours.

Built by Mosope Dada for **Merry Shipmas**, December 2026.
**Challenge:** Open Build. **Power-ups:** Nebius (AI model) and Luxor (agent's computer).

**Live link:** _add your Vercel link here once deployed_

![Home screen](docs/screenshots/01-home.png)

## Open Build: one person, one problem

**The person:** a Londoner who is struggling (money, food, a cold home, feeling unsafe) and doesn't know what help exists or what to say when they call.

**The shortest path:** type one sentence, in any language, with no sign-up → get 2 to 5 real services with why each fits, a script for what to say, and a live check that the website is up.

Anyone can try it without an account. Nothing they type is stored.

## Nebius power-up: the AI model

The chat runs on an open model through **Nebius Token Factory**.

- **Code:** [`api/match.js`](api/match.js) builds the prompt and [`api/_lib/common.js`](api/_lib/common.js) (`nebiusChat`) calls Token Factory's OpenAI-compatible endpoint `https://api.tokenfactory.nebius.com/v1/chat/completions`.
- **Model ID:** set with the `NEBIUS_MODEL` environment variable. Default: `zai-org/GLM-5.3-Flash`.
- **Shown live in the app:** under every AI reply, for example *"Answered by zai-org/GLM-5.3-Flash on Nebius Token Factory in 1.4 s"*. The model name comes from Token Factory's own response and the time is measured on the server for that request. The live check summary shows them too.
- **Guardrails:** the model can only pick services by id from a checked directory ([`api/_lib/directory.json`](api/_lib/directory.json)); any id it invents is dropped. Abuse and crisis safety rules run in the browser whatever the model says.
- **Key safety:** `NEBIUS_API_KEY` lives only in the hosting dashboard. It is never in this repo or sent to the browser. A per-visitor rate limit protects the token bill.

## Luxor power-up: the agent's computer

Every service card with a website has a **Live check** button.

- **Code:** [`api/check.js`](api/check.js) uses the Luxor SDK (`@luxorai/sandbox`) to start a fresh **Luxor Sandbox**, a real Linux machine.
- **The task:** inside the sandbox, an agent script opens the service's official website, checks it loads, reads the page title and pulls out lines about opening hours, Christmas, bank holidays or closures. Nebius then turns those lines into one plain sentence.
- **The result back in the app:** the card shows *"Live check: website is up"*, the summary, the lines it found, the time it took and which domain the sandbox was allowed to reach.
- **Safety:** the sandbox can only visit websites already in the directory, and its network is locked to that one site's domain with Luxor's egress allowlist (`allowDomains`). No inbound access. The sandbox is closed after every check.
- **Why it matters:** service details go out of date, especially over Christmas. A live check means people find out a food bank is closed *before* they travel.

![Live check](docs/screenshots/08-live-check.png)

## All features

| Feature | What it gives people |
|---|---|
| Chat in any language | Type or speak your situation; get matched services with reasons. |
| Live check (Luxor) | An agent checks the service's website right now in a sandbox. |
| Model and timing (Nebius) | Every AI answer shows the model name and response time. |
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
Browser (index.html)
  │  message, borough            ┌───────────────────────────────┐
  ├──────────── POST /api/match ─►  Nebius Token Factory (open model)
  │  ◄── picks + model + ms ─────┘  only ids from directory.json
  │
  │  "Live check" on a card       ┌───────────────────────────────┐
  ├──────────── POST /api/check ─►  Luxor Sandbox (Linux VM)
  │                               │  egress locked to that website
  │                               │  agent fetches page, finds hours
  │  ◄── up/down + summary ──────┘  Nebius summarises in plain English
  │
  └── no server? → offline mode: keyword matcher, every other feature still works
```

## Tech stack

- **Front end:** one `index.html`, plain HTML, CSS and JavaScript. No framework or build step. Fonts: Nunito and Atkinson Hyperlegible.
- **Server:** two Vercel serverless functions in `api/` (Node 22).
- **AI:** Nebius Token Factory, OpenAI-compatible API.
- **Agent computer:** Luxor Agent Cloud via `@luxorai/sandbox`.
- Also runs as a Claude artifact, where it uses Claude's page capabilities instead.

## Deploy your own (Vercel)

1. Import this GitHub repo at vercel.com/new. No build settings needed.
2. In **Settings > Environment Variables**, add:
   - `NEBIUS_API_KEY`: from Nebius Token Factory > API keys
   - `NEBIUS_MODEL`: a current chat model ID from the Token Factory catalog (optional)
   - `LUXOR_API_KEY`: a Luxor API key starting with `lx_`
3. Deploy. Open `/api/health` to check: it shows `true` for each power-up that has a key (never the key itself).

Without keys, the site still works in offline mode. To run locally without a server, just open `index.html`.

If you edit services in `index.html`, run `npm run directory` to refresh the server's copy.

## Demo evidence

| | |
|---|---|
| ![Card with phone script](docs/screenshots/02-matched-card-with-script.png) | ![Help plan](docs/screenshots/03-help-plan.png) |
| ![Money check](docs/screenshots/04-money-check.png) | ![Winter help](docs/screenshots/05-winter-help.png) |
| ![Jargon buster](docs/screenshots/06-jargon-buster.png) | ![Safety response](docs/screenshots/07-safety-response.png) |

The screenshots of the AI reply and live check were taken in a local test with stand-in services; the live demo uses the real Nebius and Luxor APIs.

## What I built this week

Starting from my earlier prototypes, this week I added the borough picker, help plan with reminders and WhatsApp sharing, phone scripts, the money checker, winter help, jargon buster and help-others section, then moved the AI onto an open model on Nebius Token Factory and added Luxor Sandbox live checks.

## One thing I learned

_Write this in your own words before submitting._

## Earlier code this builds on

1. **Barking Help Finder**: the first version, for the London Borough of Barking and Dagenham (chat, service cards, quick exit, accessibility aids, advisor summary).
2. **London Help Finder v1** (11 December 2026): all of London, plus "Free things to do" for children.

**New for Merry Shipmas:** everything listed in "What I built this week" above, the `api/` server, and new services (free school meals, social tariffs, water help, Council Tax Reduction, prescriptions, PIP, Attendance Allowance, Carer's Allowance, Freedom Pass, StreetLink, Samaritans).

## Limits and what's next

- Live checks read the page's text, so they can miss hours shown only in images or PDFs.
- Service details were checked on 19 December 2026; live checks help but don't replace a regular review.
- Next: translate the whole page, an "open now" filter, a support worker version, sharing a plan with a trusted person.

## Licence

MIT. See [LICENSE](LICENSE).
