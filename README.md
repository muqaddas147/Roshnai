# Roshnai (روشنائی)

**An Urdu-first AI web app that explains confusing papers and messages in simple Urdu, reads them aloud, and warns about common scam signs.**

![Live demo](https://img.shields.io/badge/demo-live-0f6b4f)
![Built with](https://img.shields.io/badge/built%20with-JavaScript%20%7C%20Node.js-blue)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-orange)
![Hosting](https://img.shields.io/badge/hosting-Vercel-black)
![Hackathon](https://img.shields.io/badge/Bhimber%20AI%20Hackathon-2026-purple)

**Live app:** https://roshnai-dusky.vercel.app
*(Try it with sample documents only, because photos are sent to an AI service.)*

Built for the **Bhimber AI Hackathon 2026**, organised by Connect Kashmir.

---

## Contents
- [The problem](#the-problem)
- [Screenshots](#screenshots)
- [Features](#features)
- [How the scam check works](#how-the-scam-check-works)
- [How it works](#how-it-works)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Run it yourself](#run-it-yourself)
- [Privacy and limits](#privacy-and-limits)
- [Ideas for the future](#ideas-for-the-future)
- [SDGs](#sdgs)
- [Credits](#credits)

---

## The problem
Many people in remote Azad Kashmir cannot easily understand English or formal documents. They miss deadlines, pay the wrong amount, or fall for fake SMS and WhatsApp scams. Often they have to depend on someone else to read their papers for them.

## Screenshots

### Scam warning on a fake OTP message
![Scam warning](screenshots/scam-warning.png)

### A document explained in simple Urdu
![Document explanation](screenshots/explanation.png)

### Simple start screen
![Home screen](screenshots/home.png)

## Features

**Understand**
- Photo or screenshot (up to 3 pages of one document) -> plain Urdu explanation, key facts and next steps
- Works with bills, notices, letters, bank and mobile messages, prescriptions (only what is written) and forms
- Ask questions about the paper: one-tap question chips, typing, or voice
- Deadline reminder as a calendar (.ics) file

**Stay safe**
- Scam check with 9 red flags and quoted evidence from the message
- Emergency guide for people who already shared an OTP or sent money
- FAQ with plain-language safety advice

**Easy to use**
- Urdu voice (browser text-to-speech) at slow or normal speed, with an in-app voice setup guide
- WhatsApp share and copy buttons
- Large-text mode for older users
- Clear messages for offline, busy and too-large-image situations

## How the scam check works
The AI reads the message and fills a checklist of red flags. **Fixed rules in the server code, not the AI, then decide the risk level.** This keeps the result predictable, and a neatly written fake cannot talk its way past the rules.

| Red flag | What it looks for |
|---|---|
| `asks_secret` | Asks you to send or enter an OTP, PIN, password, CNIC or card details |
| `money_request` | Asks you to send money, pay a fee or "return" money |
| `urgency_threat` | Pressure or threats: "account will be blocked", legal action |
| `prize_reward` | Prizes, lotteries or aid money you did not ask for |
| `suspicious_link_contact` | Odd links, or contact through a personal mobile or WhatsApp number |
| `sender_mismatch` | Sender does not fit the organisation it claims to be |
| `bad_language` | Spelling or wording a real bank or government body would not use |
| `unexpected_offer` | Unrequested jobs, parcels, refunds or loans |
| `secrecy` | Tells you not to tell anyone or not to visit the office |

| Risk level | Rule |
|---|---|
| 🚨 Likely scam | `asks_secret` or `money_request` found, or 3 or more flags |
| ⚠️ Possible | 1 or 2 flags found |
| 🔎 Needs verification | SMS, WhatsApp, email or social message with no flags |
| ✅ No warning signs | Printed bill or letter with no flags |

A message is **never** shown as simply "safe", because a picture cannot prove that a sender is genuine. The app tells users to verify through the organisation's official number or app, never the number inside the message.

## How it works

```mermaid
flowchart LR
    A["Phone browser: photos resized"] --> B["api/explain: Vercel serverless function"]
    B --> C["Google Gemini API"]
    C --> B
    B --> D["Scam rules and output cleaning"]
    D --> A
```

1. The browser shrinks the photos so they upload fast on slow internet.
2. The `/api/explain` serverless function keeps the API key secret and sends the photos to Gemini.
3. The function tries a list of models and moves to the next one if a model is unavailable, busy or out of free quota.
4. The scam risk is computed from the red flags, and every field is cleaned before it is returned.
5. The browser shows the result in Urdu, with voice, questions and sharing.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript (no framework) |
| Backend | Node.js serverless function on Vercel |
| AI | Google Gemini API (free tier) |
| Voice | Browser Speech Synthesis (text to speech) and Speech Recognition where supported |
| Hosting | Vercel, with GitHub for source control |

## Project structure

```
Roshnai/
├── index.html          # the whole interface and its logic
├── api/
│   └── explain.js      # serverless function: AI call, scam rules, cleaning
├── package.json
├── screenshots/        # images used in this README
└── README.md
```

## Run it yourself

1. Fork this repository and import it into [Vercel](https://vercel.com).
2. Get a free API key from [Google AI Studio](https://aistudio.google.com).
3. In Vercel, add the environment variables:

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | Yes | Your Gemini API key (never put it in the code) |
| `GEMINI_MODEL` | No | A model to try first. If unavailable, the app falls back to others |

4. Deploy and open the link. Add `?debug=1` to the link to see technical error messages.

**Run locally**
```bash
npm install -g vercel
# create a file named .env.local containing: GEMINI_API_KEY=your_key_here
vercel dev
```

## Privacy and limits
- **The AI can make mistakes.** Always check amounts and dates against the original paper.
- **It reports warning signs but cannot confirm that a message is genuine.**
- **Photos are not stored by the app,** but they are sent to an AI service to be read. On free AI tiers, submitted content may be used by the provider to improve its products (check the provider's current terms), so hide CNIC numbers and other private details, and use sample documents for demos.
- It does not give medical, legal or financial advice. For prescriptions it only explains what is written.
- Urdu voice depends on the phone having an Urdu text-to-speech voice. The app includes setup steps.
- Basic rate limiting protects the free quota, so the app may sometimes ask you to try again in a minute.
- It is a prototype, not a finished public service.

## Ideas for the future
- Server-side Urdu voice, so every phone sounds the same without setup
- Roman Urdu and English output
- Installable app experience
- Testing with real users in the community and improving the prompts from their feedback

## SDGs
- **SDG 10:** Reduced Inequalities
- **SDG 4:** Quality Education

## Credits
- **Author:** Muqaddas Khizar, Software Engineering student ([GitHub](https://github.com/muqaddas147) · [Portfolio](https://muqaddas147.github.io/))
- Built for the Bhimber AI Hackathon 2026 by Connect Kashmir
- AI: Google Gemini API. Hosting: Vercel
- Code written with help from an AI assistant (Claude by Anthropic), which the hackathon allowed
