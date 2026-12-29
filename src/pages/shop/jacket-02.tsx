import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const description = 'A waterproof jacket built for the city and ready to explore beyond it.';

type Colorway = {
  id: string;
  name: string;
  hex: string;
  front: string;
  frontAlt: string;
  back: string;
  backAlt: string;
  firstTint: string;
  secondLeft: string;
  secondLeftAlt: string;
  secondTint: string;
};

// Slate is the default. Off-white uses the studio front and back, and the earlier try-on in the second row.
const colorways: Colorway[] = [
  {
    id: 'slate',
    name: 'Slate gray',
    hex: '#595E67',
    front: '/images/jacket02-05-try-on-3.jpg',
    frontAlt: 'Jacket 02 in slate gray',
    back: '/images/jacket02-06-jacket-back-full-body.jpg',
    backAlt: 'Jacket 02, back',
    firstTint: '112, 116, 122',
    secondLeft: '/images/jacket02-01-jacket-02-main.jpg',
    secondLeftAlt: 'Jacket 02',
    secondTint: '140, 142, 140',
  },
  {
    id: 'off-white',
    name: 'Off-white',
    hex: '#C5C1BC',
    front: '/images/jacket02-09-front-view-white.jpg',
    frontAlt: 'Jacket 02 in off-white',
    back: '/images/jacket02-10-back-view-white.jpg',
    backAlt: 'Jacket 02 in off-white, back',
    firstTint: '178, 172, 166',
    secondLeft: '/images/jacket02-02-try-on-2.jpg',
    secondLeftAlt: 'Jacket 02 in off-white, try-on',
    secondTint: '124, 112, 102',
  },
];

const preloadSrcs = colorways.flatMap((way) => [way.front, way.back, way.secondLeft]);

const zoomSrcs: Record<string, string> = {
  '/images/jacket02-01-jacket-02-main.jpg': '/images/jacket02-01-jacket-02-main-zoom.jpg',
  '/images/jacket02-02-try-on-2.jpg': '/images/jacket02-02-try-on-2-zoom.jpg',
  '/images/jacket02-03-embossed-logo-on-zipper-2.jpg': '/images/jacket02-03-embossed-logo-on-zipper-2-zoom.jpg',
  '/images/jacket02-04-macro-pleat-seam-stitching.jpg': '/images/jacket02-04-macro-pleat-seam-stitching-zoom.jpg',
  '/images/jacket02-05-try-on-3.jpg': '/images/jacket02-05-try-on-3-zoom.jpg',
};

const viewerSrc = (src: string) => zoomSrcs[src] ?? src;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type MediaItem = { id: string; src: string; alt: string };

type GalleryRow = {
  id: string;
  tint: string;
  still: string;
  items: [MediaItem, MediaItem];
};

const detailRow: GalleryRow = {
  id: 'details',
  tint: '110, 116, 122',
  still: '/images/jacket02-03-embossed-logo-on-zipper-2.jpg',
  items: [
    { id: 'zipper', src: '/images/jacket02-03-embossed-logo-on-zipper-2.jpg', alt: 'Jacket 02, zipper' },
    { id: 'seam', src: '/images/jacket02-04-macro-pleat-seam-stitching.jpg', alt: 'Jacket 02, seam' },
  ],
};

// Both photos in the row with the most area in view stay sharp. Other rows get a light blur.
const ScrollMedia: React.FC<{
  item: MediaItem;
  focused: boolean;
  onVisible?: (area: number) => void;
  frameRef?: React.Ref<HTMLDivElement>;
  onOpen: (item: MediaItem, trigger: HTMLButtonElement) => void;
}> = ({ item, focused, onVisible, frameRef, onOpen }) => {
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
    <div ref={setRefs} className="min-w-0 bg-[#0A0A0A]">
      <button
        type="button"
        className="block w-full cursor-zoom-in"
        aria-label={`Enlarge ${item.alt}`}
        onClick={(event) => onOpen(item, event.currentTarget)}
      >
        <img
          src={item.src}
          alt={item.alt}
          className="block aspect-[4/5] h-auto w-full object-cover"
          style={{
            filter: focused ? 'none' : 'blur(1.5px)',
            opacity: focused ? 1 : 0.94,
          }}
        />
      </button>
    </div>
  );
};

