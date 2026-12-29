import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';

type FeaturedVideo = {
  id: string;
  src: string;
  aspectRatio: string;
  tag?: string;
  href?: string;
};

// Same row as the former shop videos: Jacket 001, Sunglasses 001, Pants 001.
const featuredVideos: FeaturedVideo[] = [
  { id: 'jacket-001', src: '/videos/shop-vertical-1.mp4', aspectRatio: '9 / 16' },
  {
    id: 'sunglasses-01',
    src: '/videos/shop-hero-horizontal.mp4',
    aspectRatio: '16 / 9',
    tag: 'SUNGLASSES 001',
    href: '/shop/sunglasses-001',
  },
  { id: 'pants-001', src: '/videos/shop-vertical-2.mp4', aspectRatio: '9 / 16' },
];

// Sum of width/height ratios: 9/16 + 16/9 + 9/16.
const FEATURED_ROW_RATIO = 2.9028;

const FeaturedVideoTile: React.FC<FeaturedVideo> = ({ src, aspectRatio, tag, href }) => (
  <div
    className="relative w-full shrink-0 overflow-hidden bg-[#1A1A1A] md:h-[var(--featured-row-h)] md:w-auto"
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

const Home: React.FC = () => {

  return (
    <Layout showLoading={true}>
      <Head>
        <title>APRENEUE — Minimalistic Tech-Forward Fashion</title>
        <meta name="description" content="Minimalistic. Tech-forward. Premium. Industrial edge with refined execution." />
        <link rel="icon" href="/images/apreneue-favicon.png" />
      </Head>

      {/* Hero Video Section */}
      <section className="relative h-[70vh] w-full overflow-hidden -mt-20">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src="/videos/Apreneue home page landing page baclground main page.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-0 left-0 p-4 pb-8">
          <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-1">Spring 2025</p>
          <h1 className="text-sm tracking-[0.05em] uppercase">Form From Function</h1>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="p-4 py-8 border-t border-[#1A1A1A]">
        <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-2">About</p>
        <p className="text-muted-sm text-[#6A6A6A] max-w-md leading-relaxed">
          Minimalistic. Tech-forward. Premium. Where cutting-edge technology meets refined aesthetics.
          Every piece synthesizes art and engineering into wearable innovation.
        </p>
      </section>

      {/* Product Videos Grid */}
      <div className="category-header flex items-center justify-between">
        <span>Featured Collection</span>
        <Link href="/shop" className="nav-link">View All</Link>
      </div>

      <section
        className="flex flex-col gap-[1px] md:flex-row md:items-start md:justify-center md:px-4 md:pb-4"
        style={
          {
            '--featured-row-h': `min(calc(100vh - 220px), calc((100vw - 2rem - 2px) / ${FEATURED_ROW_RATIO}))`,
          } as React.CSSProperties
        }
      >
        {featuredVideos.map((video) => (
          <FeaturedVideoTile key={video.id} {...video} />
        ))}
      </section>

      {/* Newsletter */}
      <section className="newsletter p-4 py-8 border-t border-[#1A1A1A]">
        <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-2">Newsletter</p>
        <p className="text-muted-sm text-[#6A6A6A] mb-3">
          Subscribe for updates.
        </p>
        <div className="flex gap-2 max-w-xs">
          <input
            type="email"
            placeholder="Email"
            className="flex-1 px-3 py-2 text-[9px] border border-[#2A2A2A] bg-transparent text-[#E5E5E5] focus:outline-none focus:border-[#4A4A4A]"
          />
          <button className="btn">Subscribe</button>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
