import { useEffect, useState } from "react";
import { profile } from "../content/profile";

const inquiries = [
  { label: "Engineering roles", subject: "Software engineering opportunity" },
  { label: "Contract projects", subject: "Contract project inquiry" },
  { label: "Research & PhD", subject: "Research or PhD inquiry" },
];

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const mail = `mailto:${profile.email}`;

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timeout = window.setTimeout(() => setCopyStatus("idle"), 3500);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="page-shell contact-inner">
        <div data-reveal>
          <h2 id="contact-heading">Get in touch</h2>
          <p>I'm happy to talk about software roles and research. For contract work, I can help build software, connect existing systems, or automate a manual workflow. Email me with what you'd like to build and your timeline.</p>
        </div>
        <div className="contact-actions">
          <a className="email-link" href={mail}>{profile.email}</a>
          <button className="button button-outline" type="button" onClick={() => void copyEmail()}>
            {copyStatus === "copied" ? "Copied" : "Copy address"}
          </button>
          <p className={copyStatus === "failed" ? "copy-feedback" : "sr-only"} role="status">
            {copyStatus === "failed" ? "Select the email address to copy it." : copyStatus === "copied" ? "Email address copied." : ""}
          </p>
          <div className="link-group inquiry-links">
            {inquiries.map(({ label, subject }) => (
              <a key={subject} className="text-link" href={`${mail}?subject=${encodeURIComponent(subject)}`}>{label}</a>
            ))}
            <a className="text-link" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noopener">Open Gmail</a>
          </div>
        </div>
      </div>
    </section>
  );
}
