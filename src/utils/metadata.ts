import type { Metadata } from 'next';

export const SOCIAL_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'onswix — Bobur Xamidov',
};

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
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}
