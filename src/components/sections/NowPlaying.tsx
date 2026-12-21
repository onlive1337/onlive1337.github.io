"use client"
import { memo, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { Music, Volume2, ArrowUpRight } from 'lucide-react';
import { useMusic } from '@/hooks/use-music';
import { Ripple } from "@/components/ui/Ripple";
import { MusicLinksDialog } from "@/components/ui/MusicLinksDialog";
import {
  buildAlbumCardStyle,
  extractSeedColors,
  type AlbumSeedColors,
} from '@/utils/album-theme';

function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const AlbumCover = memo(function AlbumCover({
  alt,
  coverUrl,
}: {
  alt: string;
  coverUrl?: string;
}) {
  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null);
  const hasValidCover = Boolean(coverUrl && failedCoverUrl !== coverUrl);

  if (!hasValidCover || !coverUrl) {
    return (
      <div className="relative h-22 w-22 sm:h-24 sm:w-24 shrink-0 bg-md-surface-container-highest/80 rounded-m3-md flex items-center justify-center shadow-sm">
        <Music className="h-9 w-9 text-md-on-surface-variant" />
      </div>
    );
  }

  return (
    <div className="relative h-22 w-22 sm:h-24 sm:w-24 shrink-0 shadow-md rounded-m3-md group-hover:rounded-m3-lg shape-morph overflow-hidden">
      <Image
        src={coverUrl}
        alt={alt}
        width={300}
        height={300}
        onError={() => setFailedCoverUrl(coverUrl)}
        className="object-cover absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        quality={80}
        sizes="96px"
      />
    </div>
  );
});

const PlayingBars = memo(function PlayingBars() {
  return (
    <div className="flex items-end gap-[2px] h-3 w-3.5 shrink-0 select-none pointer-events-none">
      <span className="w-[2.5px] bg-current rounded-full animate-bar-1" />
      <span className="w-[2.5px] bg-current rounded-full animate-bar-2" />
      <span className="w-[2.5px] bg-current rounded-full animate-bar-3" />
    </div>
  );
});

