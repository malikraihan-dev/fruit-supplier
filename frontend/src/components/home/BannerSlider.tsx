'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getImageUrl } from '@/lib/image';

interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl: string | null;
}

interface BannerSliderProps {
  banners: Banner[];
}

export default function BannerSlider({ banners }: BannerSliderProps) {
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, banners.length]);

  if (banners.length === 0) return null;

  const handleNavigate = (linkUrl: string | null) => {
    if (!linkUrl) return;
    if (linkUrl.startsWith('http://') || linkUrl.startsWith('https://')) {
      window.open(linkUrl, '_blank', 'noopener,noreferrer');
    } else {
      router.push(linkUrl);
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-ink shadow-card">
      {/* Slides */}
      <div className="relative aspect-[16/7] sm:aspect-[5/2] lg:aspect-[3/1] max-h-[420px]">
        {banners.map((banner, idx) => {
          const isActive = idx === current;
          const isLegacySvg = banner.imageUrl?.endsWith('.svg');

          return (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 pointer-events-none'
              } ${banner.linkUrl ? 'cursor-pointer' : ''}`}
              onClick={() => handleNavigate(banner.linkUrl)}
              role={banner.linkUrl ? 'button' : undefined}
              tabIndex={banner.linkUrl && isActive ? 0 : undefined}
              onKeyDown={(e) => {
                if (banner.linkUrl && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  handleNavigate(banner.linkUrl);
                }
              }}
              aria-label={
                banner.linkUrl ? `Buka banner: ${banner.title}` : undefined
              }
            >
              <Image
                src={getImageUrl(banner.imageUrl)}
                alt={banner.title}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1180px"
                priority={idx === 0}
                loading={idx === 0 ? 'eager' : 'lazy'}
              />

              {/* Scrim & editorial text overlay for raster banner photography */}
              {!isLegacySvg && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0f1a06]/80 via-[#0f1a06]/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-14 max-w-[680px]">
                    <span className="inline-flex items-center gap-1.5 w-fit text-[0.65rem] sm:text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-g4 mb-2.5">
                      <span className="w-4 h-[2px] bg-g4 inline-block" />
                      BuahKita Promo
                    </span>
                    <h2 className="font-lora text-[clamp(1.25rem,3.2vw,2.5rem)] font-semibold text-white leading-[1.15] drop-shadow-md mb-4">
                      {banner.title}
                    </h2>
                    {banner.linkUrl && (
                      <span className="inline-flex items-center gap-2 w-fit px-5 py-2 rounded-pill bg-white text-g1 text-[0.78rem] sm:text-[0.84rem] font-extrabold shadow-sm hover:bg-g5 transition-colors">
                        Lihat Selengkapnya →
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Controls */}
      {banners.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Banner sebelumnya"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-[2] w-10 h-10 rounded-full bg-white/25 backdrop-blur-sm text-white hover:bg-white/40 transition-all flex items-center justify-center text-xl"
          >
            ‹
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Banner berikutnya"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-[2] w-10 h-10 rounded-full bg-white/25 backdrop-blur-sm text-white hover:bg-white/40 transition-all flex items-center justify-center text-xl"
          >
            ›
          </button>

          {/* Dots */}
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[2] flex gap-2"
            role="tablist"
            aria-label="Pilih banner"
          >
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(idx);
                }}
                role="tab"
                aria-selected={idx === current}
                aria-label={`Tampilkan banner ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === current
                    ? 'w-8 bg-white'
                    : 'w-1.5 bg-white/45 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
