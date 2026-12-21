import { Hero } from '@/components/sections/Hero';
import { NowPlaying } from '@/components/sections/NowPlaying';
import { Gaming } from '@/components/sections/Gaming';
import { InitialFadeIn } from '@/utils/Animations';

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-4 pt-24 sm:pt-28 pb-28 sm:pb-16 space-y-5">
      <Hero />

      <InitialFadeIn delay={140}>
        <section aria-label="Live activity" className="space-y-3">
          <NowPlaying />
          <Gaming />
        </section>
      </InitialFadeIn>
    </main>
  );
}
