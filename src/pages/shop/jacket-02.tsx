import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const description = 'A waterproof jacket built for the city and ready to explore beyond it.';

type Colorway = {
  id: string;
  name: string;
  hex: string;
  src: string;
  alt: string;
  tint: string;
};

// Slate is the default. Off-white keeps the earlier try-on photo.
const colorways: Colorway[] = [
  {
    id: 'slate',
    name: 'Slate gray',
    hex: '#595E67',
    src: '/images/jacket02-05-try-on-3.jpg',
    alt: 'Jacket 02 in slate gray',
    tint: '112, 116, 122',
  },
  {
    id: 'off-white',
    name: 'Off-white',
    hex: '#C5C1BC',
    src: '/images/jacket02-02-try-on-2.jpg',
    alt: 'Jacket 02 in off-white',
    tint: '120, 96, 78',
  },
];

type MediaItem = { id: string; src: string; alt: string; tint: string; still: string };

const restMedia: MediaItem[] = [
  {
    id: 'main',
    src: '/images/jacket02-01-jacket-02-main.jpg',
    alt: 'Jacket 02',
    tint: '150, 156, 162',
    still: '/images/jacket02-01-jacket-02-main.jpg',
  },
  {
    id: 'zipper',
    src: '/images/jacket02-03-embossed-logo-on-zipper-2.jpg',
    alt: 'Jacket 02, zipper',
    tint: '92, 98, 104',
    still: '/images/jacket02-03-embossed-logo-on-zipper-2.jpg',
  },
  {
    id: 'seam',
    src: '/images/jacket02-04-macro-pleat-seam-stitching.jpg',
    alt: 'Jacket 02, seam',
    tint: '128, 134, 140',
    still: '/images/jacket02-04-macro-pleat-seam-stitching.jpg',
  },
];

// The photo with the most area in view stays sharp. Neighbors get only a light blur.
const ScrollMedia: React.FC<{
  item: MediaItem;
  focused: boolean;
  onVisible?: (area: number) => void;
  frameRef?: React.Ref<HTMLDivElement>;
}> = ({ item, focused, onVisible, frameRef }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const visible = Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0));
      onVisible?.(visible);
    };
    update();
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      ro.disconnect();
    };
  }, [onVisible]);

  const setRefs = (node: HTMLDivElement | null) => {
    (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    if (typeof frameRef === 'function') frameRef(node);
    else if (frameRef) (frameRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
  };

  return (
    <div ref={setRefs} className="flex justify-center bg-[#0A0A0A]">
      <img
        src={item.src}
        alt={item.alt}
        className="block h-auto w-full object-contain md:aspect-[4/5] md:h-auto md:w-[min(100%,calc((100vh-7.5rem)*4/5))]"
        style={{
          filter: focused ? 'none' : 'blur(1.5px)',
          opacity: focused ? 1 : 0.94,
        }}
      />
    </div>
  );
};

const Jacket02: React.FC = () => {
  const [active, setActive] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [previewColor, setPreviewColor] = useState<number | null>(null);
  const shownColor = previewColor ?? selectedColor;
  const color = colorways[shownColor];
  const media: MediaItem[] = [
    { id: 'try-on', src: color.src, alt: color.alt, tint: color.tint, still: color.src },
    ...restMedia,
  ];
  const visible = useRef<number[]>([0, 0, 0, 0]);
  const firstPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    colorways.forEach((way) => {
      const img = new Image();
      img.src = way.src;
    });
  }, []);

  const report = (i: number) => (area: number) => {
    visible.current[i] = area;
    let best = 0;
    visible.current.forEach((v, j) => {
      if (v > visible.current[best]) best = j;
    });
    setActive((a) => (a === best ? a : best));
  };

  const revealFirstPhoto = () => {
    const el = firstPhotoRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const header = 48;
    const stickyBar = window.innerWidth < 768 ? 72 : 0;
    const inset = header + stickyBar;
    const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, inset));
    const mostlyInView = visibleHeight >= rect.height * 0.45 && rect.top < window.innerHeight * 0.55;
    if (mostlyInView) return;
    const top = window.scrollY + rect.top - inset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const tint = media[active].tint;

  return (
    <Layout>
      <Head>
        <title>Jacket 02 — APRENEUE</title>
        <meta name="description" content={description} />
        {colorways.map((way) => (
          <link key={way.src} rel="preload" as="image" href={way.src} />
        ))}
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
              <ScrollMedia
                key={m.id}
                item={m}
                focused={i === active}
                onVisible={report(i)}
                frameRef={i === 0 ? firstPhotoRef : undefined}
              />
            ))}
          </div>

          <div className="min-w-0 md:sticky md:top-12 md:self-start">
            <div className="relative overflow-hidden md:min-h-[calc(100vh-3rem)]">
              <div aria-hidden className="absolute inset-0">
                {media.map((m, i) => (
                  <img
                    key={m.id}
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

                <div
                  role="radiogroup"
                  aria-label="Jacket color"
                  className="flex items-center gap-3"
                  onMouseLeave={() => setPreviewColor(null)}
                >
                  {colorways.map((way, i) => {
                    const selected = i === selectedColor;
                    return (
                      <button
                        key={way.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={way.name}
                        className={`h-7 w-7 rounded-full border transition-[box-shadow,border-color] ${
                          selected
                            ? 'border-white shadow-[0_0_0_1px_#0A0A0A,0_0_0_2px_#E5E5E5]'
                            : 'border-white/25 hover:border-white/70'
                        }`}
                        style={{ backgroundColor: way.hex }}
                        onMouseEnter={() => {
                          setPreviewColor(i);
                          revealFirstPhoto();
                        }}
                        onFocus={() => {
                          setPreviewColor(i);
                          revealFirstPhoto();
                        }}
                        onBlur={() => setPreviewColor(null)}
                        onClick={() => {
                          setSelectedColor(i);
                          setPreviewColor(null);
                          revealFirstPhoto();
                        }}
                      />
                    );
                  })}
                  <span className="text-muted-xs uppercase tracking-[0.15em] text-white/55">
                    {colorways[selectedColor].name}
                  </span>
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

export default Jacket02;
