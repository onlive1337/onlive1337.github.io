import { Navigation } from '@/components/layout/Navigation';
import { Hero } from '@/components/sections/Hero';
import { ClientContent } from '@/components/ClientContent';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pb-24 sm:pb-0">
        <Hero />
        <ClientContent />
      </main>
    </div>
  );
}
