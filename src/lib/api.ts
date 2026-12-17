export type QuestionCategory = "project" | "technical" | "behavioural";

export interface ResumeQuestion {
  category: QuestionCategory;
  text: string;
  good_answer: string;
}

export interface RemovedCounts {
  name: number;
  email: number;
  phone: number;
  link: number;
}

export interface ResumeQuestionsResponse {
  redacted_text: string;
  removed: RemovedCounts;
  skills: string[];
  questions: ResumeQuestion[];
}

export const MAX_RESUME_BYTES = 2 * 1024 * 1024;

export const SAMPLE_RESUME: ResumeQuestionsResponse = {
  redacted_text:
    "[NAME]\n[PHONE] | [EMAIL] | Kochi, Kerala, India\nLinkedIn: [LINK]\nPROJECTS\nCampus Event Planner (Python, FastAPI)\n• Built a REST API used by about 400 students.\nSKILLS\nPython, SQL, Docker",
  removed: { name: 1, email: 1, link: 2, phone: 1 },
  skills: ["Python", "SQL", "Docker", "FastAPI"],
  questions: [
    {
      category: "project",
      text: "Walk me through Campus Event Planner: what problem did it solve, and what was your part?",
      good_answer:
        "A clear problem and user, the person's own contribution compared with the team's, and one concrete result.",
    },
    {
      category: "technical",
      text: "What is the difference between a Docker image and a container?",
      good_answer: "An image is a read-only template; a container is a running instance of it.",
    },
    {
      category: "behavioural",
      text: "Describe a disagreement in a team and how it was resolved.",
      good_answer:
        "Listens to the other view, uses facts, reaches an outcome, and does not blame anyone.",
    },
  ],
};

// While developing, talk to the API on this computer. The published site talks to the
// hosted API. Set VITE_API_URL to override either.
const PRODUCTION_API_URL = "https://resume-round-api.onrender.com";

const apiBaseUrl =
  import.meta.env["VITE_API_URL"] ||
  (import.meta.env.DEV ? "http://127.0.0.1:8000" : PRODUCTION_API_URL);

export function validateResumeFile(file: File): string | null {
  if (file.size > MAX_RESUME_BYTES) {
    return "This PDF is over 2 MB. Choose a smaller file.";
  }

  const looksLikePdf =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!looksLikePdf) {
    return "Choose a PDF file to continue.";
  }

  return null;
}

export async function requestQuestions(
  file: File,
  name?: string,
): Promise<ResumeQuestionsResponse> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("name", name?.trim() ?? "");

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl.replace(/\/$/, "")}/questions`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error("Could not reach the server. Check that the API is running.");
  }

  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);
    if (typeof body === "object" && body !== null && "detail" in body) {
      const detail = body.detail;
      if (typeof detail === "string") throw new Error(detail);
    }
    throw new Error("We couldn't read this resume. Please try again.");
  }

  return (await response.json()) as ResumeQuestionsResponse;
}