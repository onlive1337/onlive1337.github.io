import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { NowPlaying } from '@/components/sections/NowPlaying';
import { Gaming } from '@/components/sections/Gaming';
import { InitialFadeIn } from '@/utils/Animations';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-4 pt-24 sm:pt-28 pb-28 sm:pb-16 space-y-6">
      <Hero />

      <InitialFadeIn delay={140}>
        <section aria-labelledby="live-activity-heading" className="space-y-2.5">
          <h2
            id="live-activity-heading"
            className="font-mono text-[11px] uppercase tracking-widest text-fg-subtle px-1"
          >
            Live Activity
          </h2>
          <div className="space-y-3">
            <NowPlaying />
            <Gaming />
          </div>
        </section>
      </InitialFadeIn>
    </main>
  );
}
