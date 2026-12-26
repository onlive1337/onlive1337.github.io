import { Experience } from '@/components/sections/Experience';
import { Technologies } from '@/components/sections/Technologies';
import { InitialFadeIn } from '@/utils/Animations';
import { pageMetadata } from '@/utils/metadata';

export const metadata = pageMetadata({
  title: 'Experience',
  description: 'Work experience, education, and tech stack of Bobur Xamidov (onswix).',
  path: '/experience',
});

export default function ExperiencePage() {
  return (
    <main className="max-w-2xl mx-auto px-4 pt-6 sm:pt-24 pb-28 sm:pb-16 space-y-4">
      <InitialFadeIn delay={40} className="space-y-4">
        <Experience />
      </InitialFadeIn>
      <InitialFadeIn delay={120}>
        <Technologies />
      </InitialFadeIn>
    </main>
  );
}
