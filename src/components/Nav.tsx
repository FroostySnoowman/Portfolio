import { useEffect, useRef, useState } from "react";
import { profile } from "../content/profile";

const links = [
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

export function Nav({ home = "" }: { home?: string }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState(() => {
    const saved = document.documentElement.dataset.theme;
    return saved ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      if (!document.documentElement.dataset.theme) setTheme(event.matches ? "dark" : "light");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // The current page can still use the chosen theme.
    }
  };

  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="page-shell nav-shell">
        <a href={home || "#top"} className="wordmark" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-navigation" aria-label="Main" className={open ? "site-nav is-open" : "site-nav"}>
          {links.map(({ href, label }) => (
            <a key={href} href={`${home}${href}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={profile.links.resume} target="_blank" rel="noopener" onClick={() => setOpen(false)}>Resume (PDF)</a>
        </nav>
        <button type="button" className="theme-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {theme === "dark"
              ? <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2m0 15v2M4.6 4.6 6 6m12 12 1.4 1.4M2.5 12h2m15 0h2M4.6 19.4 6 18M18 6l1.4-1.4" /></>
              : <path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5 8.5 8.5 0 1 0 20.5 14.3Z" />}
          </svg>
        </button>
      </div>
    </header>
  );
}
