# ResumeRound

ResumeRound gives students interview questions based on their resume. Personal names, email
addresses, phone numbers, and links are redacted before the practice session is shown.

## Run locally

Install dependencies and start the development server:

```sh
bun install
bun run dev
```

## Resume service

The browser sends PDFs to the configured resume service. Set `VITE_API_URL` to change its base
URL; the default is `http://127.0.0.1:8000`. The app sends `POST /questions` as multipart form
data with a required `file` and an optional `name`.

Use the sample-resume link on the page to try the full practice flow without the service. A failed
service request is shown as an error; it never switches to sample data automatically.

The frontend does not save resume files or use accounts, analytics, or a database.

## Tests

```sh
bun run test
```