# TokenLens

> The team observability platform for AI/LLM costs. See every token. Save every dollar.

A premium SaaS website + dashboard for tracking OpenAI and Anthropic API spend, built with **React + Vite + Tailwind CSS**.

---

## What's inside

- **5 marketing pages** — Home, Product, Pricing, Docs, About
- **2 auth pages** — Login & Signup with full validation, password strength meter
- **6 dashboard pages** — Overview, Live Calls, Models, Optimize, Team, Profile
- **Real persistence** — accounts, profiles, and tracked calls saved to `localStorage`
- **Per-account synthetic data** — every signup gets a deterministic 30-day call history
- **Charts everywhere** — area, pie, bar, animated tickers (Recharts)
- **Full responsive design** with sidebar that collapses on mobile

## Stack

| | |
|---|---|
| Framework | React 18 + Vite 5 |
| Routing | React Router v6 |
| Styling | Tailwind CSS 3 |
| Charts | Recharts |
| Animation | Framer Motion + native CSS |
| Fonts | Fraunces (display) · Geist (body) · JetBrains Mono |
| Persistence | localStorage with JSON helpers |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:5173
```

## What to try

1. Go to `/signup`, create an account (any email + 8+ char password with letters & numbers)
2. You'll land on `/app/overview` with a fully populated dashboard seeded from your email
3. Click **Live calls** to see filterable API call history (~1,000+ entries)
4. Click **Models** to compare cost share and latency across all 6 models
5. Click **Optimize** to see AI recommendations totaling ~$629/mo savings
6. Click **Profile** to edit your name/company/budget — changes persist on refresh
7. Click **Refresh** in the top bar to simulate fresh API calls landing in real-time
8. Sign out and sign back in — your data is still there

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
tokenlens/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/         # Reusable UI primitives
│   │   ├── AppShell.jsx    # Authenticated dashboard layout (sidebar + header)
│   │   ├── Masthead.jsx    # Top nav for marketing pages
│   │   ├── Footer.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Avatar.jsx
│   │   ├── CodeBlock.jsx
│   │   ├── NumberTicker.jsx
│   │   ├── Stamp.jsx
│   │   └── CTAStrip.jsx
│   ├── icons/
│   │   └── index.jsx       # 24 hand-tuned SVG icons
│   ├── lib/
│   │   ├── AuthContext.jsx # Auth state + signup/login/logout/updateProfile
│   │   ├── auth.js         # Validation, password hashing, key generation
│   │   ├── data.js         # Synthetic call generator (deterministic per email)
│   │   └── storage.js      # localStorage abstraction layer ("database")
│   ├── pages/
│   │   ├── Home.jsx        # Hero + problem + pillars + dashboard preview
│   │   ├── Product.jsx     # Feature grid + comparison table
│   │   ├── Pricing.jsx     # 4 tiers + FAQ
│   │   ├── Docs.jsx        # Quickstart + SDK reference
│   │   ├── About.jsx       # Origin story + principles
│   │   ├── Auth.jsx        # Login + Signup (mode prop)
│   │   └── app/
│   │       ├── Overview.jsx  # KPIs + charts + recommendations
│   │       ├── Calls.jsx     # Filterable call ledger
│   │       ├── Models.jsx    # Per-model cost & latency
│   │       ├── Optimize.jsx  # AI recommendations
│   │       ├── Team.jsx      # Team list with roles
│   │       └── Profile.jsx   # Editable profile + API key + danger zone
│   ├── styles/
│   │   └── index.css       # Tailwind directives + custom utilities
│   ├── App.jsx             # Top-level routes
│   └── main.jsx            # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Design language

This is **not** a generic dark-purple SaaS site. The aesthetic is **editorial newspaper**:

- **Typography** — Fraunces (display serif) paired with Geist (body) and JetBrains Mono (data)
- **Palette** — cream paper (`#fafaf7`), ink black (`#0a0a0a`), signature accent orange (`#ff5b1f`), moss green, gold
- **Composition** — 3px double rules, drop caps, dateline strips, "Section A/B/C" framing, "Edition № 0427" stamps
- **Motion** — staggered hero reveals, ticker animations, scrolling provider marquees, brutalist hover shadows
- **Texture** — grain overlay (SVG noise), gradient mesh backgrounds, hand-tuned SVG icons

## Security notes

This is a demo with localStorage-backed auth. Passwords use a non-cryptographic hash (`lightHash`) so they aren't stored in plaintext, but **for production** you would swap `src/lib/AuthContext.jsx` for a real backend (bcrypt + JWT + HTTPS).

The validation layer (`src/lib/auth.js`) — email format, password strength, input sanitization — works the same in either mode.

---

© MMXXVI TokenLens, Inc. · Built with Claude.
