import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

// Placeholder product page. Fill in price, description, and variants later.
const variants = ['Variant A', 'Variant B', 'Variant C'];

const Sunglasses001: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <Layout>
      <Head>
        <title>Sunglasses 001 — APRENEUE</title>
        <meta name="description" content="Sunglasses 001 by APRENEUE." />
      </Head>

      <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5]">
        <section className="p-4 pt-8">
          <Link href="/shop" className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] hover:text-[#E5E5E5] transition-colors">
            ← Shop
          </Link>
        </section>

        <section className="px-4">
          <div className="w-full overflow-hidden bg-[#1A1A1A] md:max-h-[calc(100vh-220px)]" style={{ aspectRatio: '16 / 9' }}>
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              src="/videos/shop-hero-horizontal.mp4"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        <section className="p-4 py-8 grid gap-8 md:grid-cols-2">
          <div>
            <h1 className="font-bold uppercase tracking-[0.15em] text-[20px] mb-2">Sunglasses 001</h1>
            {/* TODO: real price */}
            <p className="product-price">Price TBA</p>
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-2">Description</p>
              {/* TODO: real description */}
              <p className="text-muted-sm text-[#8A8A8A] max-w-md">Description coming soon.</p>
            </div>

            <div>
              <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-2">Variant</p>
              {/* TODO: real sizes or colorways */}
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelected(v)}
                    className={`px-3 py-2 text-muted-xs uppercase tracking-[0.1em] border transition-colors duration-200 ${
                      selected === v
                        ? 'border-[#E5E5E5] text-[#E5E5E5]'
                        : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#4A4A4A]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" disabled className="btn opacity-50 cursor-not-allowed">
              Coming Soon
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Sunglasses001;
