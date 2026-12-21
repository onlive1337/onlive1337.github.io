"use client"
import { memo, useEffect, useState } from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { useSteam } from '@/hooks/use-steam';
import {
  buildAlbumCardStyle,
  extractSeedColors,
  type AlbumSeedColors,
} from '@/utils/album-theme';

export const Gaming = memo(function Gaming() {
  const { game: data, isLoading, isError: error } = useSteam();
  const { resolvedTheme } = useTheme();
  const [themeEntry, setThemeEntry] = useState<{
    url: string;
    seeds: AlbumSeedColors | null;
  } | null>(null);

  const imageUrl = data?.imageUrl;
  const isPlaying = Boolean(data?.isPlaying);

  useEffect(() => {
    if (!isPlaying || !imageUrl) return;

    let cancelled = false;
    void extractSeedColors(imageUrl).then((seeds) => {
      if (!cancelled) {
        setThemeEntry({ url: imageUrl, seeds });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isPlaying, imageUrl]);

  if (isLoading) {
    return (
      <div className="p-3.5 sm:p-4 rounded-2xl bg-surface border border-border">
        <div className="animate-pulse flex items-center gap-4 w-full">
          <div className="h-22 w-22 sm:h-24 sm:w-24 bg-surface-subtle rounded-xl shrink-0" />
          <div className="flex-1 space-y-2.5">
            <div className="h-3.5 bg-surface-subtle rounded-full w-1/3" />
            <div className="h-5 bg-surface-subtle rounded-full w-2/3" />
            <div className="h-3 bg-surface-subtle rounded-full w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  const isInactive = error || !data || !data.imageUrl || !data.name || !data.gameId;

  if (isInactive) {
    return (
      <div className="p-3.5 sm:p-4 rounded-2xl bg-surface border border-border select-none">
        <div className="flex items-center gap-4 w-full">
          <div className="h-22 w-22 sm:h-24 sm:w-24 shrink-0 bg-surface-subtle border border-border rounded-xl flex items-center justify-center">
            <Gamepad2 className="h-8 w-8 text-fg-muted" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-fg-muted">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>steam</span>
            </div>
            <p className="text-base sm:text-lg font-semibold text-fg leading-snug">
              {error ? 'Data unavailable' : 'Not Playing'}
            </p>
            <p className="text-fg-muted text-xs">
              {error ? "Steam activity couldn't be loaded" : 'No recent activity on Steam'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isDark = resolvedTheme !== 'light';
  const activeSeeds =
    isPlaying && imageUrl && themeEntry?.url === imageUrl ? themeEntry.seeds : null;
  const needsAmbientFallback = Boolean(
    isPlaying && imageUrl && themeEntry?.url === imageUrl && !themeEntry.seeds
  );
  const cardStyle = activeSeeds ? buildAlbumCardStyle(activeSeeds, isDark) : undefined;

  return (
    <a
      href={`https://store.steampowered.com/app/${data.gameId}`}
      target="_blank"
      rel="noopener noreferrer"
      style={
        isPlaying
          ? {
              ...cardStyle,
              backgroundImage:
                'linear-gradient(135deg, var(--np-bg-start, var(--app-surface)), var(--np-bg-end, var(--app-surface-subtle)))',
              borderColor: 'var(--np-border, var(--app-border))',
            }
          : undefined
      }
      className={
        isPlaying
          ? 'group relative flex w-full items-center gap-4 text-left rounded-2xl p-3.5 sm:p-4 overflow-hidden select-none border shadow-sm hover:shadow-md transition-all duration-300'
          : 'group relative flex w-full items-center gap-4 text-left rounded-2xl p-3.5 sm:p-4 overflow-hidden select-none bg-surface hover:bg-surface-subtle border border-border hover:border-border-strong shadow-sm transition-colors duration-200'
      }
    >
      {needsAmbientFallback && imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-150 object-cover blur-3xl saturate-150 opacity-20 dark:opacity-30"
        />
      )}

      <div className="relative z-10 flex w-full items-center gap-4 min-w-0">
        <div
          className={
            isPlaying
              ? 'relative h-22 w-22 sm:h-24 sm:w-24 shrink-0 shadow-md rounded-xl overflow-hidden border border-black/10 dark:border-white/10'
              : 'relative h-22 w-22 sm:h-24 sm:w-24 shrink-0 shadow-sm rounded-xl overflow-hidden border border-border'
          }
        >
          <Image
            src={data.imageUrl!}
            alt={data.name!}
            width={300}
            height={140}
            className="object-cover absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            sizes="96px"
            quality={80}
          />
        </div>

        <div className="min-w-0 flex-1 flex flex-col justify-between self-stretch py-0.5 gap-2.5">
          <div className="space-y-0.5 min-w-0">
            <div
              className={
                isPlaying
                  ? 'flex items-center gap-2 text-xs sm:text-sm font-medium truncate'
                  : 'flex items-center gap-1.5 text-xs sm:text-sm font-medium text-fg-muted truncate'
              }
              style={isPlaying ? { color: 'var(--np-artist, var(--app-fg-muted))' } : undefined}
            >
              {isPlaying && (
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              )}
              <span>{isPlaying ? 'Playing on Steam' : 'Recently on Steam'}</span>
            </div>
            <h3
              className={
                isPlaying
                  ? 'text-base sm:text-lg font-bold tracking-tight truncate leading-snug'
                  : 'text-base sm:text-lg font-bold tracking-tight text-fg truncate leading-snug'
              }
              style={isPlaying ? { color: 'var(--np-title, var(--app-fg))' } : undefined}
            >
              {data.name!}
            </h3>
          </div>

          <div className="flex items-center justify-between gap-2">
            <p
              className={
                isPlaying
                  ? 'font-mono text-[11px] font-medium truncate'
                  : 'font-mono text-[11px] font-medium text-fg-muted truncate'
              }
              style={isPlaying ? { color: 'var(--np-time, var(--app-fg-muted))' } : undefined}
            >
              {isPlaying
                ? 'In-game right now'
                : data.playTime2Weeks
                  ? `${Math.round(data.playTime2Weeks / 60)} hrs past 2 weeks`
                  : 'Recently launched'}
            </p>
            <ArrowUpRight
              className={
                isPlaying
                  ? 'h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300'
                  : 'h-4 w-4 shrink-0 text-fg-subtle group-hover:text-fg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300'
              }
              style={isPlaying ? { color: 'var(--np-title, var(--app-fg))' } : undefined}
            />
          </div>
        </div>
      </div>
    </a>
  );
});
