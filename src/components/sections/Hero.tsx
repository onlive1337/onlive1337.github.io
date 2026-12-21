"use client"
import Image from "next/image"
import { useEffect, useState } from "react"
import useSWR from 'swr'
import { AudioLines, Briefcase, Clock, GraduationCap, MapPin } from 'lucide-react'
import { InitialFadeIn } from '@/utils/Animations'
import { fetchFromAPI } from '@/utils/api'
import Github from '@/components/icons/Github'
import Telegram from '@/components/icons/Telegram'
import Steam from '@/components/icons/Steam'
import Discord from '@/components/icons/Discord'
import type { DiscordData } from '@/types'

const statusDotColors = {
  online: 'bg-emerald-500',
  idle: 'bg-amber-500',
  dnd: 'bg-rose-500',
  offline: 'bg-zinc-400 dark:bg-zinc-500',
} as const;

const statusLabels = {
  online: 'online',
  idle: 'idle',
  dnd: 'dnd',
  offline: 'offline',
} as const;

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/onlive1337',
    icon: Github,
    hoverClass: 'hover:text-fg hover:border-fg/35 hover:bg-surface-subtle',
  },
  {
    name: 'Telegram',
    href: 'https://t.me/onswix',
    icon: Telegram,
    hoverClass: 'hover:text-[#29A9EB] hover:border-[#29A9EB]/40 hover:bg-[#29A9EB]/10',
  },
  {
    name: 'Steam',
    href: 'https://steamcommunity.com/id/onswix',
    icon: Steam,
    hoverClass: 'hover:text-[#1b74b8] dark:hover:text-[#66c0f4] hover:border-[#66c0f4]/40 hover:bg-[#66c0f4]/10',
  },
  {
    name: 'Discord',
    href: 'https://discord.com/users/605732226201550892',
    icon: Discord,
    hoverClass: 'hover:text-[#5865F2] hover:border-[#5865F2]/40 hover:bg-[#5865F2]/10',
  },
  {
    name: 'Koito',
    href: 'https://music.onswix.me',
    icon: AudioLines,
    hoverClass: 'hover:text-[#e5484d] hover:border-[#e5484d]/40 hover:bg-[#e5484d]/10',
  },
] as const;

const fetchDiscordStatus = (endpoint: string) => fetchFromAPI<DiscordData>(endpoint);

const tashkentFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tashkent',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function TashkentClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(tashkentFormatter.format(new Date()));
    const raf = requestAnimationFrame(update);
    const interval = window.setInterval(update, 1000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted tabular-nums whitespace-nowrap">
      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{time ?? '--:--:--'}</span>
      <span className="hidden sm:inline text-fg-subtle">UTC+5</span>
    </div>
  );
}

export function Hero() {
  const { data, isLoading } = useSWR('discord', fetchDiscordStatus, {
    refreshInterval: 60000,
    dedupingInterval: 30000,
    revalidateOnFocus: false,
  });

  const status: DiscordData['status'] = isLoading ? 'offline' : (data?.status ?? 'offline');

  return (
    <section aria-label="Profile overview">
      <InitialFadeIn delay={60}>
        <div className="rounded-2xl bg-surface border border-border shadow-sm overflow-hidden">
          {/* Top system status bar */}
          <div className="px-5 py-3 border-b border-border bg-surface-subtle/50 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-xs font-medium text-fg truncate">
                onswix.me
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface border border-border font-mono text-[11px] text-fg-muted shrink-0"
                title={`Discord status: ${statusLabels[status]}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusDotColors[status]}`} />
                <span>{statusLabels[status]}</span>
              </span>
            </div>

            <TashkentClock />
          </div>

          {/* Main profile body */}
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              {/* Avatar */}
              <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 select-none">
                <div className="h-full w-full rounded-2xl overflow-hidden border border-border-strong bg-surface-subtle shadow-sm">
                  <Image
                    src="/avatar.avif"
                    alt="Bobur Xamidov (onswix)"
                    width={96}
                    height={96}
                    quality={85}
                    priority
                    className="object-cover w-full h-full"
                    sizes="(max-width: 640px) 80px, 96px"
                  />
                </div>
                {!isLoading && (
                  <span
                    aria-label={`Discord status: ${statusLabels[status]}`}
                    className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full ${statusDotColors[status]} ring-2 ring-surface`}
                  />
                )}
              </div>

              {/* Name & bio */}
              <div className="min-w-0 flex-1">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg leading-none">
                  onswix
                </h1>
                <p className="text-sm font-medium text-fg-muted mt-1">
                  Bobur Xamidov
                </p>
                <p className="text-sm text-fg-muted leading-relaxed mt-2.5">
                  Building full-stack web apps, tinkering with Linux, observability tools, and self-hosting my own services.
                </p>
              </div>
            </div>

            {/* System info grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border rounded-xl border border-border bg-surface-subtle/40 overflow-hidden">
              <div className="px-4 py-3 space-y-1">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                  <Briefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>work</span>
                </dt>
                <dd className="space-y-0.5">
                  <p className="text-sm font-semibold text-fg leading-tight">Uzum Bank</p>
                  <p className="text-xs text-fg-muted leading-tight">Tech Support Engineer</p>
                </dd>
              </div>

              <div className="px-4 py-3 space-y-1">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                  <GraduationCap className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>study</span>
                </dt>
                <dd className="space-y-0.5">
                  <p className="text-sm font-semibold text-fg leading-tight">ITPU</p>
                  <p className="text-xs text-fg-muted leading-tight">Software Engineering</p>
                </dd>
              </div>

              <div className="px-4 py-3 space-y-1">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                  <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>base</span>
                </dt>
                <dd className="space-y-0.5">
                  <p className="text-sm font-semibold text-fg leading-tight">Tashkent, UZ</p>
                  <p className="text-xs text-fg-muted font-mono leading-tight">Asia/Tashkent</p>
                </dd>
              </div>
            </dl>
          </div>

          {/* Footer social bar */}
          <div className="px-5 py-3.5 border-t border-border bg-surface-subtle/30 flex flex-wrap items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface border border-border text-xs font-medium text-fg-muted transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong ${social.hoverClass}`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </InitialFadeIn>
    </section>
  );
}
