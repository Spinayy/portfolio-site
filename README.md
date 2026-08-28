# DevPro — Static Portfolio (GitHub Pages)

This is the pure static version of the DevPro portfolio — no server, no build step, runs entirely on GitHub's own infrastructure via GitHub Pages.

## What's different from the full version

- No backend. GitHub contribution graph and pinned repos are fetched **directly from the browser** using GitHub's public, unauthenticated APIs.
- The contact form posts directly to **Formspree** (a free third-party form service) instead of an email server, since Pages can't run backend code.

## 1. Customize

Edit **`js/config.js`** — your name, bio, socials, skills, projects, education, and contact info all live there.

## 2. Set up the contact form (2 minutes)

1. Go to [formspree.io](https://formspree.io) and sign up free
2. Create a new form, copy the endpoint it gives you (`https://formspree.io/f/xxxxabcd`)
3. Paste it into `js/config.js`:
   ```js
   formspreeEndpoint: 'https://formspree.io/f/xxxxabcd',
   ```
4. Formspree's free tier gives you 50 submissions/month and emails them straight to your inbox — no other setup needed.

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 4. Turn on GitHub Pages

1. On your repo, go to **Settings → Pages**
2. Under "Build and deployment" → Source, choose **Deploy from a branch**
3. Branch: **main**, folder: **/ (root)** → Save
4. Wait ~1 minute, then refresh — GitHub shows you the live URL, something like:
   `https://<you>.github.io/<repo>/`

That's it — GitHub now serves and hosts the site for free. Every time you `git push` to `main`, the live site updates automatically within a minute or two.

## Notes & limits

- GitHub's unauthenticated REST API allows 60 requests/hour per visitor IP for the pinned-repos fetch. Fine for personal traffic levels; if you'd rather not depend on that limit at all, just fill in `projectsFallback` in `config.js` with your own curated project list — the live-repo fetch is automatically skipped when that array isn't empty.
- Custom domain: add a `CNAME` file at the root containing your domain, and point your DNS at GitHub's Pages IPs (instructions appear right in the Settings → Pages panel once you type your domain in).
- Want the contact form to email you directly instead of via Formspree, or want the GitHub stats proxied server-side? That's the full backend version — happy to hand that back over if you change your mind later.
