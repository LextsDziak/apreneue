import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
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
  { type: 'image', src: '/images/sunglasses-001-photo-2.jpg', alt: 'APRENEUE Sunglasses 001, photo 2' },
  { type: 'video', src: '/videos/sunglasses-001-360.mp4', alt: 'Sunglasses 001, 360 view' },
  { type: 'image', src: '/images/sunglasses-001-hero.jpg', alt: 'APRENEUE Sunglasses 001, placeholder' },
];


type MediaItem = { type: 'image' | 'video'; src: string; alt: string };
type Fx = 'enter' | 'focus' | 'none';

// Scroll effects for the media column (preview with ?fx=enter | focus | none).
// enter: each piece starts blurred and sharpens once as it scrolls into view.
// focus: blur and slight parallax follow scroll position, crisp at screen center.
const ScrollMedia: React.FC<{ item: MediaItem; fx: Fx }> = ({ item, fx }) => {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || fx !== 'enter') return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [fx]);

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner || fx !== 'focus') return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const off = (r.top + r.height / 2 - vh / 2) / vh;
      const d = Math.abs(off);
      const blur = Math.min(10, Math.max(0, (d - 0.2) * 18));
      inner.style.filter = `blur(${blur.toFixed(2)}px)`;
      inner.style.opacity = String(1 - Math.min(0.45, Math.max(0, d - 0.35)));
      inner.style.transform = `scale(1.08) translateY(${(off * -4).toFixed(2)}%)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [fx]);

  const enterStyle: React.CSSProperties =
    fx === 'enter'
      ? {
          filter: seen ? 'blur(0px)' : 'blur(16px)',
          transform: seen ? 'scale(1)' : 'scale(1.04)',
          opacity: seen ? 1 : 0.55,
          transition: 'filter 1.1s ease-out, transform 1.1s ease-out, opacity 1.1s ease-out',
        }
      : {};

  const media =
    item.type === 'video' ? (
      <video src={item.src} className="w-full h-auto block bg-[#0A0A0A]" autoPlay muted loop playsInline aria-label={item.alt} />
    ) : (
      <img src={item.src} alt={item.alt} className="w-full h-auto block" />
    );

  return (
    <div ref={ref} className="overflow-hidden bg-[#0A0A0A]">
      <div ref={innerRef} style={{ ...enterStyle, willChange: fx === 'none' ? undefined : 'filter, transform' }}>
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
  const { query } = useRouter();
  const fx: Fx = query.fx === 'focus' || query.fx === 'none' ? query.fx : 'enter';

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
          {/* Media column: scrolls */}
          <div className="min-w-0 flex flex-col gap-[1px] bg-[#1A1A1A]">
            {media.map((m) => (
              <ScrollMedia key={m.src + m.alt} item={m} fx={fx} />
            ))}
          </div>

          {/* Product panel */}
          <div className="min-w-0 p-6 md:p-8 md:border-l md:border-[#1A1A1A] flex flex-col gap-10 md:sticky md:top-12 md:self-start md:max-h-[calc(100vh-3rem)] md:overflow-y-auto">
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
