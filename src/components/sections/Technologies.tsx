import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { Panel } from '@/components/ui/Panel';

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
    <Panel id="technologies-heading" title="stack" meta="core tools">
      {technologies.map(({ category, items, icon: Icon }) => (
        <div
          key={category}
          className="grid items-center gap-x-5 gap-y-2 px-5 py-2.5 sm:grid-cols-[8.5rem_1fr]"
        >
          <h3 className="flex items-center gap-2 text-xs font-medium text-fg">
            <Icon className="h-3.5 w-3.5 shrink-0 text-fg-subtle" aria-hidden="true" />
            {category}
          </h3>
          <ul className="flex flex-wrap gap-1.5">
            {items.map((name) => (
              <li
                key={name}
                className="rounded-md px-2 py-0.5 text-[11px] font-medium bg-surface-subtle text-fg-muted border border-border"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Panel>
  );
}
