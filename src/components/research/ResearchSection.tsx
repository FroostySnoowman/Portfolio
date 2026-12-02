import { lazy, Suspense, useState } from "react";
import { profile, research, thesis } from "../../content/profile";

const ResearchDetails = lazy(() => import("./ResearchDetails"));

export function ResearchSection() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section id="research" className="research-section" aria-labelledby="research-heading">
      <div className="page-shell portfolio-section">
        <header className="section-heading" data-reveal>
          <h2 id="research-heading">Research</h2>
        </header>

        <article className="research-overview">
          <div>
            <p className="kicker">{research.venue}</p>
            <h3>{research.title}</h3>
            <p>{research.summary}</p>
            <div className="link-group research-links">
              <a className="text-link" href={profile.links.report} target="_blank" rel="noopener">Technical report (PDF)</a>
              <a className="text-link" href={profile.links.research} target="_blank" rel="noopener">Code &amp; evaluation</a>
              <a className="text-link" href={profile.links.cv} target="_blank" rel="noopener">Academic CV (PDF)</a>
            </div>
          </div>
          <figure className="research-figure">
            <img src="/demo/court-frame.jpg" alt="A doubles match filmed from behind the baseline at an outdoor tennis court" width="1280" height="720" loading="lazy" decoding="async" />
            <figcaption>Footage from a match held out of training</figcaption>
          </figure>
        </article>

        <dl className="research-results">
          {research.results.map((result) => (
            <div key={result.label}>
              <dt>{result.label}</dt>
              <dd className="result-value">{result.value.toFixed(result.decimals)}{result.suffix}</dd>
              <dd className="result-detail">{result.detail}</dd>
            </div>
          ))}
        </dl>

        <details className="research-disclosure" onToggle={(event) => setShowDetails(event.currentTarget.open)}>
          <summary>Interactive demos and evaluation notes</summary>
          {showDetails ? (
            <Suspense fallback={<p className="demo-loading" role="status">Loading the demos…</p>}>
              <ResearchDetails />
            </Suspense>
          ) : null}
        </details>

        <div id="thesis" className="thesis-row">
          <div>
            <p className="kicker">{thesis.status}</p>
            <h3>{thesis.title}</h3>
            <p className="entry-role">Advisor {thesis.advisor}</p>
            <p>{thesis.body}</p>
          </div>
          <div>
            <h3>Research interests</h3>
            <p>How can we tell whether a model will hold up when the data comes from somewhere new? In tennis, camera placement, lighting, and compression matter. I'd like to study how to evaluate vision and multimodal models in healthcare, where data can vary across patients, devices, and clinical settings.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
