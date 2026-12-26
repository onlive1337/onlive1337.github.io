"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Music, X } from "lucide-react";
import { AmbientImage } from "@/components/ui/AmbientImage";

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
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.85.21c-2.34-1.43-5.28-1.75-8.75-.96a.62.62 0 1 1-.27-1.22c3.8-.87 7.05-.5 9.66 1.1.29.18.39.57.21.87Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.68-1.65-6.77-2.12-9.94-1.16a.78.78 0 0 1-.45-1.49c3.62-1.1 8.13-.57 11.2 1.32.37.23.48.71.26 1.07Zm.1-2.83c-3.22-1.91-8.52-2.09-11.59-1.15a.94.94 0 1 1-.55-1.79c3.53-1.07 9.39-.86 13.09 1.34a.94.94 0 0 1-.95 1.6Z" />
    </svg>
  );
}

function AppleMusicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M16.5 4.2v10.05a3.25 3.25 0 1 1-1.5-2.73V7.35l-6 1.35v7.05a3.25 3.25 0 1 1-1.5-2.73V6.15c0-.66.45-1.23 1.09-1.38l6.9-1.56c.6-.14 1.01.39 1.01.99Z" />
    </svg>
  );
}

function YouTubeMusicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm-1.6-7.6v5.2L15 12l-4.6-2.6Z" />
    </svg>
  );
}

function YandexMusicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm2.5 5.2v9.6h-1.8v-4.2l-3.4 4.2H7.1l4.1-5-3.8-4.6h2.2l3.1 3.8V7.2h1.8Z" />
    </svg>
  );
}

function SoundCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M17.5 10.6c-.45 0-.88.09-1.27.25a4.6 4.6 0 0 0-4.48-3.55c-.34 0-.67.04-.99.11v9.59h6.74a3.2 3.2 0 1 0 0-6.4ZM8.5 8.5c-.41 0-.75.34-.75.75v7c0 .41.34.75.75.75s.75-.34.75-.75v-7c0-.41-.34-.75-.75-.75Zm-2.5 2c-.41 0-.75.34-.75.75v5c0 .41.34.75.75.75s.75-.34.75-.75v-5c0-.41-.34-.75-.75-.75Zm-2.5 2c-.41 0-.75.34-.75.75v3c0 .41.34.75.75.75s.75-.34.75-.75v-3c0-.41-.34-.75-.75-.75Z" />
    </svg>
  );
}

function KoitoIcon() {
  return <Music className="w-4 h-4" aria-hidden="true" />;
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
    },
    {
      name: "Apple Music",
      subtitle: "Search on Apple Music",
      href: `https://music.apple.com/search?term=${query}`,
      icon: AppleMusicIcon,
    },
    {
      name: "YouTube Music",
      subtitle: "Search on YouTube Music",
      href: `https://music.youtube.com/search?q=${query}`,
      icon: YouTubeMusicIcon,
    },
    {
      name: "Yandex Music",
      subtitle: "Search on Yandex Music",
      href: `https://music.yandex.ru/search?text=${query}`,
      icon: YandexMusicIcon,
    },
    {
      name: "SoundCloud",
      subtitle: "Search on SoundCloud",
      href: `https://soundcloud.com/search?q=${query}`,
      icon: SoundCloudIcon,
    },
    ...(koitoUrl
      ? [
          {
            name: "Koito",
            subtitle: "Track history & stats",
            href: koitoUrl,
            icon: KoitoIcon,
          },
        ]
      : []),
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="app-dialog ambient-card isolate m-auto w-[min(calc(100vw-2rem),25rem)] max-h-[85dvh] overflow-hidden rounded-2xl text-fg shadow-2xl border outline-none"
    >
      {coverUrl && <AmbientImage key={coverUrl} src={coverUrl} />}

      <div className="flex max-h-[85dvh] flex-col gap-4 overflow-y-auto overscroll-contain p-5">
        {/* Header */}
        <div className="flex items-center gap-3.5">
          {hasValidCover && coverUrl ? (
            <div className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden shadow-[0_1px_4px_rgb(0_0_0/0.25)]">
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
            <div className="h-14 w-14 shrink-0 rounded-lg bg-(--np-tile) border border-(--np-tile-border) flex items-center justify-center">
              <Music className="h-5 w-5 text-fg-muted" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h2
              id={headingId}
              className="text-base font-semibold text-(--np-title) truncate"
            >
              {trackName}
            </h2>
            {artists && (
              <p className="text-sm text-(--np-muted) truncate">
                {artists}
              </p>
            )}
          </div>

          <button
            type="button"
            autoFocus
            onClick={handleClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--np-tile) hover:bg-(--np-tile-hover) border border-(--np-tile-border) text-(--np-muted) hover:text-(--np-title) transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-border-strong"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Platform links */}
        <div className="flex flex-col gap-1.5">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-(--np-tile) hover:bg-(--np-tile-hover) border border-(--np-tile-border) transition-colors select-none"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--np-tile) border border-(--np-tile-border) text-(--np-title)">
                  <Icon />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-(--np-title) truncate">
                    {platform.name}
                  </p>
                  <p className="text-[11px] text-(--np-muted) truncate">
                    {platform.subtitle}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-(--np-muted) group-hover:text-(--np-title) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
              </a>
            );
          })}
        </div>

        {/* Copy action */}
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-accent hover:opacity-90 text-accent-fg font-semibold text-xs sm:text-sm transition-opacity active:scale-[0.99] cursor-pointer select-none"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy track title</span>
            </>
          )}
        </button>
      </div>
    </dialog>
  );
}
