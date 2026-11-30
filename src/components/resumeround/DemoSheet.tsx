export function DemoSheet({ animate }: { animate: boolean }) {
  return (
    <div className="rr-demo-stage" aria-hidden="true">
      <article className="rr-paper rr-demo-paper" data-animate={animate}>
        <div className="rr-paper-kicker">
          <span>Resume</span>
          <span>01 / 01</span>
        </div>
        <h2 className="rr-demo-name">
          <span className="rr-demo-redacted-value">
            <span className="rr-demo-private-text">Arun K. Nair</span>
            <span className="rr-redaction-bar rr-demo-redaction-name" />
          </span>
        </h2>
        <div className="rr-demo-contact">
          <div className="rr-demo-contact-line">
            <span className="rr-demo-redacted-value">
              <span className="rr-demo-private-text">+91 98765 43210</span>
              <span className="rr-redaction-bar rr-demo-redaction-phone" />
            </span>
          </div>
          <div className="rr-demo-contact-line">
            <span className="rr-demo-redacted-value">
              <span className="rr-demo-private-text">arun.nair@example.com</span>
              <span className="rr-redaction-bar rr-demo-redaction-email" />
            </span>
          </div>
          <div className="rr-demo-contact-line">
            <span className="rr-demo-redacted-value">
              <span className="rr-demo-private-text">linkedin.com/in/arunnair</span>
              <span className="rr-redaction-bar rr-demo-redaction-link" />
            </span>
          </div>
        </div>
        <section className="rr-demo-section">
          <p className="rr-demo-section-label">Projects</p>
          <p className="rr-demo-project">Campus Event Planner</p>
          <p className="rr-demo-detail">Python · FastAPI</p>
          <p className="rr-demo-detail">Built a REST API used by about 400 students.</p>
        </section>
        <section className="rr-demo-section">
          <p className="rr-demo-section-label">Skills</p>
          <p className="rr-demo-skills">Python · SQL · Docker · FastAPI</p>
        </section>
      </article>
    </div>
  );
}