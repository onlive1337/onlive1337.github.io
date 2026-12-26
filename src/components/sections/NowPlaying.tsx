"use client"
import { memo, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Music } from 'lucide-react';
import { useMusic, type PlayableMedia } from '@/hooks/use-music';
import { AmbientImage } from '@/components/ui/AmbientImage';
import { IdleCard } from '@/components/ui/IdleCard';
import { MusicLinksDialog } from "@/components/ui/MusicLinksDialog";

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
      <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 bg-surface-subtle border border-border rounded-lg flex items-center justify-center shadow-sm">
        <Music className="h-8 w-8 text-fg-muted" />
      </div>
    );
  }

  return (
    <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-lg overflow-hidden shadow-[0_1px_4px_rgb(0_0_0/0.25)]">
      <Image
        src={coverUrl}
        alt={alt}
        width={300}
        height={300}
        onError={() => setFailedCoverUrl(coverUrl)}
        className="object-cover absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        quality={80}
        sizes="112px"
      />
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

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between font-mono tabular-nums text-[11px] leading-none">
        <span className="text-(--np-elapsed)">{formatDuration(elapsed)}</span>
        <span className="text-(--np-muted)">{formatDuration(duration)}</span>
      </div>
      <progress
        className="music-progress"
        value={elapsed}
        max={duration}
        aria-label="Track playback progress"
      />
    </div>
  );
}

function MusicCard({ onOpen }: { onOpen: (track: PlayableMedia) => void }) {
  const { music: data, isLoading, isError: error } = useMusic();
  const albumImageUrl = data?.albumImageUrl;

  if (isLoading) {
    return (
      <div className="p-3 sm:p-3.5 rounded-2xl bg-surface border border-border">
        <div className="animate-pulse flex items-center gap-4 w-full">
          <div className="h-24 w-24 sm:h-28 sm:w-28 bg-surface-subtle rounded-lg shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="space-y-1.5">
              <div className="h-3.5 bg-surface-subtle rounded-full w-1/3" />
              <div className="h-5 bg-surface-subtle rounded-full w-3/4" />
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between">
                <div className="h-3 bg-surface-subtle rounded-full w-9" />
                <div className="h-3 bg-surface-subtle rounded-full w-9" />
              </div>
              <div className="h-1.5 bg-surface-subtle rounded-full w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data?.isPlaying) {
    return (
      <IdleCard
        icon={Music}
        label="Music"
        title={error ? 'Data unavailable' : 'Not playing'}
        caption={error ? "Couldn't load the current track" : 'See listening history'}
        href="https://music.onswix.me"
      />
    );
  }

  const hasDuration = Boolean(data.duration && data.duration > 0);
  const progressKey = `${data.id ?? data.name ?? ''}-${data.startedAt ?? 0}-${data.fetchedAt ?? 0}`;

  return (
    <button
      type="button"
      onClick={() => onOpen(data)}
      className="ambient-card group relative isolate flex w-full items-center text-left cursor-pointer rounded-2xl p-3 sm:p-3.5 overflow-hidden select-none border shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      {albumImageUrl && <AmbientImage key={albumImageUrl} src={albumImageUrl} />}

      <div className="relative z-10 flex w-full items-center gap-4 min-w-0">
        <AlbumCover
          alt={data.album || data.name || 'Album Art'}
          coverUrl={albumImageUrl}
        />

        <div className="min-w-0 flex-1 flex flex-col justify-between self-stretch py-0.5 gap-2.5">
          <div className="space-y-0.5 min-w-0">
            <p className="text-sm truncate text-(--np-muted)">
              {data.artists || 'Unknown artist'}
            </p>
            <h3 className="text-base sm:text-lg font-semibold truncate leading-snug text-(--np-title)">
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
            <p className="text-[11px] font-mono text-(--np-muted)">
              Playing on {data.platform || 'Koito'}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

export const NowPlaying = memo(function NowPlaying() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The clicked track, so the open dialog outlives the end of playback
  const [selected, setSelected] = useState<PlayableMedia | null>(null);

  const openLinks = (track: PlayableMedia) => {
    setSelected(track);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <MusicCard onOpen={openLinks} />
      <MusicLinksDialog
        dialogRef={dialogRef}
        trackName={selected?.name ?? ''}
        artists={selected?.artists}
        coverUrl={selected?.albumImageUrl}
        koitoUrl={selected?.url}
      />
    </>
  );
});
