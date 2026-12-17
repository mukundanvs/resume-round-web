import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import { FileText, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requestQuestions, SAMPLE_RESUME, validateResumeFile, type ResumeQuestionsResponse } from "@/lib/api";

interface UploadPanelProps {
  onQuestions: (data: ResumeQuestionsResponse) => void;
}

export function UploadPanel({ onQuestions }: UploadPanelProps) {
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function chooseFile(nextFile: File | undefined) {
    if (!nextFile || loading) return;
    setFile(nextFile);
    setError("");
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    chooseFile(event.currentTarget.files?.[0]);
    event.currentTarget.value = "";
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!loading) setDragging(true);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files[0]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) {
      setError("Choose a PDF before continuing.");
      return;
    }

    const validationError = validateResumeFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const result = await requestQuestions(file, name);
      onQuestions(result);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "We couldn't read this resume. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function useSample() {
    if (loading) return;
    setError("");
    onQuestions(SAMPLE_RESUME);
  }

  function removeFile() {
    setFile(null);
    setError("");
  }

  return (
    <section className="rr-upload-copy" aria-labelledby="upload-title">
      <h1 className="rr-headline" id="upload-title">
        Practise the interview your resume invites.
      </h1>
      <p className="rr-intro">
        Upload your resume and get questions about your own projects and skills, each with a note on
        what a good answer covers. Your name, email, phone number and links are removed first.
      </p>

      <form className="rr-upload-form" onSubmit={handleSubmit} noValidate>
        <div
          className="rr-dropzone"
          data-dragging={dragging}
          data-disabled={loading}
          onDragEnter={handleDragOver}
          onDragOver={handleDragOver}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="rr-drop-lead">
            <Upload className="rr-drop-icon" size={19} aria-hidden="true" />
            <span>{file ? "Resume selected" : "Add your resume"}</span>
          </div>
          {file ? (
            <div className="rr-upload-file">
              <FileText size={17} aria-hidden="true" />
              <span>{file.name}</span>
              <Button
                type="button"
                variant="link"
                size="sm"
                className="rr-remove-file"
                disabled={loading}
                onClick={removeFile}
              >
                Remove
              </Button>
            </div>
          ) : (
            <p className="rr-drop-hint">or drop it here. Up to 2 MB, 5 pages.</p>
          )}
          <input
            ref={inputRef}
            className="sr-only"
            type="file"
            accept="application/pdf,.pdf"
            aria-label="Choose a resume PDF"
            disabled={loading}
            onChange={handleFileChange}
          />
          <Button
            type="button"
            variant="outline"
            className="rr-button rr-button-outline"
            disabled={loading}
            onClick={() => inputRef.current?.click()}
          >
            Choose a PDF
          </Button>
        </div>

        <div className="rr-field">
          <label htmlFor="resume-name">Your name (optional)</label>
          <Input
            id="resume-name"
            className="rr-name-input"
            value={name}
            placeholder="So it can be removed exactly as you write it"
            autoComplete="name"
            disabled={loading}
            onChange={(event) => setName(event.currentTarget.value)}
          />
        </div>

        <div className="rr-submit-row">
          <Button
            type="submit"
            variant="default"
            className="rr-button rr-button-primary rr-upload-submit"
            disabled={!file || loading}
          >
            {loading ? "Reading your resume…" : "Build my practice"}
          </Button>
          <Button
            type="button"
            variant="link"
            className="rr-sample-link"
            disabled={loading}
            onClick={useSample}
          >
            No resume to hand? Use the sample resume
          </Button>
        </div>

        {loading ? (
          <p className="rr-upload-note" role="status">
            The server sleeps when nobody is using it, so the first request can take up to a minute.
            Later ones are quick.
          </p>
        ) : null}

        {error ? (
          <p className="rr-error" role="alert">
            {error}
          </p>
        ) : null}
      </form>
    </section>
  );
}