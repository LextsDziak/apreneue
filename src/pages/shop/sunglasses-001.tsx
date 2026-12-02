import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

// Hero still: first frame of the Sunglasses 01 edit video.
// TODO: real price and variants.
const variants = ['Variant A', 'Variant B', 'Variant C'];

const description = [
  'Each pair is unique because of its topology optimization. The wearer sets the density parameters, and that choice gives every pair its own look.',
  'Topology optimization is a design process that removes material from everywhere it is not needed. What remains is only what carries the load. The result is the organic lattice form of the frame.',
  'Take your sunglass design to the next level. This is not a frame off a shelf — it is built around your face, tuned to your parameters, and no one else will have the same design.',
];

// Left column, top to bottom.
const media: MediaItem[] = [
  { type: 'image', src: '/images/sunglasses-001-photo-2.jpg', alt: 'APRENEUE Sunglasses 001, photo 2', tint: '70, 120, 170', still: '/images/sunglasses-001-photo-2.jpg' },
  { type: 'video', src: '/videos/sunglasses-001-360.mp4', alt: 'Sunglasses 001, 360 view', tint: '190, 110, 60', still: '/images/sunglasses-001-360-still.jpg' },
  { type: 'image', src: '/images/sunglasses-001-hero.jpg', alt: 'APRENEUE Sunglasses 001, placeholder', tint: '150, 145, 135', still: '/images/sunglasses-001-hero.jpg' },
];


// tint: the panel's glass color while this piece is centered. still: image used for the panel's blurred backdrop.
type MediaItem = { type: 'image' | 'video'; src: string; alt: string; tint: string; still: string };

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
    // Re-measure once media has loaded and its real height is known.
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

  const media =
    item.type === 'video' ? (
      <video src={item.src} className="w-full h-auto block bg-[#0A0A0A]" autoPlay muted loop playsInline aria-label={item.alt} />
    ) : (
      <img src={item.src} alt={item.alt} className="w-full h-auto block" />
    );

  return (
    <div ref={ref} className="overflow-hidden bg-[#0A0A0A]">
      <div ref={innerRef} style={{ willChange: 'filter, transform' }}>
        {media}
      </div>
    </div>
  );
};

const specs = [
  ['Frame', '3D printed titanium'],
  ['Structure', 'Topology-optimized, unique per pair'],
  ['Density', 'Chosen by the wearer'],
  ['Status', 'Concept piece'],
];

const Sunglasses001: React.FC = () => {
  const [selected, setSelected] = useState<string>(variants[0]);
  // Which media piece is closest to screen center; drives the glass panel tint.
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
              <p className="text-muted-xs uppercase tracking-[0.15em] text-white/55 mb-1">Eyewear / 001</p>
              <p className="font-bold uppercase tracking-[0.15em] text-[18px] leading-none">Sunglasses 001</p>
            </div>
            <p className="product-price !text-white/75 shrink-0">Price TBA</p>
          </div>
        </div>

        <section className="grid grid-cols-[minmax(0,1fr)] gap-[1px] md:grid-cols-[minmax(0,1fr)_460px] border-t border-[#1A1A1A]">
          {/* Media column: scrolls */}
          <div className="min-w-0 flex flex-col gap-[1px] bg-[#1A1A1A]">
            {media.map((m, i) => (
              <ScrollMedia key={m.src + m.alt} item={m} onDistance={report(i)} />
            ))}
          </div>

          {/* Product panel: frosted glass, tinted by the centered media piece */}
          <div className="min-w-0 md:sticky md:top-12 md:self-start">
            <div className="relative overflow-hidden md:min-h-[calc(100vh-3rem)]">
              {/* Blurred backdrop of each piece; the centered one fades in */}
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
              {/* Glass surface */}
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
                  <p className="text-muted-xs uppercase tracking-[0.15em] text-white/50 mb-2">Eyewear / 001</p>
                  <h1 className="font-bold uppercase tracking-[0.15em] text-[20px] mb-2">Sunglasses 001</h1>
                  <p className="product-price !text-white/75">Price TBA</p>
                </div>

                <div className="space-y-3">
                  {description.map((line) => (
                    <p key={line} className="text-muted-sm leading-[1.6] text-white/75">
                      {line}
                    </p>
                  ))}
                </div>

                <dl className="border-t border-white/10">
                  {specs.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5 border-b border-white/10">
                      <dt className="text-muted-xs uppercase tracking-[0.15em] text-white/50 shrink-0">{k}</dt>
                      <dd className="text-muted-xs uppercase tracking-[0.1em] text-white/85 text-right">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <p className="text-muted-xs uppercase tracking-[0.15em] text-white/50 mb-3">Variant</p>
                  <div className="grid grid-cols-3 gap-[1px] bg-white/10 border border-white/10 overflow-hidden">
                    {variants.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setSelected(v)}
                        aria-pressed={selected === v}
                        className={`py-3 text-muted-xs uppercase tracking-[0.15em] transition-colors duration-200 ${
                          selected === v
                            ? 'bg-[rgba(255,255,255,0.88)] text-[#0A0A0A]'
                            : 'bg-black/20 text-white/60 hover:text-white'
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

export default Sunglasses001;
