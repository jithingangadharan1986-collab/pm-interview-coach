# PM Interview Coach

AI interview coach for product managers, powered by Claude (Anthropic API).

- `public/index.html` is the whole frontend (static)
- `api/chat.js` is a serverless function that calls the Anthropic API with the server-side key

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: Add New, then Project, import the repo, keep the "Other" framework preset.
3. Add the environment variable `ANTHROPIC_KEY` with your Anthropic Console key.
4. Deploy.

## Run locally

    npm i -g vercel
    vercel dev
