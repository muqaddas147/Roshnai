# Roshnai (روشنائی)

An Urdu-first AI web app that explains confusing papers and messages in simple Urdu, reads them aloud, and warns about scam signs. Built for the Bhimber AI Hackathon 2026 (Connect Kashmir).

## The problem
Many people in remote Azad Kashmir cannot easily understand English or formal documents. They miss deadlines, pay wrongly, or fall for fake SMS and WhatsApp scams.

## What it does
- Photo or screenshot (up to 3 pages) -> plain Urdu explanation, key facts and next steps
- Scam check: 9 red flags with quoted evidence. The risk level is decided by fixed rules in the server code, not by the AI. A message is never shown as simply "safe", because a picture cannot prove a sender is genuine
- Urdu voice (browser text-to-speech), slow or normal speed, with an in-app voice setup guide
- Ask questions about the paper (one-tap chips, typing, or voice)
- Deadline reminder (.ics calendar file), WhatsApp share, copy
- Emergency guide if the user already shared an OTP or money, FAQ, large-text mode

## How it works
Browser (resizes photos) -> /api/explain (Vercel serverless function, keeps the key secret) -> Google Gemini API -> cleaned JSON -> Urdu interface.

## Tech
HTML, CSS and JavaScript, Node.js serverless function on Vercel, Google Gemini API (free tier). Code written with help from an AI assistant (Claude).

## Run it yourself
1. Fork this repo and import it into Vercel
2. Add the environment variable GEMINI_API_KEY (from Google AI Studio)
3. Optional: GEMINI_MODEL to choose a model
4. Open the deployed link. Add ?debug=1 to the link to see technical errors

## Limits
- AI can make mistakes. Amounts and dates must be checked against the original paper
- It reports warning signs but cannot confirm that a message is genuine
- Photos are not stored by the app, but they are sent to an AI service. Hide private details first
- Voice depends on the phone having an Urdu text-to-speech voice

## SDGs
SDG 10 (Reduced Inequalities), SDG 4 (Quality Education)
