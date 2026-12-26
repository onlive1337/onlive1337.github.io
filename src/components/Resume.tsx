"use client"
import { Download, Mail } from 'lucide-react';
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
    <main className="min-h-screen pt-6 sm:pt-24 pb-28 sm:pb-16 px-4 print:p-0 print:bg-white">
      <div className="max-w-[40rem] mx-auto bg-surface text-fg border border-border rounded-2xl shadow-sm overflow-hidden print:max-w-none print:border-0 print:shadow-none print:rounded-none">
        {/* Status bar */}
        <div className="flex min-h-11 items-center justify-between gap-3 px-5 py-1.5 border-b border-border bg-surface-subtle/50 select-none print:hidden">
          <div className="flex items-center gap-2.5 font-mono text-xs font-medium text-fg">
            <span className="text-[10px] text-fg-subtle/70" aria-hidden="true">+</span>
            <span>resume</span>
          </div>
          <button
            type="button"
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 mr-1 bg-accent hover:opacity-90 text-accent-fg rounded-lg text-xs font-semibold transition-opacity cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>

        {/* Themed and compact on screen, a crisp white A4 sheet on print */}
        <article className="print:w-[210mm] print:min-h-[297mm]">
          {/* Header */}
          <header className="border-b border-border print:border-b-4 print:border-fg px-5 py-4 print:p-8">
            <h1 className="text-2xl print:text-4xl font-bold tracking-tight text-fg print:mb-1.5">
              Bobur Xamidov
            </h1>
            <p className="text-sm print:text-lg text-fg-muted">
              Full Stack Developer
            </p>
          </header>

          <div className="grid grid-cols-[1fr_2fr] gap-6 px-5 py-4 print:p-8 narrow:flex narrow:flex-col narrow:gap-5">
            {/* Left Column (on narrow screens its skills move below the experience) */}
            <div className="flex flex-col gap-5 print:gap-6 narrow:contents">
              {/* Personal Info */}
              <section>
                <h2 className="text-xs print:text-sm font-bold uppercase tracking-wider text-fg mb-2 print:mb-3 pb-1.5 print:pb-2 border-b border-border print:border-border-strong">
                  Personal Info
                </h2>
                <div className="flex items-center gap-2 text-xs text-fg-muted">
                  <Mail className="w-3.5 h-3.5 shrink-0 text-fg-subtle" aria-hidden="true" />
                  <span className="break-all">onswix@gmail.com</span>
                </div>
              </section>

              {/* Skills */}
              <section className="narrow:order-last">
                <h2 className="text-xs print:text-sm font-bold uppercase tracking-wider text-fg mb-2 print:mb-3 pb-1.5 print:pb-2 border-b border-border print:border-border-strong">
                  Skills
                </h2>
                <div className="space-y-2 print:space-y-2.5 narrow:space-y-0 narrow:grid narrow:grid-cols-2 narrow:gap-x-5 narrow:gap-y-2">
                  {SKILLS.map((skill) => (
                    <div key={skill.name}>
                      <div className="text-xs font-medium text-fg-muted mb-1">
                        {skill.name}
                      </div>
                      <div className="w-full h-1 print:h-1.5 rounded-full bg-surface-elevated overflow-hidden">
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
            <div className="flex flex-col gap-5 print:gap-6">
              {/* Summary */}
              <section>
                <h2 className="text-xs print:text-sm font-bold uppercase tracking-wider text-fg mb-2 print:mb-3 pb-1.5 print:pb-2 border-b border-border print:border-border-strong">
                  Summary
                </h2>
                <p className="text-xs text-fg-muted leading-relaxed print:text-justify">
                  Dynamic Full Stack Developer with over a year of experience in creating engaging and responsive web applications, dedicated to enhancing user experiences through innovative solutions. Proficiency in JavaScript and React, coupled with a strong focus on responsive design, enables the delivery of visually appealing and functional interfaces. Actively involved in open-source projects, demonstrating a commitment to collaborative development and continuous improvement. Eager to contribute to a creative team environment that values innovation and autonomy, while tackling complex challenges and advancing technical skills in impact projects.
                </p>
              </section>

              {/* Work Experience */}
              <section>
                <h2 className="text-xs print:text-sm font-bold uppercase tracking-wider text-fg mb-2 print:mb-3 pb-1.5 print:pb-2 border-b border-border print:border-border-strong">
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
                      <ul className="text-xs text-fg-muted space-y-1 pl-2 narrow:pl-0">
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
                <h2 className="text-xs print:text-sm font-bold uppercase tracking-wider text-fg mb-2 print:mb-3 pb-1.5 print:pb-2 border-b border-border print:border-border-strong">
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
    </main>
  );
}
