import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { COMMISSION_ARCHIVE, GALLERY_ITEMS } from '../data/portfolioData';
import { GalleryCategory } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface PortfolioPageProps {
  onOpenLightboxById: (id: string) => void;
  onBookCategory: (category: string) => void;
}

const CATEGORIES: GalleryCategory[] = ['All', 'Weddings', 'Portraits', 'Events', 'Artistic'];

export function PortfolioPage({ onOpenLightboxById, onBookCategory }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const filteredArchive = useMemo(() => {
    if (selectedCategory === 'All') return COMMISSION_ARCHIVE;
    return COMMISSION_ARCHIVE.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#FB923C]">Portfolio & Gallery</p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Selected <span className="text-[#F97316]">Photographs.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
            Click any frame to open the fullscreen lightbox with camera notes, location context,
            and the story behind the capture.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#131822] p-1"
          role="tablist"
          aria-label="Filter gallery by photography category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isActive
                    ? 'bg-[#F97316] text-white'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
        {filteredItems.map((item) => {
          const spanClass =
            selectedCategory === 'All' && item.featuredSpan === 'wide'
              ? 'md:col-span-7'
              : selectedCategory === 'All' && item.featuredSpan === 'tall'
                ? 'md:col-span-5'
                : 'md:col-span-6';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightboxById(item.id)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#131822] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${spanClass}`}
            >
              <ResilientImage
                src={item.imageUrl}
                alt={`${item.title} — ${item.category} photograph by Misheck Justin Mukabe`}
                title={item.title}
                className="h-[340px] sm:h-[400px] w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-6 text-white">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#FB923C]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#D1D5DB]">{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-[#D1D5DB]">{item.year}</span>
                    </div>
                    <h2 className="mt-1 font-serif text-2xl font-semibold">{item.title}</h2>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition-colors group-hover:bg-[#F97316] group-hover:border-[#F97316]">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <section className="mt-16 border-t border-white/10 pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">Recent Commissions Ledger</h2>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Additional private and commercial archives delivered from the Makeni Villa studio
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onBookCategory(selectedCategory === 'All' ? 'Portraits' : selectedCategory)
            }
            className="text-xs font-semibold text-[#F97316] underline underline-offset-4 hover:text-[#FB923C] transition-colors"
          >
            Inquire About Private Archive Viewing
          </button>
        </div>

        <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#131822] px-6">
          {filteredArchive.map((record) => (
            <div
              key={record.id}
              className="grid grid-cols-1 gap-2 py-4 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-5">
                <p className="text-sm font-semibold text-white">{record.title}</p>
              </div>
              <div className="text-xs text-[#9CA3AF] md:col-span-3">
                {record.category} · {record.location}
              </div>
              <div className="text-xs text-[#D1D5DB] md:col-span-3">{record.deliverable}</div>
              <div className="font-mono text-xs tabular-nums text-[#FB923C] md:col-span-1 md:text-right">
                {record.year}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
