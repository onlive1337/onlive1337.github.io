import type { Metadata } from 'next';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: `/${string}`;
}

// Next.js replaces nested metadata objects instead of merging them, so each page
// has to provide its complete openGraph and twitter blocks.
export function pageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | onswix`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: 'onswix',
      title: socialTitle,
      description,
      images: [{ url: '/favicon.png', width: 512, height: 512, alt: 'onswix' }],
    },
    twitter: {
      card: 'summary',
      title: socialTitle,
      description,
      images: ['/favicon.png'],
    },
  };
}
