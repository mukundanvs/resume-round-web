<div align="center">

# 🎯 ResumeRound · Web

### From résumé to interview practice — with privacy built in.

**Upload a résumé. Review what gets redacted. Practise questions grounded in your own experience.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TanStack](https://img.shields.io/badge/TanStack-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)](https://tanstack.com/)
[![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

**[🚀 Live Demo](https://resume-powered-interview-coach.lovable.app)** · **[⚙️ Backend Repository](https://github.com/mukundanvs/resume-round)** · **[🛠️ Get Started](#-getting-started)**

</div>

---

## ✨ Overview

**ResumeRound Web** is the interactive frontend of [ResumeRound](https://github.com/mukundanvs/resume-round), a résumé-powered interview practice project. It pairs a readable, paper-like résumé preview with an interview practice room — helping users see which personal details were removed before working through questions based on their skills and projects.

<div align="center">

### 📸 Application Preview

<img src="docs/landing.png" alt="ResumeRound landing and upload screen" width="90%" />

*Upload your résumé or explore the experience with the sample résumé.*

<img src="docs/practise.png" alt="ResumeRound interview practice room" width="90%" />

*Practise one question at a time while reviewing your redacted résumé.*

</div>

## 🌟 Features

| Feature | What it does |
| :--- | :--- |
| 📄 **PDF upload** | Accepts a résumé PDF (up to 2 MB) and an optional name. |
| 🔒 **Redaction preview** | Displays removed personal details as black bars on a paper-style sheet. |
| 🎤 **Interview practice** | Presents one question at a time, with an answer timer. |
| 💡 **Answer guidance** | Reveals what a strong answer should cover. |
| 🧪 **Sample résumé** | Explore the experience without connecting to the backend. |
| 🌓 **Accessible interface** | Responsive design, keyboard access, and light/dark themes. |

## 🔄 How It Works

```mermaid
flowchart LR
    A["📄 Upload résumé"] --> B["⚙️ ResumeRound API"]
    B --> C["🔒 Redacted text + skills"]
    C --> D["🎯 Interview questions"]
    D --> E["💬 Practice room"]
```

**Privacy first:** the backend processes résumé content in memory and returns redacted text for inspection. Redaction is best-effort, so review the displayed text before relying on it to hide every personal detail.

## 🧰 Tech Stack

| Layer | Tools |
| :--- | :--- |
| **Interface** | React 19, TypeScript |
| **Routing / application** | TanStack Router, TanStack Start |
| **Styling** | Tailwind CSS |
| **Build tooling** | Vite |
| **Testing** | Vitest, Testing Library |
| **Backend integration** | ResumeRound FastAPI service |

## 🚀 Getting Started

**Prerequisites:** Node.js and npm; run the [backend](https://github.com/mukundanvs/resume-round) separately for live uploads.

```bash
git clone https://github.com/mukundanvs/resume-round-web.git
cd resume-round-web
npm install
npm run dev
```

For checks and production builds:

```bash
npm test
npm run lint
npm run build
```

### 🔌 API Configuration

The frontend uses `http://127.0.0.1:8000` for local development and `https://resume-round-api.onrender.com` in the published build. Override the endpoint with:

```env
VITE_API_URL=http://127.0.0.1:8000
```

> **Deployment note:** The free hosted API may sleep while idle, so the first live upload can take up to a minute. The **sample résumé** flow does not require the API.

## 📁 Project Structure

```text
src/
├── components/     # Upload, résumé preview, and practice UI
├── hooks/          # Reusable React hooks
├── lib/            # API and application helpers
├── routes/         # TanStack file-based routes
└── styles.css      # Application styling
docs/               # Screenshots used in this README
public/             # Static assets
```

## 🔗 Part of the ResumeRound Project

| Component | Repository |
| :--- | :--- |
| 🖥️ Frontend | **You are here** |
| ⚙️ Backend / API | [mukundanvs/resume-round](https://github.com/mukundanvs/resume-round) |

## 📜 License

MIT.

---

<div align="center">

Built by [**Mukundan V S**](https://github.com/mukundanvs) · **[Try ResumeRound →](https://resume-powered-interview-coach.lovable.app)**

</div>
