"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Music, X } from "lucide-react";
import { Ripple } from "@/components/ui/Ripple";

interface MusicLinksDialogProps {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  trackName: string;
  artists?: string;
  coverUrl?: string;
  koitoUrl?: string;
}

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  const wasBlock = getComputedStyle(probe).display === "block";
  probe.style.display = "none";
  cachedSupportsDisplayTransition =
    wasBlock && getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

async function closeTopLayer(dialog: HTMLDialogElement | null): Promise<void> {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 500)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  if (dialog.open) {
    dialog.close();
  }
}

function SpotifyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.85.21c-2.34-1.43-5.28-1.75-8.75-.96a.62.62 0 1 1-.27-1.22c3.8-.87 7.05-.5 9.66 1.1.29.18.39.57.21.87Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.68-1.65-6.77-2.12-9.94-1.16a.78.78 0 0 1-.45-1.49c3.62-1.1 8.13-.57 11.2 1.32.37.23.48.71.26 1.07Zm.1-2.83c-3.22-1.91-8.52-2.09-11.59-1.15a.94.94 0 1 1-.55-1.79c3.53-1.07 9.39-.86 13.09 1.34a.94.94 0 0 1-.95 1.6Z" />
    </svg>
  );
}

function AppleMusicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M16.5 4.2v10.05a3.25 3.25 0 1 1-1.5-2.73V7.35l-6 1.35v7.05a3.25 3.25 0 1 1-1.5-2.73V6.15c0-.66.45-1.23 1.09-1.38l6.9-1.56c.6-.14 1.01.39 1.01.99Z" />
    </svg>
  );
}

function YouTubeMusicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm-1.6-7.6v5.2L15 12l-4.6-2.6Z" />
    </svg>
  );
}

function YandexMusicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm2.5 5.2v9.6h-1.8v-4.2l-3.4 4.2H7.1l4.1-5-3.8-4.6h2.2l3.1 3.8V7.2h1.8Z" />
    </svg>
  );
}

function SoundCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M17.5 10.6c-.45 0-.88.09-1.27.25a4.6 4.6 0 0 0-4.48-3.55c-.34 0-.67.04-.99.11v9.59h6.74a3.2 3.2 0 1 0 0-6.4ZM8.5 8.5c-.41 0-.75.34-.75.75v7c0 .41.34.75.75.75s.75-.34.75-.75v-7c0-.41-.34-.75-.75-.75Zm-2.5 2c-.41 0-.75.34-.75.75v5c0 .41.34.75.75.75s.75-.34.75-.75v-5c0-.41-.34-.75-.75-.75Zm-2.5 2c-.41 0-.75.34-.75.75v3c0 .41.34.75.75.75s.75-.34.75-.75v-3c0-.41-.34-.75-.75-.75Z" />
    </svg>
  );
}

function KoitoIcon() {
  return <Music className="w-5 h-5" aria-hidden="true" />;
}