const ImageViewer: React.FC<{
  item: MediaItem;
  tint: string;
  onClose: () => void;
}> = ({ item, tint, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scaleRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const pinchRef = useRef<{ distance: number; scale: number } | null>(null);
  const gestureScale = useRef(1);
  const closeHandler = useRef(onClose);
  closeHandler.current = onClose;
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const src = viewerSrc(item.src);

  const applyView = (nextScale: number, nextPan: { x: number; y: number }) => {
    const frame = frameRef.current;
    const limited = clamp(nextScale, 1, 4);
    let x = nextPan.x;
    let y = nextPan.y;
    if (frame && limited > 1) {
      const maxX = (frame.clientWidth * (limited - 1)) / 2;
      const maxY = (frame.clientHeight * (limited - 1)) / 2;
      x = clamp(x, -maxX, maxX);
      y = clamp(y, -maxY, maxY);
    } else {
      x = 0;
      y = 0;
    }
    scaleRef.current = limited;
    panRef.current = { x, y };
    setScale(limited);
    setPan({ x, y });
  };

  const zoomAt = (nextScale: number, clientX: number, clientY: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const cx = clientX - rect.left - rect.width / 2;
    const cy = clientY - rect.top - rect.height / 2;
    const current = scaleRef.current;
    const limited = clamp(nextScale, 1, 4);
    const ratio = limited / current;
    applyView(limited, {
      x: cx - (cx - panRef.current.x) * ratio,
      y: cy - (cy - panRef.current.y) * ratio,
    });
  };

  useEffect(() => {
    const scrollY = window.scrollY;
    const { overflow, position, top, width } = document.body.style;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeHandler.current();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const frame = frameRef.current;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const direction = event.deltaY > 0 ? -1 : 1;
      const step = event.ctrlKey ? 0.08 : 0.18;
      zoomAt(scaleRef.current + direction * step * Math.min(3, Math.abs(event.deltaY) / 40 + 0.6), event.clientX, event.clientY);
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length === 2) {
        event.preventDefault();
        const [a, b] = [event.touches[0], event.touches[1]];
        const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        const midX = (a.clientX + b.clientX) / 2;
        const midY = (a.clientY + b.clientY) / 2;
        if (!pinchRef.current) {
          pinchRef.current = { distance, scale: scaleRef.current };
          return;
        }
        zoomAt(pinchRef.current.scale * (distance / pinchRef.current.distance), midX, midY);
      } else if (event.touches.length === 1 && scaleRef.current > 1 && dragRef.current) {
        event.preventDefault();
        const touch = event.touches[0];
        applyView(scaleRef.current, {
          x: dragRef.current.panX + (touch.clientX - dragRef.current.x),
          y: dragRef.current.panY + (touch.clientY - dragRef.current.y),
        });
      } else {
        event.preventDefault();
      }
    };
    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 2) {
        const [a, b] = [event.touches[0], event.touches[1]];
        pinchRef.current = {
          distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
          scale: scaleRef.current,
        };
        dragRef.current = null;
      } else if (event.touches.length === 1 && scaleRef.current > 1) {
        const touch = event.touches[0];
        dragRef.current = { x: touch.clientX, y: touch.clientY, panX: panRef.current.x, panY: panRef.current.y };
      }
    };
    const onTouchEnd = () => {
      pinchRef.current = null;
      dragRef.current = null;
    };
    const onGestureStart = (event: Event) => {
      event.preventDefault();
      gestureScale.current = scaleRef.current;
    };
    const onGesture = (event: Event) => {
      event.preventDefault();
      const gesture = event as Event & { scale?: number; clientX?: number; clientY?: number };
      if (!gesture.scale) return;
      const rect = frame?.getBoundingClientRect();
      zoomAt(
        gestureScale.current * gesture.scale,
        gesture.clientX ?? (rect ? rect.left + rect.width / 2 : 0),
        gesture.clientY ?? (rect ? rect.top + rect.height / 2 : 0)
      );
    };

    window.addEventListener('keydown', onKey);
    frame?.addEventListener('wheel', onWheel, { passive: false });
    frame?.addEventListener('touchstart', onTouchStart, { passive: false });
    frame?.addEventListener('touchmove', onTouchMove, { passive: false });
    frame?.addEventListener('touchend', onTouchEnd);
    frame?.addEventListener('gesturestart', onGestureStart);
    frame?.addEventListener('gesturechange', onGesture as EventListener);
    return () => {
      window.removeEventListener('keydown', onKey);
      frame?.removeEventListener('wheel', onWheel);
      frame?.removeEventListener('touchstart', onTouchStart);
      frame?.removeEventListener('touchmove', onTouchMove);
      frame?.removeEventListener('touchend', onTouchEnd);
      frame?.removeEventListener('gesturestart', onGestureStart);
      frame?.removeEventListener('gesturechange', onGesture as EventListener);
      document.body.style.overflow = overflow;
      document.body.style.position = position;
      document.body.style.top = top;
      document.body.style.width = width;
      window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' });
    };
  }, []);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[70] flex items-center justify-center"
      onClick={onClose}
    >
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <img src={item.src} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-[48px] opacity-55" />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 backdrop-blur-2xl"
        style={{
          WebkitBackdropFilter: 'blur(40px)',
          backdropFilter: 'blur(40px)',
          background: `linear-gradient(160deg, rgba(${tint}, 0.28) 0%, rgba(20, 20, 22, 0.62) 55%, rgba(10, 10, 10, 0.78) 100%)`,
        }}
      />
      <div
        ref={frameRef}
        className="relative z-10 overflow-hidden"
        style={{
          width: 'min(92vw, calc((100vh - 4rem) * 4 / 5))',
          aspectRatio: '4 / 5',
          borderRadius: 8,
          touchAction: 'none',
          cursor: scale > 1 ? 'grab' : 'zoom-in',
        }}
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => {
          if (scaleRef.current <= 1 || event.pointerType === 'touch') return;
          event.currentTarget.setPointerCapture(event.pointerId);
          dragRef.current = { x: event.clientX, y: event.clientY, panX: panRef.current.x, panY: panRef.current.y };
        }}
        onPointerMove={(event) => {
          if (!dragRef.current || event.pointerType === 'touch') return;
          applyView(scaleRef.current, {
            x: dragRef.current.panX + (event.clientX - dragRef.current.x),
            y: dragRef.current.panY + (event.clientY - dragRef.current.y),
          });
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
      >
        <img
          src={src}
          alt={item.alt}
          draggable={false}
          className="h-full w-full object-cover"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            transformOrigin: 'center center',
          }}
        />
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center text-[22px] leading-none text-[#8A8A8A] hover:text-[#C8C8C8]"
          onClick={onClose}
        >
          ×
        </button>
      </div>
    </div>
  );
};

