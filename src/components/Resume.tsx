"use client"
import { ArrowLeft, Download, Mail } from 'lucide-react';
import Link from 'next/link';
import { JOBS, EDUCATION } from "@/data/profile";

const SKILLS = [
  { name: 'HTML/CSS', level: 90 },
  { name: 'React/Vue', level: 75 },
  { name: 'Bootstrap', level: 80 },
  { name: 'Git/GitHub', level: 85 },
  { name: 'JavaScript', level: 70 },
  { name: 'Web Optimization', level: 85 },
  { name: 'Responsive Design', level: 80 },
  { name: 'Teamwork', level: 70 },
  { name: 'Cross-Browser', level: 85 },
  { name: 'TypeScript', level: 80 },
] as const;

export default function Resume() {
  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-28 sm:pb-16 px-4 print:p-0 print:bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Header Actions */}
        <div className="mb-6 flex justify-between items-center select-none print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-fg bg-surface hover:bg-surface-subtle border border-border py-2 px-4 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>

          <button
            type="button"
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:opacity-90 text-accent-fg rounded-xl text-xs sm:text-sm font-semibold transition-opacity cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>

        {/* Resume Content (A4 layout styled for theme on screen & crisp white paper on print) */}
        <div className="overflow-x-auto pb-4 print:overflow-visible print:pb-0">
          <article className="w-[210mm] min-h-[297mm] mx-auto bg-surface text-fg border border-border rounded-2xl shadow-sm overflow-hidden print:border-0 print:shadow-none print:rounded-none">
            {/* Header */}
            <header className="border-b-2 border-fg/80 print:border-b-4 print:border-fg p-8">
              <h1 className="text-4xl font-bold tracking-tight text-fg mb-1.5">
                Bobur Xamidov
              </h1>
              <p className="text-lg text-fg-muted">
                Full Stack Developer
              </p>
            </header>

            <div className="grid grid-cols-[1fr_2fr] gap-6 p-8">
              {/* Left Column */}
              <div className="flex flex-col gap-6">
                {/* Personal Info */}
                <section>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-fg mb-3 pb-2 border-b border-border-strong">
                    Personal Info
                  </h2>
                  <div className="flex items-center gap-2 text-xs text-fg-muted">
                    <Mail className="w-3.5 h-3.5 shrink-0 text-fg-subtle" aria-hidden="true" />
                    <span className="break-all">onswix@gmail.com</span>
                  </div>
                </section>

                {/* Skills */}
                <section>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-fg mb-3 pb-2 border-b border-border-strong">
                    Skills
                  </h2>
                  <div className="space-y-2.5">
                    {SKILLS.map((skill) => (
                      <div key={skill.name}>
                        <div className="text-xs font-medium text-fg-muted mb-1">
                          {skill.name}
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-surface-elevated overflow-hidden">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-6">
                {/* Summary */}
                <section>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-fg mb-3 pb-2 border-b border-border-strong">
                    Summary
                  </h2>
                  <p className="text-xs text-fg-muted leading-relaxed text-justify">
                    Dynamic Full Stack Developer with over a year of experience in creating engaging and responsive web applications, dedicated to enhancing user experiences through innovative solutions. Proficiency in JavaScript and React, coupled with a strong focus on responsive design, enables the delivery of visually appealing and functional interfaces. Actively involved in open-source projects, demonstrating a commitment to collaborative development and continuous improvement. Eager to contribute to a creative team environment that values innovation and autonomy, while tackling complex challenges and advancing technical skills in impact projects.
                  </p>
                </section>

                {/* Work Experience */}
                <section>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-fg mb-3 pb-2 border-b border-border-strong">
                    Work Experience
                  </h2>

                  <div className="space-y-4">
                    {JOBS.map((job) => (
                      <div key={`${job.company}-${job.title}`}>
                        <h3 className="text-sm font-semibold text-fg">
                          {job.title}, {job.company}{job.type === 'Part-Time' ? ' (Part-Time)' : ''}
                        </h3>
                        <p className="font-mono text-[11px] text-fg-subtle mb-2">
                          {job.resumePeriod}
                        </p>
                        <ul className="text-xs text-fg-muted space-y-1 pl-2">
                          {job.highlights.map((line) => (
                            <li key={line}>• {line}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Education */}
                <section>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-fg mb-3 pb-2 border-b border-border-strong">
                    Education
                  </h2>
                  <div>
                    <h3 className="text-sm font-semibold text-fg">
                      {EDUCATION.resumeTitle}
                    </h3>
                    <p className="font-mono text-[11px] text-fg-subtle">
                      {EDUCATION.resumePeriod}
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