export function MusicLinksDialog({
  dialogRef,
  trackName,
  artists,
  coverUrl,
  koitoUrl,
}: MusicLinksDialogProps) {
  const headingId = useId();
  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasValidCover = Boolean(coverUrl && failedCoverUrl !== coverUrl);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void closeTopLayer(dialog);
      }
    };

    dialog.addEventListener("cancel", handleCancel);

    let cleanLightDismiss: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          void closeTopLayer(dialog);
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanLightDismiss = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      cleanLightDismiss?.();
    };
  }, [dialogRef]);

  const handleClose = () => {
    void closeTopLayer(dialogRef.current);
  };

  const fullTitle = [artists, trackName].filter(Boolean).join(" - ");
  const query = encodeURIComponent([artists, trackName].filter(Boolean).join(" "));

  const handleCopy = async () => {
    if (!fullTitle || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(fullTitle);
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may fail in restricted contexts
    }
  };

  const platforms = [
    {
      name: "Spotify",
      subtitle: "Search on Spotify",
      href: `https://open.spotify.com/search/${query}`,
      icon: SpotifyIcon,
      iconStyle: "bg-md-primary-container text-md-on-primary-container",
    },
    {
      name: "Apple Music",
      subtitle: "Search on Apple Music",
      href: `https://music.apple.com/search?term=${query}`,
      icon: AppleMusicIcon,
      iconStyle: "bg-md-secondary-container text-md-on-secondary-container",
    },
    {
      name: "YouTube Music",
      subtitle: "Search on YouTube Music",
      href: `https://music.youtube.com/search?q=${query}`,
      icon: YouTubeMusicIcon,
      iconStyle: "bg-md-tertiary-container text-md-on-tertiary-container",
    },
    {
      name: "Yandex Music",
      subtitle: "Search on Yandex Music",
      href: `https://music.yandex.ru/search?text=${query}`,
      icon: YandexMusicIcon,
      iconStyle: "bg-md-primary-container text-md-on-primary-container",
    },
    {
      name: "SoundCloud",
      subtitle: "Search on SoundCloud",
      href: `https://soundcloud.com/search?q=${query}`,
      icon: SoundCloudIcon,
      iconStyle: "bg-md-secondary-container text-md-on-secondary-container",
    },
    ...(koitoUrl
      ? [
          {
            name: "Koito",
            subtitle: "Track history & stats",
            href: koitoUrl,
            icon: KoitoIcon,
            iconStyle: "bg-md-tertiary-container text-md-on-tertiary-container",
          },
        ]
      : []),
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m3-dialog m-auto w-[min(calc(100vw-2rem),26rem)] max-h-[85dvh] rounded-m3-2xl bg-md-surface-container-high text-md-on-surface p-5 sm:p-6 shadow-2xl border border-md-outline-variant/25 outline-none"
    >
      <div className="flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center gap-3.5">
          {hasValidCover && coverUrl ? (
            <div className="relative h-14 w-14 shrink-0 rounded-m3-md overflow-hidden shadow-md">
              <Image
                src={coverUrl}
                alt={trackName || "Album art"}
                width={128}
                height={128}
                onError={() => setFailedCoverUrl(coverUrl)}
                className="object-cover w-full h-full"
                sizes="56px"
                quality={80}
              />
            </div>
          ) : (
            <div className="h-14 w-14 shrink-0 rounded-m3-md bg-md-surface-container-highest flex items-center justify-center">
              <Music className="h-6 w-6 text-md-on-surface-variant" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h1
              id={headingId}
              className="type-title text-base sm:text-lg text-md-on-surface truncate"
            >
              {trackName}
            </h1>
            {artists && (
              <p className="text-xs sm:text-sm font-medium text-md-on-surface-variant truncate">
                {artists}
              </p>
            )}
          </div>

          <button
            type="button"
            autoFocus
            onClick={handleClose}
            aria-label="Close"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-md-surface-container-highest text-md-on-surface-variant hover:text-md-on-surface shape-morph cursor-pointer overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-md-primary"
          >
            <Ripple />
            <X className="w-5 h-5 relative z-10" />
          </button>
        </div>

        {/* Platform links — MD3E Segmented List */}
        <div className="flex flex-col gap-1">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="group m3-segmented-item flex items-center gap-3.5 px-4 py-3 bg-md-surface-container hover:bg-md-surface-container-highest relative overflow-hidden select-none"
              >
                <Ripple />
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-m3-md group-hover:rounded-xl shape-morph ${platform.iconStyle}`}
                >
                  <Icon />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="type-title text-sm text-md-on-surface group-hover:text-md-primary truncate">
                    {platform.name}
                  </p>
                  <p className="text-xs font-medium text-md-on-surface-variant truncate">
                    {platform.subtitle}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-md-on-surface-variant opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </a>
            );
          })}
        </div>

        {/* Copy action */}
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="relative flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full bg-md-secondary-container hover:bg-md-secondary-container/80 text-md-on-secondary-container font-display font-bold text-xs sm:text-sm shape-morph active:scale-[0.98] overflow-hidden cursor-pointer select-none"
        >
          <Ripple color="var(--md-sys-color-on-secondary-container)" />
          {copied ? (
            <>
              <Check className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Copy track title</span>
            </>
          )}
        </button>
      </div>
    </dialog>
  );
}
