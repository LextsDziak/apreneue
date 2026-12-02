import React from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';

// Single row on desktop: Jacket 001, Sunglasses 01 edit, Pants 001.
// Each keeps its native aspect ratio; heights match so the row fits one screen.
const shopVideos = [
  {
    id: 'jacket-001',
    src: '/videos/shop-vertical-1.mp4',
    aspectRatio: '9 / 16',
  },
  {
    id: 'sunglasses-01',
    src: '/videos/shop-hero-horizontal.mp4',
    aspectRatio: '16 / 9',
  },
  {
    id: 'pants-001',
    src: '/videos/shop-vertical-2.mp4',
    aspectRatio: '9 / 16',
  },
];

// Sum of width/height ratios in the row: 9/16 + 16/9 + 9/16.
const ROW_RATIO = 2.9028;

const ShopVideo: React.FC<(typeof shopVideos)[number]> = ({ src, aspectRatio }) => (
  <div
    className="w-full shrink-0 overflow-hidden bg-[#1A1A1A] md:h-[var(--shop-row-h)] md:w-auto"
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
