"use client";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";
import { JOBS, EDUCATION } from "@/data/profile";

export function Experience() {
  return (
    <section aria-labelledby="experience-heading" className="space-y-8">
      <div className="space-y-1">
        <h1
          id="experience-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
        >
          Experience
        </h1>
        <p className="text-sm text-fg-muted">
          Work history and education.
        </p>
      </div>

      {/* Work Experience */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-fg-muted">
          <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
          <h2>Work</h2>
        </div>

        <div className="space-y-2.5">
          {JOBS.map((job) => (
            <div
              key={`${job.company}-${job.title}`}
              className="rounded-2xl bg-surface hover:bg-surface-subtle border border-border p-5 sm:p-6 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-semibold text-fg leading-snug">
                    {job.title}
                  </h3>
                  <div className="flex items-center flex-wrap gap-2 text-xs">
                    <span className="font-semibold text-fg-muted">
                      {job.company}
                    </span>
                    {job.type && (
                      <span className="px-2 py-0.5 rounded-full font-medium bg-surface-subtle text-fg-muted border border-border">
                        {job.type}
                      </span>
                    )}
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 font-mono text-xs bg-surface-subtle text-fg-muted border border-border px-2.5 py-1 rounded-full shrink-0 self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{job.period}</span>
                </div>
              </div>

              <ul className="mt-3.5 space-y-1 text-xs sm:text-sm text-fg-muted leading-relaxed">
                {job.highlights.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-fg-subtle select-none">—</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-fg-muted">
          <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
          <h2>Education</h2>
        </div>

        <div className="rounded-2xl bg-surface hover:bg-surface-subtle border border-border p-5 sm:p-6 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-semibold text-fg leading-snug">
                {EDUCATION.title}
              </h3>
              <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-surface-subtle text-fg-muted border border-border">
                {EDUCATION.place}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs bg-surface-subtle text-fg-muted border border-border px-2.5 py-1 rounded-full shrink-0 self-start sm:self-center">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{EDUCATION.period}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
