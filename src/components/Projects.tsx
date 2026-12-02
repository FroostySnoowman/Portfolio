import { craftDownUnder, myBreakPoint, projects } from "../content/profile";

export function Projects() {
  return (
    <section id="projects" className="page-shell portfolio-section" aria-labelledby="work-heading">
      <header className="section-heading" data-reveal>
        <h2 id="work-heading">Selected work</h2>
      </header>

      <article id="mybreakpoint" className="featured-project" data-reveal>
        <div className="featured-copy">
          <p className="kicker">Co-founder &amp; sole engineer</p>
          <h3>{myBreakPoint.name}</h3>
          <p className="featured-lede">{myBreakPoint.line}</p>
          <p>{myBreakPoint.detail}</p>
          <p className="project-stack">{myBreakPoint.stack.join(" · ")}</p>
          <div className="link-group">
            <a className="text-link case-link" href={myBreakPoint.caseStudy}>Engineering case study</a>
            <a className="text-link" href={myBreakPoint.href} target="_blank" rel="noopener">Visit MyBreakPoint</a>
            <a className="text-link" href={myBreakPoint.appStore} target="_blank" rel="noopener">App Store</a>
            <a className="text-link" href="#research">Computer vision</a>
          </div>
        </div>
        <figure className="project-figure">
          <div className="product-screens">
            <img src="/img/work/mybreakpoint-scoring-1.webp" alt="" width="600" height="1300" loading="lazy" decoding="async" />
            <img src="/img/work/mybreakpoint-scoring-2.webp" alt="MyBreakPoint's live scoring screen with buttons for serves, returns, and faults" width="600" height="1300" loading="lazy" decoding="async" />
            <img src="/img/work/mybreakpoint-scoring-3.webp" alt="" width="600" height="1300" loading="lazy" decoding="async" />
          </div>
          <figcaption>Point-by-point scoring on iOS</figcaption>
        </figure>
      </article>

      <article className="contract-highlight">
        <div>
          <p className="kicker">Contract work</p>
          <h3>{craftDownUnder.org}</h3>
        </div>
        <p>Support and moderation automation cut staff support workload by an estimated 75% for a modded Minecraft network.</p>
        <a className="text-link case-link" href={craftDownUnder.caseStudy}>Contract case study</a>
      </article>

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-row" key={project.name}>
            <div className="project-identity">
              <img src={project.logo} alt="" width="36" height="36" loading="lazy" />
              <h3>{project.href ? <a className="text-link" href={project.href} target="_blank" rel="noopener">{project.name}</a> : project.name}</h3>
            </div>
            <p>{project.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
