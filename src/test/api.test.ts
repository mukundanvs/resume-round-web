import { describe, expect, it, vi } from "vitest";

import {
  MAX_RESUME_BYTES,
  requestQuestions,
  SAMPLE_RESUME,
  validateResumeFile,
} from "@/lib/api";

describe("resume upload validation", () => {
  it("accepts a PDF at the 2 MB limit", () => {
    const file = new File([new Uint8Array(MAX_RESUME_BYTES)], "resume.pdf", {
      type: "application/pdf",
    });

    expect(validateResumeFile(file)).toBeNull();
  });

  it("rejects files larger than 2 MB", () => {
    const file = new File([new Uint8Array(MAX_RESUME_BYTES + 1)], "resume.pdf", {
      type: "application/pdf",
    });

    expect(validateResumeFile(file)).toBe("This PDF is over 2 MB. Choose a smaller file.");
  });

  it("rejects a file that is not a PDF", () => {
    const file = new File(["notes"], "notes.txt", { type: "text/plain" });

    expect(validateResumeFile(file)).toBe("Choose a PDF file to continue.");
  });

  it.each([413, 422])("shows the API detail unchanged for status %s", async (status) => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ detail: "This resume could not be processed." }), {
          status,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    try {
      const file = new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" });
      await expect(requestQuestions(file)).rejects.toThrow("This resume could not be processed.");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("posts the PDF and name as multipart form fields to the default questions endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(SAMPLE_RESUME), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    try {
      const file = new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" });
      await requestQuestions(file, "Ada Lovelace");

      expect(fetchMock).toHaveBeenCalledOnce();
      const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(url).toBe("http://127.0.0.1:8000/questions");
      expect(options.method).toBe("POST");
      expect(options.body).toBeInstanceOf(FormData);
      const formData = options.body as FormData;
      expect(formData.get("name")).toBe("Ada Lovelace");
      expect(formData.get("file")).toMatchObject({ name: "resume.pdf" });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("shows the requested message when the resume service is unreachable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Network error")));

    try {
      const file = new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" });
      await expect(requestQuestions(file)).rejects.toThrow(
        "Could not reach the server. Check that the API is running.",
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });
});