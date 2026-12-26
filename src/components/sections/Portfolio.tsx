"use client"
import useSWR from "swr";
import { ArrowUpRight, Star } from "lucide-react";
import { fetchFromAPIWithMeta } from "@/utils/api";
import { Panel } from "@/components/ui/Panel";
import { GithubRepo } from "@/types";

const fetchRepos = (endpoint: string) => fetchFromAPIWithMeta<GithubRepo[]>(endpoint);

export function Portfolio() {
  const { data, error: swrError, isLoading } = useSWR('github', fetchRepos, {
    dedupingInterval: 60000,
    revalidateOnFocus: false,
    shouldRetryOnError: true,
    errorRetryCount: 2,
  });

  const repos = data?.data ?? [];
  const error = Boolean(swrError || data?.error || (!isLoading && !data?.data));

  return (
    <Panel
      id="portfolio-heading"
      as="h1"
      title="portfolio"
      meta={
        <a
          href="https://github.com/onlive1337"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg transition-colors"
        >
          pinned on GitHub
        </a>
      }
    >
      {isLoading ? (
        [1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse space-y-2.5 px-5 py-4">
            <div className="h-4 bg-surface-subtle rounded-full w-1/3" />
            <div className="h-3 bg-surface-subtle rounded-full w-5/6" />
            <div className="h-3 bg-surface-subtle rounded-full w-1/4" />
          </div>
        ))
      ) : error || repos.length === 0 ? (
        <p className="px-5 py-8 text-center text-xs text-fg-muted">
          {error ? 'Unable to load repositories data at this time.' : 'No repositories available'}
        </p>
      ) : (
        repos.map((repo) => (
          <a
            key={repo.name}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block px-5 py-3.5 hover:bg-surface-subtle/60 transition-colors outline-none focus-visible:bg-surface-subtle"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-fg truncate">{repo.name}</h2>
              <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-fg-muted">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span className="sr-only">Stars: </span>
                  {repo.stargazers_count}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-fg-subtle group-hover:text-fg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  aria-hidden="true"
                />
              </div>
            </div>

            {repo.description && (
              <p className="mt-0.5 text-xs leading-relaxed text-fg-muted">{repo.description}</p>
            )}

            {(repo.language || repo.topics.length > 0) && (
              <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px] text-fg-subtle">
                {repo.language && (
                  <li className="inline-flex items-center gap-1.5 text-fg-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-fg" aria-hidden="true" />
                    {repo.language}
                  </li>
                )}
                {repo.topics.map((topic) => (
                  <li key={topic}>#{topic}</li>
                ))}
              </ul>
            )}
          </a>
        ))
      )}
    </Panel>
  );
}
