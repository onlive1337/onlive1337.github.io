"use client"
import Image from "next/image"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from 'framer-motion'
import useSWR from 'swr'
import { Cake, Infinity as InfinityIcon, MapPin, Pencil, UserRound } from 'lucide-react'
import { InitialFadeIn } from '@/utils/Animations'
import { PreciseAge } from '@/components/PreciseAge'
import { fetchFromAPI } from '@/utils/api'
import Github from '@/components/icons/Github'
import Telegram from '@/components/icons/Telegram'
import Steam from '@/components/icons/Steam'
import Discord from '@/components/icons/Discord'
import type { DiscordData } from '@/types'

const statusColors = {
  online: 'bg-emerald-500',
  idle: 'bg-amber-500',
  dnd: 'bg-rose-500',
  offline: 'bg-zinc-500',
} as const;

const statusMessages = {
  online: 'Online',
  idle: 'Idle',
  dnd: 'Do not disturb',
  offline: 'Offline',
} as const;

const stickerLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/onlive1337',
    icon: Github,
    className: '-rotate-6 bg-[#18181b] text-white',
  },
  {
    name: 'Telegram',
    href: 'https://t.me/onswix',
    icon: Telegram,
    className: 'rotate-3 bg-[#29A9EB] text-white',
  },
  {
    name: 'Steam',
    href: 'https://steamcommunity.com/id/onswix',
    icon: Steam,
    className: '-rotate-3 bg-[#1b2838] text-white',
  },
  {
    name: 'Discord',
    href: 'https://discord.com/users/605732226201550892',
    icon: Discord,
    className: 'rotate-6 bg-[#5865F2] text-white',
  },
  {
    name: 'Koito',
    href: 'https://music.onswix.me',
    icon: InfinityIcon,
    className: '-rotate-6 bg-[#d9383a] text-white',
  },
] as const;

const fetchDiscordStatus = (endpoint: string) => fetchFromAPI<DiscordData>(endpoint);

function TopographicOverlay() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 380"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-fg opacity-[0.06] dark:opacity-[0.1]"
      fill="none"
    >
      <path
        d="M-40 70 C80 20, 180 120, 290 75 C390 35, 470 10, 560 65 C650 120, 740 80, 840 30"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-30 115 C90 60, 200 155, 310 105 C420 55, 490 45, 595 95 C685 140, 750 115, 840 70"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-30 165 C100 110, 195 200, 325 145 C435 98, 520 80, 625 135 C715 182, 770 155, 845 120"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-40 220 C85 170, 215 245, 345 190 C465 140, 540 125, 650 185 C740 232, 780 205, 850 175"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-35 280 C95 225, 225 305, 360 245 C485 190, 575 185, 680 245 C755 290, 800 265, 855 235"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-30 340 C110 285, 235 360, 385 295 C515 238, 600 240, 710 300 C780 340, 815 320, 860 295"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <ellipse cx="440" cy="195" rx="95" ry="42" stroke="currentColor" strokeWidth="1.1" transform="rotate(-14 440 195)" />
      <ellipse cx="440" cy="195" rx="62" ry="26" stroke="currentColor" strokeWidth="1.1" transform="rotate(-14 440 195)" />
      <ellipse cx="440" cy="195" rx="30" ry="12" stroke="currentColor" strokeWidth="1.1" transform="rotate(-14 440 195)" />
      <ellipse cx="195" cy="95" rx="70" ry="30" stroke="currentColor" strokeWidth="1.1" transform="rotate(10 195 95)" />
      <ellipse cx="195" cy="95" rx="36" ry="15" stroke="currentColor" strokeWidth="1.1" transform="rotate(10 195 95)" />
      <ellipse cx="670" cy="115" rx="78" ry="34" stroke="currentColor" strokeWidth="1.1" transform="rotate(-18 670 115)" />
      <ellipse cx="670" cy="115" rx="42" ry="18" stroke="currentColor" strokeWidth="1.1" transform="rotate(-18 670 115)" />
    </svg>
  );
}

