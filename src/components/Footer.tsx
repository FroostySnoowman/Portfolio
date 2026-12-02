import { profile } from "../content/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div className="link-group">
          <a className="text-link" href={profile.links.github} target="_blank" rel="noopener">GitHub</a>
          <a className="text-link" href={profile.links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a className="text-link" href={profile.links.resume} target="_blank" rel="noopener">Resume (PDF)</a>
          <a className="text-link" href={profile.links.cv} target="_blank" rel="noopener">Academic CV (PDF)</a>
        </div>
      </div>
    </footer>
  );
}
