# Login Page

A self-contained responsive login page (username, password, sign-in button) built to be
deployed as a static site on Vercel.

## Files

- `index.html` — the entire app (HTML, CSS and JavaScript inline)
- `vercel.json` — Vercel static site config (`cleanUrls`, no trailing slash)

## Test hooks

The page exposes `data-test` attributes so Playwright tests can drive it directly:

| Selector | Element |
| --- | --- |
| `[data-test="login-container"]` | Card wrapper |
| `[data-test="username"]` | Username input |
| `[data-test="password"]` | Password input |
| `[data-test="login-button"]` | Sign-in button |
| `[data-test="message"]` | Error / success banner |
| `[data-test="success-view"]` | Post-login confirmation |

Demo credentials: `standard_user` / `tta_secret`.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
npx serve login-page
```

## Deploy to Vercel

One-time login (interactive):

```bash
vercel login
```

Deploy to production from the repository root:

```bash
vercel deploy login-page --prod --yes
```

The first deploy links a new Vercel project named after the folder (`login-page`) and
prints the production URL. Subsequent deploys reuse the same project.