const Jacket02: React.FC = () => {
  const [activeRow, setActiveRow] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [previewColor, setPreviewColor] = useState<number | null>(null);
  const [viewer, setViewer] = useState<MediaItem | null>(null);
  const viewerTrigger = useRef<HTMLButtonElement | null>(null);
  const shownColor = previewColor ?? selectedColor;
  const color = colorways[shownColor];
  const rows: GalleryRow[] = [
    {
      id: 'try-on',
      tint: color.firstTint,
      still: color.front,
      items: [
        { id: 'try-on', src: color.front, alt: color.frontAlt },
        { id: 'back', src: color.back, alt: color.backAlt },
      ],
    },
    {
      id: 'front-back',
      tint: color.secondTint,
      still: color.secondLeft,
      items: [
        { id: 'main', src: color.secondLeft, alt: color.secondLeftAlt },
        { id: 'mountain-back', src: '/images/jacket02-08-mountain-model-back-view-2.jpg', alt: 'Jacket 02, mountain back view' },
      ],
    },
    detailRow,
  ];
  const visible = useRef<number[]>([0, 0, 0, 0, 0, 0]);
  const firstPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    preloadSrcs.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const report = (i: number) => (area: number) => {
    visible.current[i] = area;
    const rowAreas = [0, 1, 2].map((row) => visible.current[row * 2] + visible.current[row * 2 + 1]);
    let best = 0;
    rowAreas.forEach((areaForRow, row) => {
      if (areaForRow > rowAreas[best]) best = row;
    });
    setActiveRow((current) => (current === best ? current : best));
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

  const tint = rows[activeRow].tint;
  const media = rows.flatMap((row) => row.items);

  return (
    <Layout>
      <Head>
        <title>Jacket 02 — APRENEUE</title>
        <meta name="description" content={description} />
        {preloadSrcs.map((src) => (
          <link key={src} rel="preload" as="image" href={src} />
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
          <div className="min-w-0 grid grid-cols-1 gap-[1px] bg-[#1A1A1A] md:grid-cols-2">
            {media.map((m, i) => (
              <ScrollMedia
                key={m.id}
                item={m}
                focused={Math.floor(i / 2) === activeRow}
                onVisible={report(i)}
                frameRef={i === 0 ? firstPhotoRef : undefined}
                onOpen={(item, trigger) => {
                  viewerTrigger.current = trigger;
                  setViewer(item);
                }}
              />
            ))}
          </div>

          <div className="min-w-0 md:sticky md:top-12 md:self-start">
            <div className="relative overflow-hidden md:min-h-[calc(100vh-3rem)]">
              <div aria-hidden className="absolute inset-0">
                {rows.map((row, i) => (
                  <img
                    key={row.id}
                    src={row.still}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover scale-125 blur-[48px] transition-opacity duration-1000 ease-out"
                    style={{ opacity: i === activeRow ? 0.55 : 0 }}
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
      {viewer && (
        <ImageViewer
          item={viewer}
          tint={tint}
          onClose={() => {
            setViewer(null);
            viewerTrigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </Layout>
  );
};

export default Jacket02;
