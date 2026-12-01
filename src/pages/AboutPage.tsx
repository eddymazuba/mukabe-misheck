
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
    index: '01',
    title: 'A Natural Perspective',
    body: 'I believe the best photographs feel genuine. My approach focuses on natural expressions, thoughtful composition and the beauty of moments as they happen.',
  },
  {
    index: '02',
    title: 'Every Detail Matters',
    body: 'From the first conversation to the final photograph, I pay attention to the details that make every session unique. My goal is to create an experience that feels comfortable and personal.',
  },
  {
    index: '03',
    title: 'Stories Worth Keeping',
    body: 'Photography is more than taking pictures. It is about preserving memories, emotions and experiences in a way that can be appreciated for years to come.',
  },
];

const STUDIO_SPECIFICATIONS = [
  { label: 'Photographer', value: 'Misheck Justin Mukabe' },
  { label: 'Based In', value: 'Makeni Villa, Lusaka, Zambia' },
  { label: 'Experience', value: '8 Years in Photography' },
  { label: 'Speciality', value: 'Portraits, Events & Creative Photography' },
  { label: 'Availability', value: 'Bookings & Photography Sessions' },
];

export function AboutPage({ onNavigate, onSelectJournal }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">

      {/* Introduction */}
      <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl bg-[#131822]">
            <ResilientImage
              src={PHOTOGRAPHER_PROFILE.portraitUrl}
              alt={`Portrait of ${PHOTOGRAPHER_PROFILE.name}`}
              title={PHOTOGRAPHER_PROFILE.name}
              className="aspect-[4/5] w-full"
            />
          </div>

          <p className="mt-4 text-xs tracking-wide text-[#9CA3AF]">
            PHOTOGRAPHER · MAKENI VILLA, LUSAKA
          </p>
        </div>

        <div className="lg:col-span-7">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
            A Little About Me
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Behind the Lens,
            <span className="text-[#F97316]"> Behind the Story.</span>
          </h1>

          <p className="mt-5 font-serif text-xl italic text-[#F97316] sm:text-2xl">
            “{PHOTOGRAPHER_PROFILE.tagline}.”
          </p>

          <div className="mt-7 space-y-5 text-[15px] leading-8 text-[#B8BEC9]">

            <p>
              My name is <strong className="text-white">Misheck Justin Mukabe</strong>,
              a photographer based in Makeni Villa, Lusaka, Zambia.
              For the past eight years, photography has been my way of
              capturing meaningful moments, telling stories and preserving
              memories through images.
            </p>

            <p>
              I approach every project with creativity, patience and an
              appreciation for the details. Whether it is a personal portrait,
              a special celebration or a professional assignment, I believe
              every photograph should communicate something meaningful.
            </p>

            <p>
              My goal is simple: to create photographs that feel authentic,
              look beautiful and remain meaningful long after the moment
              has passed.
            </p>

          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex items-center gap-3 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#EA580C]"
            >
              Let's Work Together
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F97316]"
            >
              Explore My Work
            </button>

          </div>

          {/* Experience Highlight */}
          <div className="mt-12 flex items-center gap-5 border-t border-white/10 pt-8">

            <span className="font-serif text-5xl font-semibold text-[#F97316]">
              08+
            </span>

            <div>
              <p className="text-sm font-semibold text-white">
                Years of Experience
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Dedicated to the art of photography
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Photography Philosophy */}
      <section className="mt-28 border-t border-white/10 pt-16">

        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
            My Philosophy
          </p>

          <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
            More Than Pictures.
            <span className="text-[#F97316]"> Meaningful Stories.</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#9CA3AF]">
            The way I see photography is built around three simple principles.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-y border-white/10 py-10 md:grid-cols-3">

          {APPROACH_PILLARS.map((pillar) => (
            <article key={pillar.index} className="group">

              <span className="font-mono text-sm text-[#F97316]">
                {pillar.index}
              </span>

              <h3 className="mt-5 font-serif text-xl font-semibold text-white transition-colors group-hover:text-[#F97316]">
                {pillar.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#9CA3AF]">
                {pillar.body}
              </p>

            </article>
          ))}

        </div>
      </section>

      {/* Studio Information & Journal */}
      <section className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-12">

        <div className="lg:col-span-7">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
            At A Glance
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
            A Few Details
          </h2>

          <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">

            {STUDIO_SPECIFICATIONS.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
              >
                <dt className="text-sm text-[#9CA3AF]">
                  {spec.label}
                </dt>

                <dd className="text-sm font-medium text-white sm:text-right">
                  {spec.value}
                </dd>
              </div>
            ))}

          </dl>
        </div>

        <div className="lg:col-span-5">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
            Notes & Stories
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
            From the Journal
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#9CA3AF]">
            Thoughts, inspiration and stories from behind the camera.
          </p>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">

            {JOURNAL_POSTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onSelectJournal(post)}
                className="group block w-full py-5 text-left"
              >

                <div className="flex items-center justify-between gap-4">

                  <div>
                    <p className="text-xs text-[#F97316]">
                      {post.topic} · {post.readTime}
                    </p>

                    <h3 className="mt-2 font-serif text-lg font-medium text-white transition-colors group-hover:text-[#F97316]">
                      {post.title}
                    </h3>
                  </div>

                  <ArrowRight className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-all group-hover:translate-x-1 group-hover:text-[#F97316]" />

                </div>

              </button>
            ))}

          </div>
        </div>

      </section>

      {/* Closing Call to Action */}
      <section className="mt-28 rounded-2xl border border-white/10 bg-[#131822] px-6 py-14 text-center sm:px-12">

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
          Have Something in Mind?
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-semibold text-white sm:text-4xl">
          Let's Create Something Worth Remembering.
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#9CA3AF]">
          Every great photograph begins with an idea. Let's talk about
          yours and bring it to life.
        </p>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-[#F97316] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
        >
          Get in Touch
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>

      </section>

    </div>
  );
}