function TrackProgress({
  duration,
  startedAt,
  serverTime,
  fetchedAt,
}: {
  duration: number;
  startedAt?: number;
  serverTime?: number;
  fetchedAt?: number;
}) {
  const baseElapsed =
    serverTime && startedAt
      ? Math.max(0, serverTime - startedAt)
      : startedAt && fetchedAt
        ? Math.max(0, Math.floor(fetchedAt / 1000) - startedAt)
        : 0;

  const [tickOffset, setTickOffset] = useState(0);

  useEffect(() => {
    if (!startedAt || !fetchedAt) return;

    const timer = window.setInterval(() => {
      setTickOffset(Math.max(0, (Date.now() - fetchedAt) / 1000));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [startedAt, fetchedAt]);

  const elapsed = Math.min(duration, Math.max(0, Math.floor(baseElapsed + tickOffset)));
  const percent = duration > 0 ? Math.min(100, Math.max(0, (elapsed / duration) * 100)) : 0;

  return (
    <div className="space-y-1.5">
      <div
        className="flex items-center justify-between font-mono tabular-nums text-[11px] font-medium leading-none"
        style={{ color: 'var(--np-time, var(--md-sys-color-on-surface-variant))' }}
      >
        <span>{formatDuration(elapsed)}</span>
        <span>{formatDuration(duration)}</span>
      </div>
      <div className="relative flex items-center">
        <progress
          className="m3-music-progress"
          value={elapsed}
          max={duration}
          aria-label="Track playback progress"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 rounded-full shadow-sm transition-[left] duration-900 ease-linear"
          style={{
            left: `clamp(5px, ${percent}%, calc(100% - 5px))`,
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'var(--np-thumb, var(--md-sys-color-on-surface))',
          }}
        />
      </div>
    </div>
  );
}

export const NowPlaying = memo(function NowPlaying() {
  const { music: data, isLoading, isError: error } = useMusic();
  const { resolvedTheme } = useTheme();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [themeEntry, setThemeEntry] = useState<{
    url: string;
    seeds: AlbumSeedColors | null;
  } | null>(null);

  const albumImageUrl = data?.albumImageUrl;

  useEffect(() => {
    if (!albumImageUrl) return;

    let cancelled = false;
    void extractSeedColors(albumImageUrl).then((seeds) => {
      if (!cancelled) {
        setThemeEntry({ url: albumImageUrl, seeds });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [albumImageUrl]);

  if (isLoading) {
    return (
      <div className="p-3.5 sm:p-4 rounded-m3-xl bg-md-surface-container h-full flex items-center">
        <div className="animate-pulse flex items-center gap-4 w-full">
          <div className="h-22 w-22 sm:h-24 sm:w-24 bg-md-surface-container-highest rounded-m3-md shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="space-y-1.5">
              <div className="h-3.5 bg-md-surface-container-highest rounded-full w-1/3" />
              <div className="h-5 bg-md-surface-container-highest rounded-full w-3/4" />
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between">
                <div className="h-3 bg-md-surface-container-highest rounded-full w-9" />
                <div className="h-3 bg-md-surface-container-highest rounded-full w-9" />
              </div>
              <div className="h-1.5 bg-md-surface-container-highest rounded-full w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data?.isPlaying) {
    return (
      <div className="p-3.5 sm:p-4 rounded-m3-xl bg-md-surface-container select-none h-full flex items-center">
        <div className="flex items-center gap-4 w-full">
          <div className="h-22 w-22 sm:h-24 sm:w-24 shrink-0 bg-md-surface-container-highest rounded-m3-md flex items-center justify-center">
            <Music className="h-9 w-9 text-md-on-surface-variant" />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-md-surface-container-highest text-md-on-surface-variant">
              <Volume2 className="w-3.5 h-3.5" />
              Now Playing
            </span>
            <p className="type-title text-md-on-surface text-base sm:text-lg">
              {error ? 'Data unavailable' : 'Not Playing'}
            </p>
            <p className="text-md-on-surface-variant text-xs font-medium">
              {error ? "Music information couldn't be loaded" : 'Music is currently paused'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isDark = resolvedTheme !== 'light';
  const activeSeeds =
    albumImageUrl && themeEntry?.url === albumImageUrl ? themeEntry.seeds : null;
  const needsAmbientFallback = Boolean(
    albumImageUrl && themeEntry?.url === albumImageUrl && !themeEntry.seeds
  );
  const albumStyle = activeSeeds ? buildAlbumCardStyle(activeSeeds, isDark) : undefined;
  const hasDuration = Boolean(data.duration && data.duration > 0);
  const progressKey = `${data.id ?? data.name ?? ''}-${data.startedAt ?? 0}-${data.fetchedAt ?? 0}`;

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        style={{
          ...albumStyle,
          backgroundImage:
            'linear-gradient(135deg, var(--np-bg-start, var(--md-sys-color-secondary-container)), var(--np-bg-end, var(--md-sys-color-surface-container-high)))',
          borderColor:
            'var(--np-border, color-mix(in srgb, var(--md-sys-color-outline-variant) 45%, transparent))',
        }}
        className="group relative flex h-full w-full items-center gap-4 text-left cursor-pointer rounded-m3-xl hover:rounded-m3-2xl active:rounded-m3-lg p-3.5 sm:p-4 shape-morph overflow-hidden select-none border shadow-sm hover:shadow-md"
      >
        {needsAmbientFallback && albumImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={albumImageUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-150 object-cover blur-3xl saturate-150 opacity-25 dark:opacity-35"
          />
        )}

        <Ripple color="var(--np-ripple, var(--md-sys-color-on-surface))" />

        <div className="relative z-10 flex w-full items-center gap-4 min-w-0">
          <AlbumCover
            alt={data.album || data.name || 'Album Art'}
            coverUrl={albumImageUrl}
          />

          <div className="min-w-0 flex-1 flex flex-col justify-between self-stretch py-0.5 gap-2.5">
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <p
                  className="text-xs sm:text-sm font-medium truncate"
                  style={{ color: 'var(--np-artist, var(--md-sys-color-on-surface-variant))' }}
                >
                  {data.artists || 'Unknown artist'}
                </p>
                <span
                  className="inline-flex shrink-0 items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide"
                  style={{
                    backgroundColor: 'var(--np-badge-bg, var(--md-sys-color-primary-container))',
                    color: 'var(--np-badge-fg, var(--md-sys-color-on-primary-container))',
                  }}
                >
                  <PlayingBars />
                  <span>{data.platform || 'Koito'}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </span>
              </div>
              <h3
                className="type-title text-base sm:text-lg truncate leading-snug"
                style={{ color: 'var(--np-title, var(--md-sys-color-on-surface))' }}
              >
                {data.name}
              </h3>
            </div>

            {hasDuration && data.duration ? (
              <TrackProgress
                key={progressKey}
                duration={data.duration}
                startedAt={data.startedAt}
                serverTime={data.serverTime}
                fetchedAt={data.fetchedAt}
              />
            ) : (
              <p
                className="text-[11px] font-medium opacity-80"
                style={{ color: 'var(--np-time, var(--md-sys-color-on-surface-variant))' }}
              >
                Playing on {data.platform || 'Koito'}
              </p>
            )}
          </div>
        </div>
      </button>

      <MusicLinksDialog
        dialogRef={dialogRef}
        trackName={data.name || ''}
        artists={data.artists}
        coverUrl={albumImageUrl}
        koitoUrl={data.url}
      />
    </>
  );
});
