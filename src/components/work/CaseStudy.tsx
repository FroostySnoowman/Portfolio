import type { ReactNode } from "react";
import { craftDownUnder, myBreakPoint, profile } from "../../content/profile";
import { ScoreReplay } from "./ScoreReplay";

type CaseStudyProps = {
  project: string;
  title: string;
  summary: string;
  facts: [label: string, value: string][];
  children: ReactNode;
};

function CaseStudy({ project, title, summary, facts, children }: CaseStudyProps) {
  return (
    <>
      <a href="/#projects" className="text-link case-back">Back to selected work</a>
      <header className="case-header">
        <div>
          <p className="kicker">{project}</p>
          <h1>{title}</h1>
          <p className="case-summary">{summary}</p>
        </div>
        <dl className="case-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>
      {children}
    </>
  );
}

export function MyBreakPointCase() {
  return (
    <CaseStudy
      project="MyBreakPoint"
      title="Scoring a match without a signal"
      summary="I built the scoring engine for MyBreakPoint, a platform for eight racket sports. Players can finish a match when the connection drops, correct a point, and get the updated score to spectators once they're back online."
      facts={[
        ["Role", "Co-founder and sole software engineer"],
        ["Platforms", "iOS, Android, web, Apple Watch, Wear OS"],
        ["Stack", "React Native, Expo, Cloudflare Durable Objects"],
      ]}
    >
      <ScoreReplay />

      <div className="case-sections">
        <section>
          <h2>Rebuild the score from the points</h2>
          <p>A point can change the score, who serves next, and match statistics. If someone taps the wrong player or records the wrong outcome, all three have to agree after the correction. I built scoring around the point history so the app can replay the corrected sequence and derive the score and stats together.</p>
        </section>
        <section>
          <h2>Keep scoring local</h2>
          <p>Recording a point, undoing it, and updating the score all work on the device. Sync handles publishing those changes when the device reconnects. That lets the player keep moving through the match while the spectator scorecard catches up when the connection returns.</p>
        </section>
        <section>
          <h2>The tradeoff</h2>
          <p>Replay makes normal scoring and corrections use the same rules. It also means the history needs enough detail to reconstruct the game, and the scoring engine needs to handle the rules of each supported sport consistently.</p>
        </section>
        <section>
          <h2>What shipped</h2>
          <p>MyBreakPoint ships offline scoring and undo, match statistics, and live scorecards. I also built its team tools, match recordings, livestream overlays, and on-device tennis vision.</p>
          <div className="link-group">
            <a className="text-link" href={myBreakPoint.href} target="_blank" rel="noopener">Visit MyBreakPoint</a>
            <a className="text-link" href={myBreakPoint.appStore} target="_blank" rel="noopener">App Store</a>
            <a className="text-link" href="/#research">Tennis vision research</a>
          </div>
        </section>
      </div>
    </CaseStudy>
  );
}

export function CraftDownUnderCase() {
  return (
    <CaseStudy
      project={craftDownUnder.org}
      title="Less manual work for a support team"
      summary="I lead backend development on a part-time contract for Craft Down Under, a network of modded Minecraft servers. I built support and moderation automation around ticket triage, staff routing, and ban appeals."
      facts={[
        ["Role", "Lead software developer, part-time contract"],
        ["Engagement", "February 2023 to present"],
        ["Stack", "Python, Redis, SQLite, aiohttp"],
      ]}
    >
      <section className="case-impact" aria-labelledby="case-impact-heading">
        <h2 id="case-impact-heading">Impact</h2>
        <dl>
          <div>
            <dt>Estimated reduction in staff support workload</dt>
            <dd>~75%</dd>
          </div>
          <div>
            <dt>Members across the community</dt>
            <dd>300,000+</dd>
          </div>
        </dl>
      </section>

      <div className="case-sections">
        <section>
          <h2>Get tickets to the right staff</h2>
          <p>The network's support team handles player issues across multiple servers. I automated ticket triage and routing so a request could reach the staff responsible for it. Staff could spend less time sorting requests and more time responding to them.</p>
        </section>
        <section>
          <h2>Give appeals a review process</h2>
          <p>I led development of the community jury workflow for ban appeals. A player submits an appeal through a public form, and staff and community jurors review it. They can consider the circumstances of each appeal.</p>
          <a className="text-link" href="https://craftdownunder.co/appeal" target="_blank" rel="noopener">See the public appeal form</a>
        </section>
        <section>
          <h2>Maintain the systems behind it</h2>
          <p>My contract also covers backend services for player data, account linking, moderation, and in-game progression. I review other team services and handle production issues as they come up.</p>
        </section>
        <section>
          <h2>Have a workflow like this?</h2>
          <p>If your team spends time sorting requests or moving data between systems, tell me what the workflow looks like today and what you'd like to automate.</p>
          <a className="text-link" href={`mailto:${profile.email}?subject=Contract%20project%20inquiry`}>Email me about a project</a>
        </section>
      </div>
    </CaseStudy>
  );
}
