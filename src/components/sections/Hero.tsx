"use client"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { motion, useReducedMotion } from "framer-motion"
import useSWR from 'swr'
import {
  ArrowUpRight,
  AudioLines,
  Briefcase,
  GraduationCap,
  MapPin,
  Moon,
  Sun,
} from 'lucide-react'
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
    hoverClass:
      'hover:text-fg hover:border-fg/35 hover:bg-surface-subtle hover:shadow-[0_4px_14px_-4px_rgba(0,0,0,0.18)] dark:hover:shadow-[0_4px_16px_-4px_rgba(255,255,255,0.12)]',
  },
  {
    name: 'Telegram',
    href: 'https://t.me/onswix',
    icon: Telegram,
    hoverClass:
      'hover:text-[#29A9EB] hover:border-[#29A9EB]/45 hover:bg-[#29A9EB]/10 hover:shadow-[0_4px_14px_-4px_rgba(41,169,235,0.35)]',
  },
  {
    name: 'Steam',
    href: 'https://steamcommunity.com/id/onswix',
    icon: Steam,
    hoverClass:
      'hover:text-[#1b74b8] dark:hover:text-[#66c0f4] hover:border-[#66c0f4]/45 hover:bg-[#66c0f4]/10 hover:shadow-[0_4px_14px_-4px_rgba(102,192,244,0.35)]',
  },
  {
    name: 'Discord',
    href: 'https://discord.com/users/605732226201550892',
    icon: Discord,
    hoverClass:
      'hover:text-[#5865F2] hover:border-[#5865F2]/45 hover:bg-[#5865F2]/10 hover:shadow-[0_4px_14px_-4px_rgba(88,101,242,0.35)]',
  },
  {
    name: 'Koito',
    href: 'https://music.onswix.me',
    icon: AudioLines,
    hoverClass:
      'hover:text-[#e5484d] hover:border-[#e5484d]/45 hover:bg-[#e5484d]/10 hover:shadow-[0_4px_14px_-4px_rgba(229,72,77,0.35)]',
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

const tashkentHourFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tashkent',
  hour: '2-digit',
  hour12: false,
});

const revealEase = [0.22, 1, 0.36, 1] as const;

function StatusDot({
  status,
  className = 'h-1.5 w-1.5',
}: {
  status: DiscordData['status'];
  className?: string;
}) {
  const isOnline = status === 'online';

  return (
    <span className={`relative inline-flex shrink-0 ${className}`} aria-hidden="true">
      {isOnline && (
        <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
      )}
      <span className={`relative inline-flex h-full w-full rounded-full ${statusDotColors[status]}`} />
    </span>
  );
}

function TashkentClock() {
  const [clock, setClock] = useState<{ time: string; isDay: boolean } | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const hour = Number.parseInt(tashkentHourFormatter.format(now), 10);
      setClock({
        time: tashkentFormatter.format(now),
        isDay: hour >= 6 && hour < 19,
      });
    };

    const raf = requestAnimationFrame(update);
    const interval = window.setInterval(update, 1000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(interval);
    };
  }, []);

  const TimeIcon = clock && !clock.isDay ? Moon : Sun;

  return (
    <div
      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted tabular-nums whitespace-nowrap"
      title={clock ? `Tashkent local time (${clock.isDay ? 'daytime' : 'nighttime'})` : 'Tashkent local time'}
    >
      <TimeIcon className="h-3 w-3 shrink-0 text-fg-subtle" aria-hidden="true" />
      <span>{clock?.time ?? '--:--:--'}</span>
      <span className="hidden sm:inline text-fg-subtle">Tashkent</span>
      <span className="hidden md:inline text-fg-subtle/70">UTC+5</span>
    </div>
  );
}

const spotlightStyle: CSSProperties = {
  background:
    'radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--app-fg) 6%, transparent), transparent 65%)',
  opacity: 'var(--spot-opacity, 0)',
};

