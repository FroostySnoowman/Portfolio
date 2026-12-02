import type { ReactNode } from "react";
import { profile, research } from "../../content/profile";
import { CourtDemo } from "./CourtDemo";
import { SegmenterDemo } from "./SegmenterDemo";
import { SplitDemo } from "./SplitDemo";
import { TrackingDemo } from "./TrackingDemo";

export default function ResearchDetails() {
  return (
    <div className="research-details">
      <p className="mb-4 text-base text-ink-soft">Toggle overlays and scrub through the match using the timeline.</p>
      <TrackingDemo />
      <a className="text-link mt-4 inline-block" href={`${profile.links.research}/blob/main/docs/claims.md`} target="_blank" rel="noopener">How the results were measured</a>

      <div className="mt-12 grid gap-12">
        <ModelBlock name={research.models[0]!.name} line={research.models[0]!.line}>
          <p className="text-base leading-relaxed text-ink-soft">
            The difference between my model and its teacher, WASB-SBDT, was within statistical uncertainty (87.9% and 84.7% through the same tracker). My model runs live on the phone and raised fewer false alarms on these frames. On six test videos, heavy compression (CRF 36) lowered accuracy from 88.5% to 67.7%. The tests for resolution, frame rate, and resize method were inconclusive.
          </p>
        </ModelBlock>

        <ModelBlock name={research.models[1]!.name} line={research.models[1]!.line}>
          <CourtDemo />
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            My first version was trained on broadcast footage. It got 97.5% of broadcast frames within 15 cm but only 25.1% of phone frames, and since the tracker waits for a court lock, live tracking struggled. Training on amateur frames brought it to 53.5% per frame and 61.9% with a 12-frame median. Those ten videos were also used to pick the checkpoint, so the real number is probably a bit lower, and four of them still fail.
          </p>
        </ModelBlock>

        <ModelBlock name={research.models[2]!.name} line={research.models[2]!.line}>
          <SegmenterDemo />
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Across 42 labeled videos and three seeds, it keeps 91.9% to 92.4% of points whole and cuts about half the dead time, with decoding settings chosen without the fold being scored. The match above is one I recorded, and none of the models saw it in training. Its audio track turned out to be silent, so the model also had to manage without the sound it was trained to use.
          </p>
        </ModelBlock>
      </div>

      <div className="mt-12">
        <div className="mb-8 max-w-2xl">
          <h3 className="text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">What I got wrong along the way</h3>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">A lot of this project was finding out where my own numbers were wrong. All of this is written up in the report.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <SplitDemo />
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {research.rigor.map((r) => (
              <div key={r.title} className="bg-surface p-5">
                <h4 className="text-base font-semibold leading-snug text-ink">{r.title}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ModelBlock({ name, line, children }: { name: string; line: string; children: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] md:gap-10">
      <div>
        <h3 className="text-2xl font-semibold leading-tight tracking-tight text-ink md:text-[28px]">{name}</h3>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">{line}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}
