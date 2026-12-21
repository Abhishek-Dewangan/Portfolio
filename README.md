# Abhishek Dewangan — Portfolio

A modern, responsive personal portfolio for **Abhishek Dewangan**, Software Engineer specializing in backend engineering, cloud infrastructure, and GenAI.

## Highlights

- Fresh dark/light theme with persistent preference
- Modern responsive layout with subtle scroll reveals and animations
- Content driven from a single data file (`src/data/portfolio.js`)
- Experience, skills, company projects, and education updated from the latest resume
- Working contact form powered by EmailJS
- Resume button always opens the latest resume from Google Drive

## Tech Stack

- React 18
- Vite
- Vanilla CSS with custom properties
- React Icons
- EmailJS (`emailjs-com`)

## Getting Started

Requires Node.js 22+ (pinned in `.nvmrc` — run `nvm use` if you use nvm).

```bash
npm install
cp .env.example .env
```

Fill in the EmailJS credentials in `.env`:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Then start the app:

```bash
npm run dev
```

The app runs at [http://localhost:5173](http://localhost:5173).

> `.env` is git-ignored. Only `.env.example` is committed. Vite inlines `VITE_*` values into the production bundle at build time, so never put private server-side secrets in these variables. The EmailJS public key is safe to expose in client-side code.

## Build

```bash
npm run build     # outputs to build/
npm run preview   # preview the production build locally
```

## Deployment

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and deploys it to Netlify:

- **Pull requests** to `master` run the build only (CI check).
- **Pushes to `master`** and **manual runs** (Actions → "Build and Deploy to Netlify" → Run workflow) build and deploy to production.

Add these repository secrets in GitHub (**Settings → Secrets and variables → Actions**):

| Secret | Where to find it |
|---|---|
| `NETLIFY_AUTH_TOKEN` | Netlify → User settings → Applications → Personal access tokens |
| `NETLIFY_SITE_ID` | Netlify → Site configuration → General → Site details → Site ID |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS dashboard / `.env` |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS dashboard / `.env` |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS dashboard / `.env` |

## Project Structure

```
src/
├── assets/            # Images, project covers, and resume
├── components/        # Section components + styles
├── data/portfolio.js  # All portfolio content (EmailJS config read from env)
├── App.js
├── index.css          # Global theme tokens & shared styles
└── index.js
```

To update content, edit `src/data/portfolio.js`. The resume link is configured via `profile.resumeUrl` in that file and points to Google Drive.
