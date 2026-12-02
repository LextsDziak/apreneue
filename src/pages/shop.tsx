import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';

// Single row on desktop: Jacket 001, Sunglasses 01 edit, Pants 001.
// Each keeps its native aspect ratio; heights match so the row fits one screen.
type ShopVideoItem = {
  id: string;
  src: string;
  aspectRatio: string;
  tag?: string;
  href?: string;
};

const shopVideos: ShopVideoItem[] = [
  {
    id: 'jacket-001',
    src: '/videos/shop-vertical-1.mp4',
    aspectRatio: '9 / 16',
    tag: 'JACKET 001',
    href: '/shop/jacket-001',
  },
  {
    id: 'sunglasses-01',
    src: '/videos/shop-hero-horizontal.mp4',
    aspectRatio: '16 / 9',
    tag: 'SUNGLASSES 001',
    href: '/shop/sunglasses-001',
  },
  {
    id: 'pants-001',
    src: '/videos/shop-vertical-2.mp4',
    aspectRatio: '9 / 16',
    tag: 'PANTS 001',
    href: '/shop/pants-001',
  },
];

// Sum of width/height ratios in the row: 9/16 + 16/9 + 9/16.
const ROW_RATIO = 2.9028;

const ShopVideo: React.FC<ShopVideoItem> = ({ src, aspectRatio, tag, href }) => (
  <div
    className="relative w-full shrink-0 overflow-hidden bg-[#1A1A1A] md:h-[var(--shop-row-h)] md:w-auto"
    style={{ aspectRatio }}
  >
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      src={src}
      className="h-full w-full object-cover"
    />
    {tag && href && (
      <Link
        href={href}
        className="absolute inset-0 z-10 flex items-center justify-center"
        aria-label={tag}
      >
        <span className="font-bold uppercase tracking-[0.15em] text-[20px] text-[#E5E5E5] [text-shadow:0_2px_6px_rgba(0,0,0,0.2)] transition-colors hover:text-white">
          {tag}
        </span>
      </Link>
    )}
  </div>
);

const Shop: React.FC = () => (
  <Layout>
    <Head>
      <title>Shop — APRENEUE</title>
      <meta name="description" content="Explore our collection of minimalistic tech-forward fashion." />
    </Head>

    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5]">
      <section className="p-4 pt-8">
        <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-1">Shop</p>
        <h1 className="text-sm tracking-[0.05em] uppercase">Collection</h1>
      </section>

      <section
        className="flex flex-col gap-[1px] md:flex-row md:items-start md:justify-center md:px-4 md:pb-4"
        style={
          {
            '--shop-row-h': `min(calc(100vh - 220px), calc((100vw - 2rem - 2px) / ${ROW_RATIO}))`,
          } as React.CSSProperties
        }
      >
        {shopVideos.map((video) => (
          <ShopVideo key={video.id} {...video} />
        ))}
      </section>
    </div>
  </Layout>
);

export default Shop;
