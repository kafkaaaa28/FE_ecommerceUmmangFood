import type { Metadata } from 'next';

import { CategoriesSection } from '@/components/section/categories/CategoriesSection';
import { Footer } from '@/components/section/Footer/FooterSection';
import HeroSection from '@/components/section/hero/HeroSection';
import { NewsletterSection } from '@/components/section/NewsLetters/NewsLetterSection';
import ProductsSection from '@/components/section/products/ProductsSection';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Ummang Food | Produk sambal terbaik',
  description: 'Temukan produk pilihan dengan harga terbaik dan kualitas terpercaya.',
  alternates: {
    canonical: 'https://domainkamu.com',
  },
  openGraph: {
    title: 'Ummang Food | Produk sambal terbaik',
    description: 'Temukan produk pilihan dengan harga terbaik dan kualitas terpercaya.',
    url: 'https://domainkamu.com',
    siteName: 'Ummang Food',
    images: [
      {
        url: 'https://domainkamu.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ummang Food - Produk sambal terbaik',
      },
    ],
    type: 'website',
  },
};

export default async function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Ummang Food',
    url: 'https://domainkamu.com',
  };

  return (
    <div className="min-h-screen w-full bg-zinc-50 font-sans px-4 md:px-9 py-2 dark:bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <HeroSection />
      <CategoriesSection />
      <ProductsSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
