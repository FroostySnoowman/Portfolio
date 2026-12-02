import { education, experience, leadership, profile } from "../content/profile";

export function Experience() {
  return (
    <section id="experience" className="page-shell portfolio-section" aria-labelledby="experience-heading">
      <header className="section-heading section-heading-with-link" data-reveal>
        <h2 id="experience-heading">Experience</h2>
        <a className="text-link" href={profile.links.resume} target="_blank" rel="noopener">View resume (PDF)</a>
      </header>
      <div className="experience-list">
        {experience.map((role) => (
          <article className="experience-row" key={role.org}>
            <div className="experience-identity">
              <h3>{role.org}</h3>
              <p className="entry-role">{role.title}</p>
            </div>
            <p className="entry-date">{role.when}</p>
            <div className="experience-description">
              <p>{role.body}</p>
              {role.caseStudy && <a className="text-link case-link" href={role.caseStudy}>Read the contract case study</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="page-shell portfolio-section" aria-labelledby="about-heading">
      <header className="section-heading" data-reveal>
        <h2 id="about-heading">Education &amp; tennis</h2>
      </header>
      <div className="about-grid">
        <div id="education">
          <h3>Utah State University</h3>
          <ul className="education-list" aria-label="Degrees">
            {education.map((school) => (
              <li key={school.degree}>
                <p className="entry-role">{school.degree}</p>
                <p>{school.when} · {school.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Club tennis captain</h3>
          <p className="entry-role">{leadership.org}</p>
          <p className="club-description">{leadership.body}</p>
        </div>
      </div>
    </section>
  );
}
