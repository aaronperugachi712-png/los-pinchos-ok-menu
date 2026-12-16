import { useEffect, useRef, useState } from 'react';
import { Download, Pause, Play, ShoppingBag, Smartphone, Monitor } from 'lucide-react';
import { BUSINESS_INFO, MENU_ITEMS, PROMO_REELS } from '../data/menuData';
import type { MenuItem } from '../types/menu';
import { formatPrice } from '../utils/orderUtils';

interface VideoShowcaseProps {
  onOpenDish: (dish: MenuItem) => void;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function VideoShowcase({ onOpenDish }: VideoShowcaseProps) {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [aspectMode, setAspectMode] = useState<'landscape' | 'vertical'>('landscape');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImgsRef = useRef<HTMLImageElement[]>([]);
  const progressRef = useRef(0);

  const activeReel = PROMO_REELS[activeReelIdx];
  const featuredDish = MENU_ITEMS.find((item) => item.id === activeReel.dishId) ?? MENU_ITEMS[0];

  // Preload reel images whenever active reel changes
  useEffect(() => {
    let cancelled = false;
    loadedImgsRef.current = [];
    progressRef.current = 0;

    const imgs = activeReel.images.map((src) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = src;
      return img;
    });

    loadedImgsRef.current = imgs;
    return () => {
      cancelled = true;
      void cancelled;
    };
  }, [activeReel]);

  // Animate culinary video reel on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = aspectMode === 'landscape' ? 960 : 540;
    const height = aspectMode === 'landscape' ? 540 : 860;
    canvas.width = width;
    canvas.height = height;

