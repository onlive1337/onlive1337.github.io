import { Portfolio } from '@/components/sections/Portfolio';
import { InitialFadeIn } from '@/utils/Animations';
import { pageMetadata } from '@/utils/metadata';

export const metadata = pageMetadata({
  title: 'Portfolio',
  description: 'Pinned GitHub repositories and open-source work by Bobur Xamidov (onswix).',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 pt-24 sm:pt-28 pb-28 sm:pb-16">
      <InitialFadeIn delay={40}>
        <Portfolio />
      </InitialFadeIn>
    </main>
  );
}
