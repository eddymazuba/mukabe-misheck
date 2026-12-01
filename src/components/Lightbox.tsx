import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigateIndex: (index: number) => void;
  onBookCategory: (category: string) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigateIndex,
  onBookCategory,
}: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigateIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigateIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onNavigateIndex]);

  if (!isOpen || !activeItem || activeIndex === null) {
    return null;
  }

  const handlePrev = () => onNavigateIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onNavigateIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${activeItem.title} — Photograph Lightbox`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131822] text-[#F9FAFB] lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/85 text-white transition-colors hover:bg-[#F97316] hover:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          aria-label="Close lightbox"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Stage */}
        <div className="relative flex flex-1 items-center justify-center bg-[#07090D] p-4 md:p-8 min-h-[320px] lg:min-h-[540px]">
          <ResilientImage
            src={activeItem.imageUrl}
            alt={`${activeItem.title} — ${activeItem.category} photograph by Misheck Justin Mukabe`}
            title={activeItem.title}
            className="max-h-[62vh] lg:max-h-[80vh] w-full rounded-lg bg-transparent"
            imgClassName="object-contain max-h-[62vh] lg:max-h-[80vh]"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/85 text-white transition-colors hover:bg-[#F97316] hover:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/85 text-white transition-colors hover:bg-[#F97316] hover:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                aria-label="Next photograph"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Details & EXIF Sidebar */}
        <div className="flex w-full flex-col justify-between border-t border-white/10 p-6 lg:w-[360px] lg:border-l lg:border-t-0 lg:p-8 overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
              <span className="text-[#FB923C]">{activeItem.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeItem.year}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {activeIndex + 1} / {items.length}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white">
              {activeItem.title}
            </h3>
            <p className="mt-1 text-xs text-[#FB923C]">{activeItem.location}</p>

            <p className="mt-5 text-sm leading-relaxed text-[#D1D5DB]">{activeItem.story}</p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-medium text-[#9CA3AF]">Commission</p>
              <p className="mt-1 text-sm text-white">{activeItem.client}</p>
            </div>

            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="text-xs font-medium text-[#9CA3AF]">Camera & Exposure Notes</p>
              <dl className="mt-3 grid grid-cols-2 gap-y-2.5 gap-x-4 font-mono text-xs tabular-nums text-[#E5E7EB]">
                <div>
                  <dt className="text-[11px] text-[#9CA3AF]">Camera</dt>
                  <dd className="mt-0.5">{activeItem.exif.camera}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9CA3AF]">Lens</dt>
                  <dd className="mt-0.5">{activeItem.exif.lens}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9CA3AF]">Exposure</dt>
                  <dd className="mt-0.5">
                    {activeItem.exif.aperture} · {activeItem.exif.shutter}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9CA3AF]">Sensitivity</dt>
                  <dd className="mt-0.5">ISO {activeItem.exif.iso}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookCategory(activeItem.category);
              }}
              className="w-full rounded-lg bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              Book a {activeItem.category} Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
