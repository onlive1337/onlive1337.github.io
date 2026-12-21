import type { CSSProperties } from 'react';
import {
  Hct,
  QuantizerCelebi,
  Score,
  SchemeExpressive,
  argbFromRgb,
  hexFromArgb,
} from '@material/material-color-utilities';

export interface AlbumSeedColors {
  primary: number;
  secondary: number;
}

const seedCache = new Map<string, AlbumSeedColors | null>();
const SAMPLE_SIZE = 32;

function loadImageColors(imageUrl: string): Promise<AlbumSeedColors | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = SAMPLE_SIZE;
        canvas.height = SAMPLE_SIZE;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(null);
          return;
        }

        ctx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        const pixels: number[] = [];

        for (let i = 0; i < data.length; i += 4) {
          const alpha = data[i + 3];
          if (alpha < 200) continue;
          pixels.push(argbFromRgb(data[i], data[i + 1], data[i + 2]));
        }

        if (pixels.length === 0) {
          resolve(null);
          return;
        }

        const quantized = QuantizerCelebi.quantize(pixels, 128);
        const scored = Score.score(quantized, { desired: 2 });
        const primary = scored[0];
        if (typeof primary !== 'number') {
          resolve(null);
          return;
        }

        resolve({
          primary,
          secondary: typeof scored[1] === 'number' ? scored[1] : primary,
        });
      } catch {
        // Canvas is tainted when image CDN does not allow CORS
        resolve(null);
      }
    };

    img.onerror = () => {
      resolve(null);
    };

    img.src = imageUrl;
  });
}

export async function extractSeedColors(imageUrl: string): Promise<AlbumSeedColors | null> {
  if (typeof window === 'undefined' || !imageUrl) {
    return null;
  }

  if (seedCache.has(imageUrl)) {
    return seedCache.get(imageUrl) ?? null;
  }

  const seeds = await loadImageColors(imageUrl);
  seedCache.set(imageUrl, seeds);
  return seeds;
}

export function buildAlbumCardStyle(seeds: AlbumSeedColors, isDark: boolean): CSSProperties {
  const primaryHct = Hct.fromInt(seeds.primary);
  const secondaryHct = Hct.fromInt(seeds.secondary);
  const scheme = new SchemeExpressive(primaryHct, isDark, 0.0, '2025', 'phone');

  const bgStart = isDark
    ? hexFromArgb(
        Hct.from(primaryHct.hue, Math.min(Math.max(primaryHct.chroma * 0.45, 10), 28), 16).toInt()
      )
    : hexFromArgb(
        Hct.from(primaryHct.hue, Math.min(Math.max(primaryHct.chroma * 0.32, 8), 22), 95).toInt()
      );

  const bgEnd = isDark
    ? hexFromArgb(
        Hct.from(secondaryHct.hue, Math.min(Math.max(secondaryHct.chroma * 0.35, 8), 22), 11).toInt()
      )
    : hexFromArgb(
        Hct.from(secondaryHct.hue, Math.min(Math.max(secondaryHct.chroma * 0.28, 6), 18), 91).toInt()
      );

  const border = isDark
    ? hexFromArgb(Hct.from(primaryHct.hue, Math.min(primaryHct.chroma * 0.3, 18), 28).toInt())
    : hexFromArgb(Hct.from(primaryHct.hue, Math.min(primaryHct.chroma * 0.26, 16), 84).toInt());

  const onSurface = hexFromArgb(scheme.onSurface);
  const onSurfaceVariant = hexFromArgb(scheme.onSurfaceVariant);

  return {
    '--np-bg-start': bgStart,
    '--np-bg-end': bgEnd,
    '--np-border': border,
    '--np-title': onSurface,
    '--np-artist': onSurfaceVariant,
    '--np-time': onSurfaceVariant,
    '--np-track': isDark ? `${onSurface}29` : `${onSurface}1f`,
    '--np-fill': hexFromArgb(scheme.primary),
    '--np-thumb': onSurface,
    '--np-badge-bg': hexFromArgb(scheme.primaryContainer),
    '--np-badge-fg': hexFromArgb(scheme.onPrimaryContainer),
    '--np-ripple': onSurface,
  } as CSSProperties;
}
