"use client";
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';

const technologies = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python"],
    icon: Code2,
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TailwindCSS", "Redux"],
    icon: Layout,
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "FastAPI"],
    icon: Server,
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB"],
    icon: Database,
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "VS Code", "Figma"],
    icon: Wrench,
  },
] as const;

export function Technologies() {
  return (
    <section aria-labelledby="technologies-heading" className="space-y-4">
      <div className="space-y-1">
        <h2
          id="technologies-heading"
          className="text-xl sm:text-2xl font-bold tracking-tight text-fg"
        >
          Technologies
        </h2>
        <p className="text-sm text-fg-muted">
          Core stack and tools I work with.
        </p>
      </div>

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map(({ category, items, icon: Icon }) => (
          <div
            key={category}
            className="rounded-2xl bg-surface hover:bg-surface-subtle border border-border p-4 sm:p-5 transition-colors"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-subtle border border-border text-fg">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-semibold text-fg">
                {category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {items.map((name) => (
                <span
                  key={name}
                  className="rounded-lg px-2.5 py-1 text-xs font-medium bg-surface-subtle text-fg-muted border border-border"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
