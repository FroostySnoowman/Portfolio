import { profile } from "../content/profile";

export function Hero() {
  return (
    <section id="top" className="page-shell hero" aria-labelledby="name">
      <div className="hero-heading">
        <p className="kicker">{profile.role}</p>
        <h1 id="name">{profile.name}</h1>
      </div>

      <figure className="hero-portrait">
        <img src="/img/jacob-headshot.jpg" width="900" height="900" alt="Portrait of Jacob Beal" fetchPriority="high" />
        <figcaption>{profile.location}</figcaption>
      </figure>

      <div className="hero-lede">
        <p className="hero-intro">{profile.summary}</p>
        <div className="link-group hero-actions">
          <a href="#projects" className="button button-primary">See my work</a>
          <a href="#contact" className="button button-outline">Get in touch</a>
        </div>
        <div className="link-group hero-profiles">
          <a className="text-link" href={profile.links.github} target="_blank" rel="noopener">GitHub</a>
          <a className="text-link" href={profile.links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a className="text-link" href={profile.links.resume} target="_blank" rel="noopener">Resume (PDF)</a>
        </div>
      </div>
    </section>
  );
}
