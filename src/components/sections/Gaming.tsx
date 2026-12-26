"use client"
import { memo } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { useSteam } from '@/hooks/use-steam';
import { AmbientImage } from '@/components/ui/AmbientImage';
import { IdleCard } from '@/components/ui/IdleCard';

export const Gaming = memo(function Gaming() {
  const { game: data, isLoading, isError: error } = useSteam();

  if (isLoading) {
    return (
      <div className="p-3 sm:p-3.5 rounded-2xl bg-surface border border-border">
        <div className="animate-pulse flex items-center gap-4 w-full">
          <div className="h-24 w-24 sm:h-28 sm:w-28 bg-surface-subtle rounded-lg shrink-0" />
          <div className="flex-1 space-y-2.5">
            <div className="h-3.5 bg-surface-subtle rounded-full w-1/3" />
            <div className="h-5 bg-surface-subtle rounded-full w-2/3" />
            <div className="h-3 bg-surface-subtle rounded-full w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data?.imageUrl || !data.name || !data.gameId) {
    return (
      <IdleCard
        icon={Gamepad2}
        label="Steam"
        title={error ? 'Data unavailable' : 'Not playing'}
        caption={error ? "Couldn't load Steam activity" : 'No recent activity'}
        href="https://steamcommunity.com/id/onswix"
      />
    );
  }

  const { imageUrl, name, gameId, isPlaying, playTime2Weeks } = data;

  return (
    <a
      href={`https://store.steampowered.com/app/${gameId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="ambient-card group relative isolate flex w-full items-center text-left rounded-2xl p-3 sm:p-3.5 overflow-hidden select-none border shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <AmbientImage key={imageUrl} src={imageUrl} />

      <div className="relative z-10 flex w-full items-center gap-4 min-w-0">
        <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-lg overflow-hidden shadow-[0_1px_4px_rgb(0_0_0/0.25)]">
          <Image
            src={imageUrl}
            alt={name}
            width={300}
            height={140}
            className="object-cover absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            sizes="112px"
            quality={80}
          />
        </div>

        <div className="min-w-0 flex-1 flex flex-col justify-between self-stretch py-0.5 gap-2.5">
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2 text-sm text-(--np-muted)">
              {isPlaying && (
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              )}
              <span className="truncate">{isPlaying ? 'Playing on Steam' : 'Recently on Steam'}</span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold truncate leading-snug text-(--np-title)">
              {name}
            </h3>
          </div>

          <div className="flex items-center justify-between gap-2 text-(--np-muted)">
            <p className="font-mono text-[11px] truncate">
              {isPlaying
                ? 'In-game right now'
                : playTime2Weeks
                  ? `${Math.round(playTime2Weeks / 60)} hrs past 2 weeks`
                  : 'Recently launched'}
            </p>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </a>
  );
});
