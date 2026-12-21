"use client"
import useSWR from "swr";
import { ArrowUpRight, BookOpen, Star } from "lucide-react";
import { fetchFromAPIWithMeta } from "@/utils/api";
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
    <section aria-labelledby="portfolio-heading" className="space-y-6">
      <div className="space-y-1">
        <h1
          id="portfolio-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
        >
          Portfolio
        </h1>
        <p className="text-sm text-fg-muted">
          Pinned repositories from GitHub.
        </p>
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-2.5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-2xl bg-surface border border-border p-5 sm:p-6"
            >
              <div className="animate-pulse space-y-3">
                <div className="h-5 bg-surface-subtle rounded-full w-1/3" />
                <div className="h-4 bg-surface-subtle rounded-full w-full" />
                <div className="h-4 bg-surface-subtle rounded-full w-2/3" />
                <div className="flex flex-wrap gap-2 pt-1">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="h-5 w-16 bg-surface-subtle rounded-full" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-surface border border-border p-8 text-center">
          <p className="text-sm text-fg-muted">
            Unable to load repositories data at this time.
          </p>
        </div>
      ) : repos.length === 0 ? (
        <div className="rounded-2xl bg-surface border border-border p-8 text-center">
          <p className="text-sm text-fg-muted">No repositories available</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-surface hover:bg-surface-subtle border border-border hover:border-border-strong p-5 sm:p-6 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-subtle border border-border text-fg">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-lg font-semibold text-fg truncate">
                      {repo.name}
                    </h2>
                    {repo.description && (
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-fg-muted">
                        {repo.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-xs font-medium bg-surface-subtle text-fg border border-border">
                    <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                    {repo.stargazers_count}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-subtle border border-border text-fg-muted group-hover:text-fg transition-colors">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </span>
                </div>
              </div>

              {(repo.language || repo.topics.length > 0) && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5 pl-0 sm:pl-13">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-subtle border border-border text-fg px-2.5 py-0.5 text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-fg" />
                      {repo.language}
                    </span>
                  )}
                  {repo.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg px-2 py-0.5 text-xs font-medium bg-surface-subtle text-fg-muted border border-border"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
