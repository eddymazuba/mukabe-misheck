
import { useMemo, useState } from 'react';
import { Expand, Camera, ArrowUpRight } from 'lucide-react';

interface PortfolioPageProps {
  onOpenLightboxById: (id: string) => void;
  onBookCategory: (category: string) => void;
}

interface PortfolioPhoto {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

const imageModules = import.meta.glob<string>(
  '../assets/images/**/*.{jpg,jpeg,png,webp,avif}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const PHOTOS: PortfolioPhoto[] = Object.entries(imageModules)
  .map(([path, imageUrl]) => {
    const relativePath = path.split('../assets/images/')[1] ?? '';
    const pathParts = relativePath.split('/');

    // The first folder inside images/ becomes the category.
    if (pathParts.length < 2) return null;

    const category = pathParts[0];
    const filename = pathParts[pathParts.length - 1];
    const title = filename
      .replace(/\.[^/.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

    return {
      id: relativePath,
      title,
      category,
      imageUrl,
    };
  })
  .filter((photo): photo is PortfolioPhoto => photo !== null)
  .sort((a, b) => a.title.localeCompare(b.title));

const formatCategory = (category: string) =>
  category.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

export function PortfolioPage({
  onOpenLightboxById,
  onBookCategory,
}: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(PHOTOS.map((photo) => photo.category))).sort()],
    []
  );

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return PHOTOS;

    return PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      {/* Page heading */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pb-16 lg:pt-36">
        <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-white/50">
          <span className="h-px w-8 bg-white/40" />
          The portfolio
        </div>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Stories told
              <br />
              <span className="font-serif italic text-white/60">through the lens.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              A collection of moments, people and places captured with intention.
              Explore the photographs by collection.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-white/50">
            <Camera size={17} strokeWidth={1.5} />
            <span>{PHOTOS.length} photographs</span>
          </div>
        </div>
      </section>

      {/* Category filters */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap gap-2 border-y border-white/10 py-5">
          {categories.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? PHOTOS.length
                : PHOTOS.filter((photo) => photo.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-xs transition-all duration-300 ${
                  active
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 text-white/60 hover:border-white/50 hover:text-white'
                }`}
              >
                {category === 'All' ? 'All' : formatCategory(category)}
                <span className="ml-2 opacity-50">{count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Photo gallery */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        {filteredPhotos.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightboxById(photo.id)}
                className="group relative block w-full overflow-hidden bg-white/[0.03] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label={`Open photograph: ${photo.title}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute left-5 top-5">
                    <span className="border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                      {formatCategory(photo.category)}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-lg font-light tracking-wide text-white sm:text-xl">
                        {photo.title}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
                        View photograph
                      </p>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <Expand size={15} strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center text-center">
            <Camera size={30} className="mb-4 text-white/30" strokeWidth={1} />
            <h2 className="text-xl font-light">No photographs yet</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-white/45">
              Add images to this category folder inside src/assets/images to display them here.
            </p>
          </div>
        )}
      </section>

      {/* Booking call to action */}
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/45">
              Have a project in mind?
            </p>
            <h2 className="mt-3 text-2xl font-light sm:text-3xl">
              Let's create something meaningful.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onBookCategory(selectedCategory === 'All' ? 'Photography' : selectedCategory)}
            className="inline-flex w-fit items-center gap-3 border border-white/30 px-6 py-3 text-xs uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-black"
          >
            Book a session
            <ArrowUpRight size={16} />
          </button>
        </div>
      </section>
    </main>
  );
}