const blueprintGridStyle: CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, var(--app-fg) 1px, transparent 1px), linear-gradient(to bottom, var(--app-fg) 1px, transparent 1px)',
  backgroundSize: '28px 28px',
  maskImage: 'radial-gradient(ellipse 90% 85% at 100% 100%, #000 0%, rgba(0,0,0,0.45) 45%, transparent 82%)',
  WebkitMaskImage:
    'radial-gradient(ellipse 90% 85% at 100% 100%, #000 0%, rgba(0,0,0,0.45) 45%, transparent 82%)',
};

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { data, isLoading } = useSWR('discord', fetchDiscordStatus, {
    refreshInterval: 60000,
    dedupingInterval: 30000,
    revalidateOnFocus: false,
  });

  const status: DiscordData['status'] = isLoading ? 'offline' : (data?.status ?? 'offline');

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    node.style.setProperty('--my', `${e.clientY - rect.top}px`);
    node.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    cardRef.current?.style.setProperty('--spot-opacity', '0');
  };

  const itemMotion = (delay: number) =>
    reduce
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.25, delay },
        }
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: revealEase },
        };

  return (
    <section aria-label="Profile overview">
      <InitialFadeIn delay={60}>
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative rounded-2xl bg-surface border border-border shadow-sm overflow-hidden"
        >
          {/* Monochrome interactive spotlight + subtle blueprint backdrop */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl" aria-hidden="true">
            <div
              className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
              style={blueprintGridStyle}
            />
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={spotlightStyle}
            />
            {/* Engineered corner ticks */}
            <span className="absolute top-2.5 left-2.5 h-2 w-2 border-t border-l border-border-strong/80" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 border-t border-r border-border-strong/80" />
            <span className="absolute bottom-2.5 left-2.5 h-2 w-2 border-b border-l border-border-strong/80" />
            <span className="absolute bottom-2.5 right-2.5 h-2 w-2 border-b border-r border-border-strong/80" />
          </div>

          {/* Top system status bar */}
          <div className="relative z-10 px-5 py-3 border-b border-border bg-surface-subtle/50 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[10px] text-fg-subtle/70 select-none" aria-hidden="true">
                +
              </span>
              <span className="font-mono text-xs font-medium text-fg truncate">
                onswix.me
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface border border-border font-mono text-[11px] text-fg-muted shrink-0"
                title={`Discord status: ${statusLabels[status]}`}
              >
                <StatusDot status={status} />
                <span>{statusLabels[status]}</span>
              </span>
            </div>

            <TashkentClock />
          </div>

          {/* Main profile body */}
          <div className="relative z-10 p-5 sm:p-6 space-y-5">
            <motion.div
              {...itemMotion(0.08)}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5"
            >
              {/* Double-framed avatar */}
              <div className="group/avatar relative h-22 w-22 sm:h-26 sm:w-26 shrink-0 select-none">
                <div className="h-full w-full p-1 rounded-2xl bg-surface-subtle border border-border-strong shadow-sm transition-colors duration-300 group-hover/avatar:border-fg/30">
                  <div className="relative h-full w-full rounded-[12px] overflow-hidden bg-surface-elevated">
                    <Image
                      src="/avatar.avif"
                      alt="Bobur Xamidov (onswix)"
                      width={104}
                      height={104}
                      quality={85}
                      priority
                      className="object-cover w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/avatar:scale-[1.03]"
                      sizes="(max-width: 640px) 88px, 104px"
                    />
                  </div>
                </div>
                {!isLoading && (
                  <span
                    aria-label={`Discord status: ${statusLabels[status]}`}
                    className="absolute bottom-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-surface ring-2 ring-surface"
                  >
                    <StatusDot status={status} className="h-3 w-3" />
                  </span>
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
            </motion.div>

            {/* Tactile system info tiles */}
            <motion.div
              {...itemMotion(0.16)}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            >
              <Link
                href="/experience"
                className="group/tile rounded-xl border border-border bg-surface-subtle/50 px-3.5 py-3 space-y-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                    <Briefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>work</span>
                  </span>
                  <ArrowUpRight
                    className="h-3 w-3 text-fg-subtle opacity-0 -translate-x-0.5 translate-y-0.5 transition-all duration-200 group-hover/tile:opacity-100 group-hover/tile:translate-x-0 group-hover/tile:translate-y-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-fg leading-tight">Uzum Bank</p>
                  <p className="text-xs text-fg-muted leading-tight">Tech Support Engineer</p>
                </div>
              </Link>

              <Link
                href="/experience"
                className="group/tile rounded-xl border border-border bg-surface-subtle/50 px-3.5 py-3 space-y-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                    <GraduationCap className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>study</span>
                  </span>
                  <ArrowUpRight
                    className="h-3 w-3 text-fg-subtle opacity-0 -translate-x-0.5 translate-y-0.5 transition-all duration-200 group-hover/tile:opacity-100 group-hover/tile:translate-x-0 group-hover/tile:translate-y-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-fg leading-tight">ITPU</p>
                  <p className="text-xs text-fg-muted leading-tight">Software Engineering</p>
                </div>
              </Link>

              <div className="rounded-xl border border-border bg-surface-subtle/50 px-3.5 py-3 space-y-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-subtle">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                  <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>base</span>
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-fg leading-tight">Tashkent, UZ</p>
                  <p className="text-xs text-fg-muted font-mono leading-tight tabular-nums">
                    41.3°N 69.2°E
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Subtle coordinate watermark */}
            <div className="flex justify-end -mt-2" aria-hidden="true">
              <span className="font-mono text-[10px] tracking-tight text-fg-subtle/50 tabular-nums select-none">
                41.2995°N 69.2401°E
              </span>
            </div>
          </div>

          {/* Footer social bar */}
          <motion.div
            {...itemMotion(0.24)}
            className="relative z-10 px-5 py-3.5 border-t border-border bg-surface-subtle/30 flex flex-wrap items-center gap-2"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/social inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface border border-border text-xs font-medium text-fg-muted transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong ${social.hoverClass}`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/social:scale-110" />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </motion.div>
        </div>
      </InitialFadeIn>
    </section>
  );
}