function PostalStamp() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 150"
      className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-60 text-fg opacity-[0.09] dark:opacity-[0.13]"
      fill="none"
    >
      <path
        d="M8 58 C28 48, 48 68, 68 58 C88 48, 108 68, 128 58"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M8 76 C28 66, 48 86, 68 76 C88 66, 108 86, 128 76"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M8 94 C28 84, 48 104, 68 94 C88 84, 108 104, 128 94"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="196" cy="86" r="56" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="196" cy="86" r="42" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PaperclipIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 64"
      className="pointer-events-none absolute -top-5 left-2.5 z-20 h-14 w-7 text-neutral-500 dark:text-neutral-400 drop-shadow-sm"
      fill="none"
    >
      <path
        d="M11 42V15a7 7 0 0 1 14 0v29a10 10 0 0 1-20 0V19"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatusDot({ status }: { status: DiscordData }) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleClickOutside = () => setShowTooltip(false);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div
      className={`absolute -bottom-1 -right-1 z-20 h-5 w-5 rounded-full ${statusColors[status.status]} ring-2 ring-surface shadow-sm cursor-help transition-transform duration-200 hover:scale-110`}
      onClick={(e) => {
        e.stopPropagation();
        setShowTooltip((prev) => !prev);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setShowTooltip(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setShowTooltip(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setShowTooltip((prev) => !prev);
        } else if (e.key === 'Escape') {
          setShowTooltip(false);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Discord status: ${status.status}`}
    >
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 pointer-events-none"
          >
            <div className="bg-accent text-accent-fg text-[11px] font-medium py-1 px-2.5 rounded-full shadow-md whitespace-nowrap">
              {statusMessages[status.status]}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Hero() {
  const { data, isLoading } = useSWR('discord', fetchDiscordStatus, {
    refreshInterval: 60000,
    dedupingInterval: 30000,
    revalidateOnFocus: false,
  });

  const status: DiscordData | null = isLoading ? null : (data ?? { status: 'offline' });

  return (
    <section aria-label="Profile card" className="w-full pt-4">
      <InitialFadeIn delay={60}>
        <div className="relative rounded-[22px] bg-surface border border-border shadow-sm">
          {/* Clipped decorative layers */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]">
            <TopographicOverlay />
            <PostalStamp />
          </div>

          {/* Top-right overlapping tilted social stickers */}
          <div className="absolute -top-5 right-4 sm:right-6 z-20 flex items-center -space-x-1">
            {stickerLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl shadow-md border border-black/15 dark:border-white/15 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:rotate-0 hover:z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong ${item.className}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Card content */}
          <div className="relative z-10 p-6 sm:p-7 pt-9 sm:pt-8">
            <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
              {/* Clipped photo */}
              <div className="relative shrink-0 -rotate-2 hover:rotate-0 transition-transform duration-300 select-none">
                <PaperclipIcon />
                <div className="relative h-32 w-32 sm:h-38 sm:w-38 rounded-2xl overflow-hidden border border-border-strong shadow-md bg-surface-subtle">
                  <Image
                    src="/avatar.avif"
                    alt="Bobur Xamidov"
                    width={152}
                    height={152}
                    quality={85}
                    priority
                    className="object-cover w-full h-full"
                    sizes="(max-width: 640px) 128px, 152px"
                  />
                </div>
                {status && <StatusDot status={status} />}
              </div>

              {/* Passport info fields */}
              <dl className="flex-1 min-w-0 space-y-3">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-fg-muted lowercase">
                    <Pencil className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>name</span>
                  </dt>
                  <dd className="text-lg sm:text-xl font-bold tracking-tight text-fg lowercase leading-snug">
                    bobur xamidov
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-fg-muted lowercase">
                    <Cake className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>bday</span>
                  </dt>
                  <dd className="flex flex-wrap items-baseline gap-2 text-base sm:text-[17px] font-semibold text-fg lowercase leading-snug">
                    <span>june 30</span>
                    <span className="font-mono text-xs font-normal text-fg-muted">
                      (<PreciseAge /> y.o)
                    </span>
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-fg-muted lowercase">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>residence</span>
                  </dt>
                  <dd className="text-base sm:text-[17px] font-semibold text-fg lowercase leading-snug">
                    tashkent, uzbekistan
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-fg-muted lowercase">
                    <UserRound className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>pronoun</span>
                  </dt>
                  <dd className="text-base sm:text-[17px] font-semibold text-fg lowercase leading-snug">
                    he/him
                  </dd>
                </div>
              </dl>
            </div>

            {/* Passport MRZ code */}
            <div
              aria-hidden="true"
              className="mt-6 pt-3 border-t border-border/70 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-fg-muted/45 select-none overflow-hidden whitespace-nowrap leading-relaxed"
            >
              <p>PNUZBXAMIDOV&lt;&lt;BOBUR&lt;ONSWIX&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
              <p>20070630UZB0706301M&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
            </div>
          </div>
        </div>
      </InitialFadeIn>
    </section>
  );
}
