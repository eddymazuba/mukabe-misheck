import { ArrowRight } from 'lucide-react';
import { JOURNAL_POSTS, PHOTOGRAPHER_PROFILE } from '../data/portfolioData';
import { JournalPost, PageId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onSelectJournal: (post: JournalPost) => void;
}

const APPROACH_PILLARS = [
  {
    index: '01.',
    title: 'Natural Light & Honest Emotion',
    body: 'Whether working inside the east-facing Makeni Villa studio or under open Lusaka skies, available light preserves genuine skin tones, subtle gestures, and the true atmosphere of the day.',
  },
  {
    index: '02.',
    title: 'Quiet Direction, Never Forced',
    body: 'Most clients arrive unsure of what to do in front of a lens. Eight years of experience has refined a calm, conversational rhythm that puts couples, executives, and families completely at ease.',
  },
  {
    index: '03.',
    title: 'Archival Color & Print Craft',
    body: 'Every image is individually color-graded for warm neutral shadows and lasting tonal balance—prepared both for crisp digital sharing and museum-grade cotton rag printing.',
  },
];

const STUDIO_SPECIFICATIONS = [
  { label: 'Primary Camera Systems', value: 'Leica M11 · Leica SL2-S · Sony A7R V' },
  { label: 'Medium Format Fine Art', value: 'Hasselblad X2D 100C (55mm V)' },
  { label: 'Signature Prime Lenses', value: '35mm Summilux · 50mm f/1.2 · 85mm f/1.4' },
  { label: 'Studio Location', value: PHOTOGRAPHER_PROFILE.studioAddress },
  { label: 'Experience', value: '8 Years (Established 2018)' },
  { label: 'Coverage Radius', value: 'Lusaka, Kafue, Livingstone & Copperbelt' },
];

export function AboutPage({ onNavigate, onSelectJournal }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131822]">
            <ResilientImage
              src={PHOTOGRAPHER_PROFILE.portraitUrl}
              alt="Portrait of photographer Misheck Justin Mukabe holding a rangefinder camera in his Makeni Villa studio"
              title={PHOTOGRAPHER_PROFILE.name}
              className="aspect-[3/4] w-full"
            />
          </div>
          <p className="mt-3 text-xs text-[#9CA3AF]">
            Misheck Justin Mukabe at his natural-light studio · Makeni Villa, Lusaka
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold text-[#FB923C]">About the Photographer</p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Eight Years of Seeing Light, Patience, and <span className="text-[#F97316]">Story.</span>
          </h1>

          <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-[#D1D5DB]">
            <p>
              I am <strong className="font-semibold text-white">Misheck Justin Mukabe</strong>, an
              editorial and documentary photographer based in{' '}
              <strong className="font-semibold text-white">Makeni Villa, Lusaka</strong>. Over the
              past eight years, my camera has been a quiet witness to intimate family vows,
              milestone cultural galas, founder portraits, and meditative architectural studies
              across Zambia.
            </p>
            <p>
              My path began with a single 35mm prime lens and an obsession with how late-afternoon
              sunlight transforms ordinary moments into lasting heirlooms. Rather than chasing
              fleeting editing trends, I focus on clean composition, honest human connection, and
              rich filmic color that will still feel timeless thirty years from now.
            </p>
            <p>
              From my peaceful studio on Palm Drive in Makeni Villa, I collaborate closely with
              every client—planning timelines around golden hour, guiding wardrobe choices, and
              delivering curated galleries built to live both on screen and in print.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
            >
              <span>Schedule a Studio Visit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="rounded-lg border border-white/15 bg-[#131822] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#F97316] transition-colors"
            >
              Browse Selected Work
            </button>
          </div>
        </div>
      </div>

      {/* Creative Philosophy Pillars */}
      <section className="mt-20 border-t border-white/10 pt-14">
        <p className="text-xs font-semibold text-[#FB923C]">Working Method</p>
        <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white">
          How Every Session Unfolds
        </h2>

        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {APPROACH_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl font-semibold text-white">
                  <span className="mr-2 font-mono text-sm tabular-nums text-[#F97316]">
                    {pillar.index}
                  </span>
                  {pillar.title}
                </h3>
              </div>
              <p className="text-[15px] leading-relaxed text-[#9CA3AF] md:col-span-8">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Equipment & Journal Links */}
      <section className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-bold text-white">
            Studio Equipment & Specifications
          </h2>
          <dl className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#131822] px-6">
            {STUDIO_SPECIFICATIONS.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
              >
                <dt className="text-xs font-medium text-[#9CA3AF]">{spec.label}</dt>
                <dd className="font-mono text-xs tabular-nums text-white">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <h2 className="font-serif text-2xl font-bold text-white">From the Journal</h2>
          <div className="mt-5 space-y-4">
            {JOURNAL_POSTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onSelectJournal(post)}
                className="block w-full rounded-xl border border-white/10 bg-[#131822] p-4 text-left transition-colors hover:border-[#F97316]"
              >
                <p className="text-xs text-[#FB923C]">
                  {post.topic} · {post.readTime}
                </p>
                <p className="mt-1 font-serif text-lg font-semibold text-white">{post.title}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
