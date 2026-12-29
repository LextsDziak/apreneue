import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const description = 'A waterproof jacket built for the city and ready to explore beyond it.';

// Left column, top to bottom. still: image used for the panel's blurred backdrop.
// tint: the panel's glass color while this piece is centered.
const media: MediaItem[] = [
  { src: '/images/jacket02-01-jacket-02-main.jpg', alt: 'Jacket 02', tint: '150, 156, 162', still: '/images/jacket02-01-jacket-02-main.jpg' },
  { src: '/images/jacket02-02-try-on-2.jpg', alt: 'Jacket 02, try-on', tint: '120, 96, 78', still: '/images/jacket02-02-try-on-2.jpg' },
  { src: '/images/jacket02-03-embossed-logo-on-zipper-2.jpg', alt: 'Jacket 02, zipper', tint: '92, 98, 104', still: '/images/jacket02-03-embossed-logo-on-zipper-2.jpg' },
  { src: '/images/jacket02-04-macro-pleat-seam-stitching.jpg', alt: 'Jacket 02, seam', tint: '128, 134, 140', still: '/images/jacket02-04-macro-pleat-seam-stitching.jpg' },
];

type MediaItem = { src: string; alt: string; tint: string; still: string };

// Scroll focus: the piece at screen center stays sharp; pieces above and below blur,
// dim slightly, and drift with a light parallax.
const ScrollMedia: React.FC<{ item: MediaItem; onDistance?: (d: number) => void }> = ({ item, onDistance }) => {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const off = (r.top + r.height / 2 - vh / 2) / vh;
      const d = Math.abs(off);
      onDistance?.(d);
      const blur = Math.min(10, Math.max(0, (d - 0.2) * 18));
      inner.style.filter = `blur(${blur.toFixed(2)}px)`;
      inner.style.opacity = String(1 - Math.min(0.45, Math.max(0, d - 0.35)));
      inner.style.transform = `scale(1.08) translateY(${(off * -4).toFixed(2)}%)`;
    };
    const onScroll = () => update();
    update();
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="overflow-hidden bg-[#0A0A0A]">
      <div ref={innerRef} style={{ willChange: 'filter, transform' }}>
        <img src={item.src} alt={item.alt} className="w-full h-auto block" />
      </div>
    </div>
  );
};

const Jacket02: React.FC = () => {
  const [active, setActive] = useState(0);
  const dists = useRef<number[]>(media.map(() => Infinity));
  const report = (i: number) => (d: number) => {
    dists.current[i] = d;
    let best = 0;
    dists.current.forEach((v, j) => {
      if (v < dists.current[best]) best = j;
    });
    setActive((a) => (a === best ? a : best));
  };
  const tint = media[active].tint;

  return (
    <Layout>
      <Head>
        <title>Jacket 02 — APRENEUE</title>
        <meta name="description" content={description} />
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

        {/* Mobile only: frosted glass title bar, pinned above the scrolling images */}
        <div className="md:hidden sticky top-12 z-20 overflow-hidden border-y border-white/10">
          <div
            aria-hidden
            className="absolute inset-0 backdrop-blur-2xl transition-[background] duration-1000 ease-out"
            style={{
              background: `linear-gradient(160deg, rgba(${tint}, 0.35) 0%, rgba(20, 20, 22, 0.6) 60%, rgba(10, 10, 10, 0.72) 100%)`,
            }}
          />
          <div className="relative px-5 py-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-muted-xs uppercase tracking-[0.15em] text-white/55 mb-1">Jacket / 02</p>
              <p className="font-bold uppercase tracking-[0.15em] text-[18px] leading-none">Jacket 02</p>
            </div>
            <p className="product-price !text-white/75 shrink-0">Price TBA</p>
          </div>
        </div>

        <section className="grid grid-cols-[minmax(0,1fr)] gap-[1px] md:grid-cols-[minmax(0,1fr)_460px] border-t border-[#1A1A1A]">
          <div className="min-w-0 flex flex-col gap-[1px] bg-[#1A1A1A]">
            {media.map((m, i) => (
              <ScrollMedia key={m.src} item={m} onDistance={report(i)} />
            ))}
          </div>

          <div className="min-w-0 md:sticky md:top-12 md:self-start">
            <div className="relative overflow-hidden md:min-h-[calc(100vh-3rem)]">
              <div aria-hidden className="absolute inset-0">
                {media.map((m, i) => (
                  <img
                    key={m.still + i}
                    src={m.still}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover scale-125 blur-[48px] transition-opacity duration-1000 ease-out"
                    style={{ opacity: i === active ? 0.55 : 0 }}
                  />
                ))}
              </div>
              <div
                aria-hidden
                className="absolute inset-0 backdrop-blur-2xl transition-[background] duration-1000 ease-out"
                style={{
                  background: `linear-gradient(160deg, rgba(${tint}, 0.28) 0%, rgba(20, 20, 22, 0.62) 55%, rgba(10, 10, 10, 0.78) 100%)`,
                }}
              />
              <div aria-hidden className="absolute inset-0 ring-1 ring-inset ring-white/10" />

              <div className="relative p-6 md:p-7 flex flex-col gap-4 md:max-h-[calc(100vh-3rem)] md:overflow-y-auto">
                <div className="sr-only md:not-sr-only">
                  <p className="text-muted-xs uppercase tracking-[0.15em] text-white/50 mb-2">Jacket / 02</p>
                  <h1 className="font-bold uppercase tracking-[0.15em] text-[20px] mb-2">Jacket 02</h1>
                  <p className="product-price !text-white/75">Price TBA</p>
                </div>

                <p className="text-muted-sm leading-[1.6] text-white/75">{description}</p>

                <button
                  type="button"
                  disabled
                  className="w-full py-3 border border-white/15 bg-white/[0.03] text-muted-xs uppercase tracking-[0.2em] text-white/50 cursor-not-allowed"
                >
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Jacket02;
