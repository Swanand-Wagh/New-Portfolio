import { NextSeo } from 'next-seo';

const configuredSite = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.swanandwagh.me',
);
// The apex redirects to www. Give crawlers the final URL for both pages and images.
if (configuredSite.hostname === 'swanandwagh.me') {
  configuredSite.hostname = 'www.swanandwagh.me';
}

interface PageSeoProps {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  published?: string;
}

export default function PageSeo({
  path,
  title,
  description,
  image = '/images/share/swanand-portfolio.jpg',
  imageAlt = 'Swanand Wagh, software engineer and founder',
  published,
}: PageSeoProps) {
  const pageUrl = new URL(path, configuredSite).href;
  const imageUrl = new URL(image, configuredSite).href;
  const pageTitle = path === '/' ? title : `${title} | Swanand Wagh`;

  return (
    <NextSeo
      title={pageTitle}
      description={description}
      canonical={pageUrl}
      openGraph={{
        type: published ? 'article' : 'website',
        ...(published && { article: { publishedTime: published } }),
        url: pageUrl,
        title: pageTitle,
        description,
        siteName: 'Swanand Wagh',
        locale: 'en_US',
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            type: 'image/jpeg',
            alt: imageAlt,
          },
        ],
      }}
      twitter={{ handle: '@swanandwagh1208', cardType: 'summary_large_image' }}
      additionalMetaTags={[
        { name: 'author', content: 'Swanand Wagh' },
        { name: 'twitter:title', content: pageTitle },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: imageUrl },
        { name: 'twitter:image:alt', content: imageAlt },
      ]}
    />
  );
}
