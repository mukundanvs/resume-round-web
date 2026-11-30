import type { RemovedCounts } from "@/lib/api";
import { Button } from "@/components/ui/button";

interface ResumeSheetProps {
  redactedText: string;
  removed: RemovedCounts;
  skills: string[];
  onUseAnother: () => void;
}

const tokenPattern = /(\[(?:NAME|EMAIL|PHONE|LINK)\])/g;
const singleTokenPattern = /^\[(NAME|EMAIL|PHONE|LINK)\]$/;

function renderLine(line: string, lineIndex: number) {
  if (!line) {
    return <div className="rr-paper-line" data-empty="true" key={`line-${lineIndex}`} />;
  }

  return (
    <div className="rr-paper-line" key={`line-${lineIndex}`}>
      {line.split(tokenPattern).map((part, partIndex) => {
        const tokenMatch = singleTokenPattern.exec(part);
        if (!tokenMatch) return part;
        const tokenName = tokenMatch[1];
        if (!tokenName) return part;

        return (
          <span
            key={`token-${lineIndex}-${partIndex}`}
            className="rr-redaction-token"
            data-token={tokenName}
            role="img"
            aria-label={`${tokenName.toLowerCase()} removed`}
          />
        );
      })}
    </div>
  );
}

function formatRemoval(count: number, singular: string, plural: string) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function getRemovalSummary(removed: RemovedCounts) {
  const parts = [
    removed.name > 0 ? formatRemoval(removed.name, "name", "names") : null,
    removed.email > 0 ? formatRemoval(removed.email, "email", "emails") : null,
    removed.phone > 0 ? formatRemoval(removed.phone, "phone number", "phone numbers") : null,
    removed.link > 0 ? formatRemoval(removed.link, "link", "links") : null,
  ].filter((part): part is string => part !== null);

  return parts.length ? `Removed: ${parts.join(", ")}.` : "No personal details were removed.";
}

export function ResumeSheet({ redactedText, removed, skills, onUseAnother }: ResumeSheetProps) {
  return (
    <aside className="rr-resume-column" aria-labelledby="resume-sheet-heading">
      <h2 className="rr-resume-heading" id="resume-sheet-heading">
        What the question builder saw
      </h2>
      <p className="rr-removed-summary">{getRemovalSummary(removed)}</p>
      <div className="rr-paper rr-result-paper" aria-label="Redacted resume text">
        {redactedText.split("\n").map(renderLine)}
      </div>
      <section className="rr-skills" aria-labelledby="skills-heading">
        <h3 className="rr-skills-title" id="skills-heading">
          Skills found
        </h3>
        <div className="rr-skill-list">
          {skills.map((skill) => (
            <span className="rr-skill-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>
      <Button
        type="button"
        variant="outline"
        className="rr-button rr-button-outline rr-another-resume"
        onClick={onUseAnother}
      >
        Use another resume
      </Button>
    </aside>
  );
}