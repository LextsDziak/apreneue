import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

// Hero still: first frame of the Sunglasses 01 edit video.
// TODO: real price and variants.
const variants = ['Variant A', 'Variant B', 'Variant C'];

const description = [
  'SUNGLASSES 001 is a concept piece. Fully custom, where art and engineering meet.',
  'Each frame is 3D printed in titanium and topology-optimized, so the structure keeps only the material it needs and takes the organic form of the forces moving through it.',
  'You set the density. Choose how dense or how thin the topology optimization runs, from a heavy, solid lattice to a frame pared back to its lightest possible form.',
  'No two pairs are the same. Every frame is unique to its own optimization, generated for one wearer.',
];

const specs = [
  ['Frame', '3D printed titanium'],
  ['Structure', 'Topology-optimized, unique per pair'],
  ['Density', 'Chosen by the wearer'],
  ['Status', 'Concept piece'],
];

const Sunglasses001: React.FC = () => {
  const [selected, setSelected] = useState<string>(variants[0]);

  return (
    <Layout>
      <Head>
        <title>Sunglasses 001 — APRENEUE</title>
        <meta
          name="description"
          content="SUNGLASSES 001. A fully custom concept piece, 3D printed in titanium and topology-optimized for each wearer."
        />
      </Head>

      <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5]">
        <section className="p-4 pt-8">
          <Link
            href="/shop"
            className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] hover:text-[#E5E5E5] transition-colors"
          >
            ← Shop
          </Link>
        </section>

        <section className="grid grid-cols-[minmax(0,1fr)] gap-[1px] md:grid-cols-[minmax(0,1fr)_420px] border-t border-[#1A1A1A]">
          {/* Product image */}
          <div className="min-w-0">
            <img
              src="/images/sunglasses-001-hero.jpg"
              alt="APRENEUE Sunglasses 001"
              className="w-full h-auto object-cover md:sticky md:top-0"
            />
          </div>

          {/* Product panel */}
          <div className="min-w-0 p-6 md:p-8 md:border-l md:border-[#1A1A1A] flex flex-col gap-10">
            <div>
              <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-3">Eyewear / 001</p>
              <h1 className="font-bold uppercase tracking-[0.15em] text-[20px] mb-3">Sunglasses 001</h1>
              <p className="product-price">Price TBA</p>
            </div>

            <div className="space-y-4">
              {description.map((line) => (
                <p key={line} className="text-muted-sm leading-relaxed text-[#8A8A8A]">
                  {line}
                </p>
              ))}
            </div>

            <dl className="border-t border-[#1A1A1A]">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3 border-b border-[#1A1A1A]">
                  <dt className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A]">{k}</dt>
                  <dd className="text-muted-xs uppercase tracking-[0.1em] text-[#C0C0C0] text-right">{v}</dd>
                </div>
              ))}
            </dl>

            <div>
              <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-3">Variant</p>
              <div className="grid grid-cols-3 gap-[1px] bg-[#1A1A1A] border border-[#1A1A1A]">
                {variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelected(v)}
                    aria-pressed={selected === v}
                    className={`py-4 text-muted-xs uppercase tracking-[0.15em] transition-colors duration-200 ${
                      selected === v
                        ? 'bg-[#E5E5E5] text-[#0A0A0A]'
                        : 'bg-[#0A0A0A] text-[#8A8A8A] hover:text-[#E5E5E5]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled
              className="w-full py-4 border border-[#2A2A2A] text-muted-xs uppercase tracking-[0.2em] text-[#6A6A6A] cursor-not-allowed"
            >
              Coming Soon
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Sunglasses001;
