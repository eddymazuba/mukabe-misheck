import { ArrowRight, Aperture, Camera, Sparkles } from 'lucide-react';
import {
  GALLERY_ITEMS,
  JOURNAL_POSTS,
  PHOTOGRAPHER_PROFILE,
  TESTIMONIALS,
} from '../data/portfolioData';
import { JournalPost, PageId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (index: number) => void;
  onSelectJournal: (post: JournalPost) => void;
}

export function HomePage({ onNavigate, onOpenLightbox, onSelectJournal }: HomePageProps) {
  const featuredWorks = GALLERY_ITEMS.slice(0, 4);
  const featuredTestimonials = TESTIMONIALS.slice(0, 2);

  return (
    <div className="bg-[#0B0E14] text-[#F9FAFB]">
      {/* Section 1: Dark Studio Split-Screen Hero matching reference */}
      <section className="mx-auto max-w-[1200px] px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-12 lg:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Bold Two-Tone Serif Display & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6 py-2">
            <p className="text-xs font-semibold tracking-wide text-[#FB923C]">
              Mukabe Photography · Makeni Villa, Lusaka
            </p>

           <h1 className="mt-5 font-serif text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1.04] tracking-tight text-white">
    Every frame tells a story.
    <span className="mt-2 block text-[#F97316]">
      Every moment matters.
    </span>
  </h1>


            <p className="mt-6 max-w-xl text-[15px] leading-8 text-[#9CA3AF] sm:text-base">
    Led by <strong className="font-semibold text-white">
      {PHOTOGRAPHER_PROFILE.name}
    </strong>, Mukabe Photography brings together eight years of
    experience, creative vision and a passion for visual storytelling.
    From expressive portraits and weddings to cultural celebrations
    and professional events, we turn meaningful moments into timeless
    visual experiences.
  </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14] sm:w-auto"
              >
                <span>Book Your Session</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#131822] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#F97316]/60 hover:bg-[#19202E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:w-auto"
              >
                <span>View My Work</span>
              </button>
            </div>
          </div>

          {/* Right Column: Framed Photographer Portrait Card */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#131822] sm:min-h-[380px] lg:min-h-[490px]">
              <ResilientImage
                src={PHOTOGRAPHER_PROFILE.portraitUrl}
                alt="Misheck Justin Mukabe holding a rangefinder camera in his Makeni Villa studio"
                title={PHOTOGRAPHER_PROFILE.name}
                className="h-full w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[490px]"
                imgClassName="object-cover object-top"
              />

              {/* Measured Dark Bottom Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0E14]/95 via-[#0B0E14]/55 to-transparent p-4 sm:p-6">
                <p className="text-[11px] font-semibold tracking-wider text-[#FB923C]">
                  LEAD PHOTOGRAPHER
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-white sm:text-2xl">
                  {PHOTOGRAPHER_PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs text-[#D1D5DB]">
                  Makeni Villa Studio · Lusaka, Zambia
                </p>
              </div>

              {/* Clean Interactive Craft Shortcuts mirroring reference overlay tiles */}
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="hidden sm:flex absolute right-4 top-5 items-center gap-2.5 rounded-xl border border-white/15 bg-[#0B0E14]/85 px-3.5 py-2.5 text-left backdrop-blur-md transition-colors hover:border-[#F97316]"
              >
                <Camera className="h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Editorial & Weddings</p>
                  <p className="text-[11px] text-[#9CA3AF]">Explore gallery</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="hidden sm:flex absolute left-4 bottom-24 items-center gap-2.5 rounded-xl border border-white/15 bg-[#0B0E14]/85 px-3.5 py-2.5 text-left backdrop-blur-md transition-colors hover:border-[#F97316]"
              >
                <Aperture className="h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Archival Grading</p>
                  <p className="text-[11px] text-[#9CA3AF]">View packages</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credential Strip below Hero Split */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-y border-white/10 py-5 sm:mt-12 sm:gap-6 sm:py-7 sm:grid-cols-4">
          <div>
            <p className="font-serif text-2xl font-bold tabular-nums text-white sm:text-3xl">8+</p>
            <p className="mt-1 text-xs text-[#9CA3AF]">Years of field experience</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-bold tabular-nums text-white sm:text-3xl">100%</p>
            <p className="mt-1 text-xs text-[#9CA3AF]">On-schedule gallery delivery</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-bold tabular-nums text-white sm:text-3xl">4K+</p>
            <p className="mt-1 text-xs text-[#9CA3AF]">Frames captured across Zambia</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-bold text-[#F97316] sm:text-3xl">Makeni Villa</p>
            <p className="mt-1 text-xs text-[#9CA3AF]">Natural-light Lusaka studio</p>
          </div>
        </div>
      </section>

      {/* Subtle Section Divider Marquee */}
      <div
        className="overflow-hidden border-b border-white/10 bg-[#11151E] py-3 text-xs tracking-wide text-[#9CA3AF]"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
          <span>
            your smile is our focus · documentary weddings · natural light portraiture · cultural galas ·
            archival fine art · makeni villa, lusaka
          </span>
          <span>
            your smile is our focus · documentary weddings · natural light portraiture · cultural galas ·
            archival fine art · makeni villa, lusaka
          </span>
          <span>
            your smile is our focus · documentary weddings · natural light portraiture · cultural galas ·
            archival fine art · makeni villa, lusaka
          </span>
        </div>
      </div>

      {/* Section 2: Selected Works Bento Grid */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:gap-6">
          <div>
            <p className="text-xs font-semibold text-[#FB923C]">Curated Gallery</p>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Selected Commissions & Studies
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316] hover:text-[#FB923C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-12">
          {featuredWorks.map((item, idx) => {
            const colSpan = idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#131822] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${colSpan}`}
              >
                <ResilientImage
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.category} photography in ${item.location}`}
                  title={item.title}
                  loading="lazy"
                  className="h-[240px] w-full sm:h-[360px]"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 text-white sm:p-6">
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#FB923C] sm:text-xs">
                        {item.category} · {item.year}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold leading-snug sm:text-2xl">{item.title}</h3>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-[#D1D5DB] hidden sm:inline">
                      {item.exif.lens} · {item.exif.aperture}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Studio Ethos & Adjacent Client Proof */}
      <section className="border-y border-white/10 bg-[#11151E]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#FB923C]">Craft & Trust</p>
              <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Eight Years Behind the Lens in Makeni Villa
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#9CA3AF]">
                Great photographs never feel staged. Whether documenting a three-hundred-guest
                celebration or a quiet morning portrait, Misheck works calmly in the background so
                honest emotion leads every frame.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="rounded-lg bg-[#F97316] px-4 py-3 text-xs font-semibold text-white hover:bg-[#EA580C] transition-colors sm:py-2.5"
                >
                  View Pricing & Packages
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('testimonials')}
                  className="rounded-lg border border-white/15 px-4 py-3 text-xs font-semibold text-white hover:border-[#F97316] transition-colors sm:py-2.5"
                >
                  Read All Reviews
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {featuredTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161C28] p-6"
                >
                  <p className="font-serif text-base leading-relaxed text-[#F3F4F6] sm:text-lg">
                    “{item.quote}”
                  </p>
                  <footer className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-sm font-semibold text-white">{item.clientName}</p>
                    <p className="mt-0.5 text-xs text-[#9CA3AF]">
                      {item.occasion} · {item.location}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Field Notes / Photography Blog Preview */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <p className="text-xs font-semibold text-[#FB923C]">Studio Journal</p>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Photography Notes & Recent Projects
            </h2>
          </div>
          <p className="text-xs text-[#9CA3AF]">Practical light & preparation guides from the studio</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {JOURNAL_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onSelectJournal(post)}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131822] p-6 text-left transition-colors hover:border-[#F97316]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                  <span className="text-[#FB923C]">{post.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-white group-hover:text-[#FB923C] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{post.excerpt}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#F97316] transition-colors">
                <span>Read Note</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        {/* Direct Studio CTA Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#131822] p-5 sm:mt-14 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-3 sm:gap-4">
            <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#F97316]" aria-hidden="true" />
            <div>
              <h3 className="font-serif text-xl font-bold text-white sm:text-2xl">
                Ready to plan your next shoot in Makeni Villa?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                Reserve your wedding date, portrait session, or corporate event coverage.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 py-3 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors sm:w-auto"
          >
            <span>Book Your Session</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
