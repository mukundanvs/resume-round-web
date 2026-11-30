import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { DemoSheet } from "@/components/resumeround/DemoSheet";
import { Practice } from "@/components/resumeround/Practice";
import { ResumeSheet } from "@/components/resumeround/ResumeSheet";
import { ThemeToggle } from "@/components/resumeround/ThemeToggle";
import { UploadPanel } from "@/components/resumeround/UploadPanel";
import type { ResumeQuestionsResponse } from "@/lib/api";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ResumeRound — private interview practice" },
      {
        name: "description",
        content:
          "Practise thoughtful interview answers with questions built from your resume, after personal details are removed.",
      },
      { property: "og:title", content: "ResumeRound — private interview practice" },
      {
        property: "og:description",
        content:
          "Practise thoughtful interview answers with questions built from your resume, after personal details are removed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [resume, setResume] = useState<ResumeQuestionsResponse | null>(null);
  const [demoAnimationComplete, setDemoAnimationComplete] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDemoAnimationComplete(true), 1400);
    return () => window.clearTimeout(timeoutId);
  }, []);

  function showPractice(data: ResumeQuestionsResponse) {
    setDemoAnimationComplete(true);
    setResume(data);
  }

  return (
    <div className="rr-app">
      <header className="rr-container rr-topbar">
        <Link to="/" className="rr-brand" aria-label="ResumeRound home">
          <span className="rr-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>ResumeRound</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="rr-page-main">
        <div className="rr-container">
          {resume ? (
            <div className="rr-result-layout">
              <Practice questions={resume.questions} />
              <ResumeSheet
                redactedText={resume.redacted_text}
                removed={resume.removed}
                skills={resume.skills}
                onUseAnother={() => setResume(null)}
              />
            </div>
          ) : (
            <div className="rr-upload-layout">
              <UploadPanel onQuestions={showPractice} />
              <DemoSheet animate={!demoAnimationComplete} />
            </div>
          )}
        </div>
      </main>

      <footer className="rr-container rr-footer">
        <p>Resumes are read in memory and never stored.</p>
      </footer>
    </div>
  );
}