# NOVA® | Creative Digital Studio

A modern, responsive agency homepage built with **Next.js (App Router)**, **React**, **Tailwind CSS v4** and **Lucide React**.

## Sections
1. **Hero** - introduction, tagline and call-to-action buttons
2. **Services** - UI/UX Design, Web Development, Brand Identity, Digital Marketing
3. **Portfolio** - Lumina, Vertex, Monochrome, Aura
4. **Contact** - form with name, email and message (validated, posts to `/api/contact`)

## Local assistant (no AI API)
The chat bubble in the corner is a rule-based assistant that runs fully in the browser. `lib/assistant.js` scores each question against keyword/phrase intents (with typo tolerance) and returns an answer plus an optional link to a page section. To teach it something new, add an entry to the `intents` array. `components/ChatAssistant.jsx` is the UI.

## Tech stack
- Next.js 16 (App Router), React 19, JavaScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- Lucide React icons
- `next/font` (Bricolage Grotesque + DM Sans)

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production
```bash
npm run build
npm start
```

## Project structure
```
app/
  api/contact/route.js   contact form endpoint
  globals.css            Tailwind import + colour/font tokens + animations
  icon.svg               favicon
  layout.js              root layout, fonts, metadata
  page.js                page composition
lib/
  assistant.js           assistant knowledge + matching logic
components/
  ChatAssistant.jsx  Navbar.jsx  Hero.jsx  Services.jsx  Portfolio.jsx  Contact.jsx  Footer.jsx  Reveal.jsx
```

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import it at https://vercel.com/new (framework is detected as Next.js).
3. Click **Deploy**. No environment variables are required.

## Contact form
`app/api/contact/route.js` validates the submission and logs it on the server. To send real emails, add a provider (Resend, Nodemailer or Formspree) inside that route.

## Palette
| Token | Hex |
|---|---|
| ink | #16123a |
| ink-2 / ink-3 | #1f1a52 / #2b2570 |
| flame (accent) | #ff6435 |
| lilac | #a99dff |
| mint | #7be0c3 |
| cream | #f7f2ea |
