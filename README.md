# ResumeRound web

The frontend for [ResumeRound](https://github.com/mukundanvs/resume-round): upload a resume, see
what is removed from it, and practise an interview built from your own projects and skills.

**Live:** https://resume-powered-interview-coach.lovable.app

![Landing page](docs/landing.png)
![Practice room](docs/practice.png)

## What it does

- Uploads a PDF (2 MB limit) with an optional name field, and calls the API.
- Shows the redacted resume as a paper sheet, with removed details as black bars.
- Practice room: one question at a time, an answer timer, and a reveal for what a good answer covers.
- Light and dark themes (the paper stays paper in both), keyboard accessible, responsive.
- Demo mode: "Use the sample resume" works without the API.

## Built with

React, TypeScript, TanStack Start, Tailwind CSS, Vite and Vitest. The first version was generated
with Lovable from a written design brief, then reviewed and edited by hand.

## Run it

```bash
npm install
npm run dev
npm test
npm run build
```

In development the app calls the API at `http://127.0.0.1:8000`, so run the backend locally
(see the backend README). The published build calls `https://resume-round-api.onrender.com`.
Set `VITE_API_URL` to override either.

## Notes

The hosted API sleeps when idle, so the first upload can take up to a minute. The upload screen says so.

## Licence

MIT