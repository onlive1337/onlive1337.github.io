import { JOBS, EDUCATION } from "@/data/profile";
import { Panel } from "@/components/ui/Panel";

const ROW = "grid gap-x-5 gap-y-1 px-5 py-4 sm:grid-cols-[8.5rem_1fr]";

function Period({ value }: { value: string }) {
  const [start, end] = value.split(" — ");
  return (
    <p className="font-mono text-[11px] leading-5 text-fg-subtle">
      {start} — <span className="sm:block">{end}</span>
    </p>
  );
}

function Heading({ title, place, note }: { title: string; place: string; note?: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <h3 className="text-sm font-semibold text-fg leading-5">{title}</h3>
      <p className="text-xs text-fg-muted">
        {place}
        {note && <span className="text-fg-subtle"> · {note}</span>}
      </p>
    </div>
  );
}

export function Experience() {
  return (
    <>
      <Panel id="experience-heading" as="h1" title="experience" meta="work history">
        {JOBS.map((job) => (
          <div key={`${job.company}-${job.title}`} className={ROW}>
            <Period value={job.period} />
            <div className="min-w-0 space-y-1.5">
              <Heading title={job.title} place={job.company} note={job.type} />
              <ul className="space-y-1 text-xs text-fg-muted leading-relaxed">
                {job.highlights.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-fg-subtle select-none" aria-hidden="true">—</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </Panel>

      <Panel id="education-heading" title="education">
        <div className={ROW}>
          <Period value={EDUCATION.period} />
          <Heading title={EDUCATION.title} place={EDUCATION.place} />
        </div>
      </Panel>
    </>
  );
}
