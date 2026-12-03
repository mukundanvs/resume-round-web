import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { UploadPanel } from "@/components/resumeround/UploadPanel";

describe("resume upload controls", () => {
  it("keeps practice disabled until a PDF is selected and allows removing it", () => {
    render(<UploadPanel onQuestions={vi.fn()} />);

    const submit = screen.getByRole("button", { name: "Build my practice" });
    expect(submit).toBeDisabled();

    const file = new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" });
    fireEvent.change(screen.getByLabelText("Choose a resume PDF"), {
      target: { files: [file] },
    });

    expect(screen.getByText("resume.pdf")).toBeInTheDocument();
    expect(submit).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: "Remove" }));

    expect(screen.queryByText("resume.pdf")).not.toBeInTheDocument();
    expect(submit).toBeDisabled();
  });
});