    const embers: EmberParticle[] = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: height * (0.4 + Math.random() * 0.6),
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.35 + Math.random() * 0.9),
      radius: 1.5 + Math.random() * 2.5,
      alpha: 0.25 + Math.random() * 0.55,
    }));

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlaying && !prefersReducedMotion) {
        progressRef.current += dt * 0.28; // ~3.5s per slide
      }

      const imgs = loadedImgsRef.current;
      const slideCount = Math.max(1, imgs.length);
      const slideFloat = progressRef.current % slideCount;
      const idxA = Math.floor(slideFloat) % slideCount;
      const idxB = (idxA + 1) % slideCount;
      const frac = slideFloat - Math.floor(slideFloat);
      const blend = frac > 0.78 ? (frac - 0.78) / 0.22 : 0;

      // Dark charcoal canvas backdrop
      ctx.fillStyle = '#141210';
      ctx.fillRect(0, 0, width, height);

      const drawZoomImage = (img: HTMLImageElement | undefined, zoomProgress: number, alpha: number) => {
        if (!img || !img.complete || img.naturalWidth === 0) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        const scale = 1.04 + zoomProgress * 0.08;
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const boxAspect = width / height;

        let drawW = width * scale;
        let drawH = height * scale;
        if (imgAspect > boxAspect) {
          drawH = height * scale;
          drawW = drawH * imgAspect;
        } else {
          drawW = width * scale;
          drawH = drawW / imgAspect;
        }

        const dx = (width - drawW) / 2;
        const dy = (height - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        ctx.restore();
      };

      drawZoomImage(imgs[idxA], frac, 1 - blend);
      if (blend > 0) {
        drawZoomImage(imgs[idxB], 0, blend);
      }

      // Contrast scrim for crisp readable text
      const scrim = ctx.createLinearGradient(0, 0, 0, height);
      scrim.addColorStop(0, 'rgba(15, 12, 10, 0.74)');
      scrim.addColorStop(0.28, 'rgba(15, 12, 10, 0.22)');
      scrim.addColorStop(0.5, 'rgba(15, 12, 10, 0.14)');
      scrim.addColorStop(1, 'rgba(15, 12, 10, 0.92)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);

      // Subtle rising warm grill embers
      for (const p of embers) {
        if (isPlaying && !prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < height * 0.18) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 120, 48, ${p.alpha})`;
        ctx.fill();
      }

      // Top brand header inside reel
      const pad = aspectMode === 'landscape' ? 40 : 32;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.font = '700 22px Outfit, sans-serif';
      ctx.fillText(BUSINESS_INFO.name.toUpperCase(), pad, pad + 20);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${BUSINESS_INFO.address} · Otavalo`, pad, pad + 44);

      // Bottom editorial headline & price badge
      const bottomBase = height - pad;
      ctx.fillStyle = '#EA4B17';
      ctx.fillRect(pad, bottomBase - 140, 152, 30);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(activeReel.kicker, pad + 12, bottomBase - 120);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = aspectMode === 'landscape' ? '700 40px Outfit, sans-serif' : '700 34px Outfit, sans-serif';
      ctx.fillText(activeReel.headline, pad, bottomBase - 72);

      ctx.fillStyle = 'rgba(245, 243, 240, 0.90)';
      ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(activeReel.subline, pad, bottomBase - 38, width - pad * 2);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillText(
        `WhatsApp: ${BUSINESS_INFO.whatsappDisplay} · ${activeReel.accentLabel}`,
        pad,
        bottomBase - 6
      );

      if (isPlaying && !prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [activeReel, isPlaying, aspectMode]);

  const handleDownloadPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `los-pinchos-ok-${activeReel.id}-${aspectMode}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <section id="videos" className="bg-[#161311] text-[#FAF6F0] py-14 lg:py-20 border-y border-[#2E2722]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#FFB020]">
              Videos Ilustrativos y Promocionales
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1.5 [text-wrap:balance]">
              En Vivo desde la Parrilla
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-stone-300 leading-relaxed">
              Reproduce los reels visuales de nuestros platos más pedidos para antojar a tus clientes,
              pedir al instante o descargar afiches listos para compartir en WhatsApp, TikTok e Instagram.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1 bg-[#241E1A] border border-[#382F29] rounded-lg self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setAspectMode('landscape')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                aspectMode === 'landscape'
                  ? 'bg-[#EA4B17] text-white'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Formato Web 16:9</span>
            </button>
            <button
              type="button"
              onClick={() => setAspectMode('vertical')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                aspectMode === 'vertical'
                  ? 'bg-[#EA4B17] text-white'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reel 9:16</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Canvas Player */}
          <div className="lg:col-span-8 flex flex-col items-center">
            <div
              className={`w-full rounded-2xl overflow-hidden border border-[#382F29] bg-black shadow-2xl ${
                aspectMode === 'landscape' ? 'aspect-video' : 'max-w-[360px] aspect-[540/860]'
              }`}
            >
              <canvas
                ref={canvasRef}
                data-testid="promo-video-canvas"
                aria-label={`Video ilustrativo: ${activeReel.title}`}
                className="w-full h-full block"
              />
            </div>

            <div className="mt-4 w-full flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#161311] bg-white hover:bg-stone-200 rounded-lg transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pausar reel</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reproducir reel</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPoster}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FAF6F0] bg-[#241E1A] hover:bg-[#312924] border border-[#3E342D] rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Guardar imagen para redes</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenDish(featuredDish)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#EA4B17] hover:bg-[#CC3B0D] rounded-lg transition-colors cursor-pointer tabular-nums"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Pedir {featuredDish.name} ({formatPrice(featuredDish.price)})
                </span>
              </button>
            </div>
          </div>

          {/* Reel Selector List */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-stone-400 mb-2">
              Selecciona un video ilustrativo
            </p>
            {PROMO_REELS.map((reel, idx) => {
              const active = idx === activeReelIdx;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setActiveReelIdx(idx);
                    setIsPlaying(true);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3.5 ${
                    active
                      ? 'bg-[#241E1A] border-[#EA4B17] text-white'
                      : 'bg-[#1D1815] border-[#2E2722] text-stone-300 hover:bg-[#241E1A]'
                  }`}
                >
                  <img
                    src={reel.images[0]}
                    alt={reel.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover shrink-0 bg-[#2E2722]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#FFB020]">{reel.kicker}</p>
                    <h3 className="font-display text-base font-semibold text-white truncate">
                      {reel.title}
                    </h3>
                    <p className="text-xs text-stone-400 line-clamp-2 mt-0.5">{reel.subline}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
