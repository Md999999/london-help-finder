# London Help Finder 2.0

A friendly, mobile-first web app that helps anyone in London find free support. People describe their situation in their own words, in any language, and get matched to real services for money, food, housing, health, mental health, safety, older people and carers. It then helps them act on it with a saved plan, phone scripts and reminders.

Built by Mosope Dada for Merry Shipmas, December 2026.

**Live link:** https://md999999.github.io/london-help-finder/ (runs in offline mode; AI features work in the Claude version)

![Home screen](docs/screenshots/01-home.png)

## The problem

Billions of pounds in benefits and support go unclaimed in Great Britain every year. People often don't know what exists, don't understand the jargon, feel nervous about calling, or give up halfway. London adds another layer: 33 different councils, each with its own schemes.

## What it does

| Feature | What it gives people |
|---|---|
| Chat in any language | Type or speak your situation. The app picks 2 to 5 services from a checked list of real London and national services and explains why each one fits you. |
| Borough picker | Choose one of the 32 boroughs or the City. Your own council's website appears in results. |
| My help plan | Save any card, tick steps off, keep notes, copy the plan or send it on WhatsApp. |
| Reminders | Turn a plan step into a calendar file (.ics) with a 15 minute alert. |
| "What do I say?" | A short, polite phone script for each service. With AI on, it fits the person's own situation. |
| Money you might be missing | A tick-box checker for often missed help: free school meals (expanded to all Universal Credit families from September 2026), social tariffs, Council Tax Reduction, free prescriptions, PIP, Attendance Allowance, Carer's Allowance, Freedom Pass. |
| Winter and Christmas help | Shown from November to March: warm spaces, heating bills, StreetLink, food banks closing over Christmas, helplines open on Christmas Day. |
| Jargon buster | 22 confusing words from letters and forms, explained in plain English. |
| Free things for kids | An "I'm bored!" idea button and filterable free museums, clubs and activities. |
| Help others | Donate, volunteer, befriend or report someone sleeping rough. |
| Accessibility | Simple words mode, bigger text, high contrast, read aloud, breathing exercise, 44px touch targets. |

## Safety by design

- **Quick exit** button on every screen, plus pressing Esc twice. Both clear the screen and open BBC Weather.
- **Abuse detection without the word "abuse".** Rules catch phrases like "checks my phone" or "takes my money" and always put a human helpline and 999 first, even if the AI is unavailable.
- **No promises.** The app says "you may be able to get", never "you will get". Councils and advisors decide eligibility.
- **Never invents services.** The AI may only choose from the built-in directory by id.
- **Privacy.** The chat is not stored. The plan, notes and borough stay in the person's own browser (localStorage). People are told not to type names, addresses or bank details.

## How it works

```
Person types or speaks
      |
      v
AI (when running inside Claude) ---- fails or offline? ----> keyword matcher
      |                                                         |
      +----------------> safety rules always run <--------------+
                                |
                                v
            Service cards  ->  Save to plan  ->  Script / reminder / share
```

## Tech stack

- One self-contained `index.html`: HTML, CSS and plain JavaScript. No build step, no framework, no backend.
- Fonts: Nunito and Atkinson Hyperlegible (Google Fonts). Atkinson Hyperlegible was designed for readers with low vision.
- Built with Claude and hosted as a Claude artifact. Inside Claude, the page uses Claude's page capabilities: `sample` (AI matching and scripts), `dictation` (speech to text), `tts` (read aloud), `downloads` (calendar reminders) and `db` (feedback).
- **Outside Claude** (for example GitHub Pages) it still works fully in **offline mode**: matching uses the built-in keyword and safety rules, and every other feature works the same.

## Run it

Open `index.html` in any browser. That's it.

To host on GitHub Pages: Settings > Pages > Deploy from branch > `main` / root.

## Demo evidence

| | |
|---|---|
| ![Card with phone script](docs/screenshots/02-matched-card-with-script.png) | ![Help plan](docs/screenshots/03-help-plan.png) |
| ![Money check](docs/screenshots/04-money-check.png) | ![Winter help](docs/screenshots/05-winter-help.png) |
| ![Jargon buster](docs/screenshots/06-jargon-buster.png) | ![Safety response](docs/screenshots/07-safety-response.png) |

Tested on a 390px phone-sized screen with Playwright: no script errors, no sideways scrolling.

## Earlier code this builds on

This entry started from my own earlier prototypes:

1. **Barking Help Finder**: the first version for the London Borough of Barking and Dagenham. It had the chat, service cards, quick exit, accessibility aids and the advisor summary.
2. **London Help Finder v1** (11 December 2026): expanded to all of London and added the "Free things to do" section for children.

**New in 2.0 (built for Merry Shipmas):** borough picker with all 33 council links, My help plan with progress, notes, WhatsApp sharing and calendar reminders, "What do I say?" phone scripts, the Money you might be missing checker, Winter and Christmas help, the Jargon buster, the Help others section, Esc twice quick exit, new services (free school meals, social tariffs, water help, Council Tax Reduction, prescriptions, PIP, Attendance Allowance, Carer's Allowance, Freedom Pass, StreetLink, Samaritans) and safer handling of rough sleeping reports.

## Limits and what's next

- Service details were checked on 19 December 2026 and can go out of date. A next step is a monthly check, or pulling from an open directory.
- Offline matching is keyword-based, so it can miss unusual wording. The AI mode is much better.
- Ideas for 3.0: translate the whole page, an "open now" filter, a version for support workers, and sharing a plan with a trusted person.

## Licence

MIT. See [LICENSE](LICENSE).
