# DevPro — Plug-and-Play Developer Portfolio

A dark, terminal-themed developer portfolio with a real Node/Express backend. Clone it, edit **one config file**, and push to GitHub — the whole site (content, projects, skills, GitHub stats, working contact form) is driven from `public/js/config.js`, no HTML editing required.

## What's included

- **Frontend** — responsive static site (`public/`), no build step, no framework needed.
- **Backend** — Express server (`server.js`) that:
  - serves the frontend
  - proxies the GitHub API so your **contribution graph and pinned repos load live** (no client-side rate limits, no exposed tokens)
  - handles the **contact form** and emails submissions to you via SMTP (Gmail, Outlook, or any SMTP provider), with a local JSON fallback log if you haven't set up email yet
  - has basic bot protection (honeypot field + rate limiting)

## 1. Run it locally

```bash
git clone <your-repo-url>
cd <your-repo>
npm install
cp .env.example .env
npm start
```

Visit `http://localhost:3000`. The site works immediately — the contact form logs submissions to `data/messages.json` until you configure real email delivery (step 3).

## 2. Make it yours

Edit **`public/js/config.js`** — every piece of content on the page (your name, bio, socials, skills, projects, education, contact links) lives there as plain data. Nothing else needs to change.

To pull your live GitHub contribution graph and pinned repos, set:
```js
githubUsername: 'your-github-username',
```
If you'd rather keep your own curated project list instead of auto-pulled repos, just keep entries in `projectsFallback` — the site only pulls live repos if that array is empty.

Swap colors/fonts in `public/css/style.css` (all theme colors are CSS variables at the top of the file).

## 3. Turn on the contact form (optional but recommended)

In `.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your.email@gmail.com
SMTP_PASS=your_app_password
CONTACT_TO_EMAIL=your.email@gmail.com
```
For Gmail, generate an **App Password** at myaccount.google.com → Security → 2-Step Verification → App passwords (a normal Gmail password won't work). Any other SMTP provider — Outlook, Zoho, Resend, SendGrid's SMTP relay, etc. — works the same way, just swap the host/port.

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
`.env` is already git-ignored, so your credentials never get committed.

## 5. Deploy

Any Node host works. Two easy free options:

**Render**
1. New → Web Service → connect your GitHub repo
2. Build command: `npm install` · Start command: `npm start`
3. Add your `.env` values under Environment
4. Deploy — Render gives you a live URL

**Railway**
1. New Project → Deploy from GitHub repo
2. Add the same environment variables
3. Railway auto-detects `npm start`

Both platforms redeploy automatically on every push to `main`.

## Project structure

```
.
├── server.js              # Express app entry point
├── routes/
│   ├── github.js           # GitHub API proxy (profile, contributions, repos) — cached 15 min
│   └── contact.js          # Contact form handler (email + local JSON fallback)
├── public/
│   ├── index.html           # Page shell — content is injected by main.js
│   ├── css/style.css        # All styling (theme vars at the top)
│   └── js/
│       ├── config.js         # ← EDIT THIS to customize the site
│       └── main.js           # Renders config.js into the DOM, handles carousel/form/nav
└── data/messages.json      # Auto-created local log of contact submissions (git-ignored)
```

## API reference

| Endpoint | Method | Description |
|---|---|---|
| `/api/github/:username/profile` | GET | Basic profile stats |
| `/api/github/:username/contributions` | GET | Daily contribution calendar (via github-contributions-api.jogruber.de) |
| `/api/github/:username/repos` | GET | Top 6 non-fork repos sorted by stars |
| `/api/contact` | POST | `{ name, email, message }` → sends email / logs locally |
| `/api/health` | GET | Uptime check |

## License

MIT — use it for your own portfolio freely.
