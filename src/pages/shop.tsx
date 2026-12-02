import React from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';

const shopVideos = [
  {
    id: 'hero',
    src: '/videos/shop-hero-horizontal.mp4',
    aspectRatio: '16 / 9',
  },
  {
    id: 'vertical-1',
    src: '/videos/shop-vertical-1.mp4',
    aspectRatio: '9 / 16',
  },
  {
    id: 'vertical-2',
    src: '/videos/shop-vertical-2.mp4',
    aspectRatio: '9 / 16',
  },
];

const ShopVideo: React.FC<(typeof shopVideos)[number]> = ({ src, aspectRatio }) => (
  <div className="w-full overflow-hidden bg-[#1A1A1A]" style={{ aspectRatio }}>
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

const Shop: React.FC = () => {
  const [hero, ...portraits] = shopVideos;

  return (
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

        <section className="flex flex-col gap-[1px]">
          <ShopVideo {...hero} />
          <div className="grid grid-cols-1 gap-[1px] md:grid-cols-2">
            {portraits.map((video) => (
              <ShopVideo key={video.id} {...video} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Shop;
