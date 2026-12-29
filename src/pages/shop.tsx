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

      <div className="category-header flex items-center justify-between">
        <span>Products</span>
      </div>

      <section className="grid-3">
        <Link href="/shop/jacket-02" className="group cursor-pointer">
          <div className="product-tile shop-product-tile">
            <img
              src="/images/jacket02-01-jacket-02-main.jpg"
              alt="Jacket 02"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-end p-2">
              <span className="text-muted-2xs uppercase tracking-widest text-[#4A4A4A]">
                Jacket 02
              </span>
            </div>
          </div>
          <div className="product-info px-2">
            <p className="product-title">Jacket 02</p>
            <p className="product-price">Price TBA</p>
          </div>
        </Link>
      </section>
    </div>
  </Layout>
);

export default Shop;
