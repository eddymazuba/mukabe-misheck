
import { ArrowRight, Building2, CalendarDays, MapPin, Phone } from 'lucide-react';
import { PageId } from '../types';

interface TestimonialsPageProps {
  onNavigate: (page: PageId) => void;
}

const COLLABORATIONS = [
  {
    id: 'kumweta',
    name: 'Kumweta',
    representative: 'Harry Mwananyau',
    position: 'Chief Executive Officer',
    phone: '+260 97 697 9735',
    year: '2024',
    number: '01',
  },
  {
    id: 'rich-fabrics',
    name: 'Rich Fabrics',
    representative: 'Memory Shabiyemba',
    position: 'Chief Executive Officer',
    phone: '+260 97 029 9120',
    year: '2025',
    number: '02',
  },
  {
    id: 'nangoma',
    name: 'Nangoma Safari Lodge',
    representative: 'Kapita Banda',
    position: 'Managing Director',
    phone: '+260 97 771 4018',
    year: '2026',
    number: '03',
  },
  {
    id: 'women-of-skill',
    name: 'Women of Skill Hub',
    representative: 'Mrs Nyirongo',
    position: 'Chief Executive Officer',
    phone: '+260 97 988 4290',
    year: 'Year to be confirmed',
    number: '04',
  },
];

export function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">

      {/* Page Introduction */}
      <section className="border-b border-white/10 pb-12">

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
          Professional Relationships
        </p>

        <h1 className="mt-5 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Built on Trust.
          <span className="text-[#F97316]"> Defined by Creativity.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-8 text-[#9CA3AF]">
          Over eight years in photography, I have had the opportunity to
          connect and collaborate with organisations and business
          professionals. Every professional relationship represents an
          opportunity to create meaningful visual stories and lasting impressions.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF]">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#F97316]" />
            Lusaka, Zambia
          </span>

          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#F97316]" />
            8 Years of Experience
          </span>
        </div>

      </section>

      {/* Experience Overview */}
      <section className="grid grid-cols-1 gap-8 border-b border-white/10 py-10 sm:grid-cols-3">

        <div>
          <p className="font-serif text-4xl font-semibold text-white">
            08<span className="text-[#F97316]">+</span>
          </p>
          <p className="mt-2 text-xs uppercase tracking-wider text-[#9CA3AF]">
            Years of Experience
          </p>
        </div>

        <div>
          <p className="font-serif text-4xl font-semibold text-white">
            04
          </p>
          <p className="mt-2 text-xs uppercase tracking-wider text-[#9CA3AF]">
            Listed Organisations
          </p>
        </div>

        <div>
          <p className="font-serif text-4xl font-semibold text-white">
            <span className="text-[#F97316]">01</span>
          </p>
          <p className="mt-2 text-xs uppercase tracking-wider text-[#9CA3AF]">
            Creative Vision
          </p>
        </div>

      </section>

      {/* Collaborations */}
      <section className="mt-16">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
              Selected Relationships
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Organisations & Collaborations
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-6 text-[#9CA3AF]">
            Professional connections built through creativity,
            dedication and shared vision.
          </p>

        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">

          {COLLABORATIONS.map((item) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#131822] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/50 hover:bg-[#161C28] sm:p-8"
            >

              <div className="flex items-start justify-between">

                <span className="font-mono text-xs tracking-widest text-[#F97316]">
                  {item.number} / COLLABORATION
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#D1D5DB]">
                  {item.year}
                </span>

              </div>

              <div className="mt-9">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                  <Building2 className="h-5 w-5 text-[#F97316]" />
                </div>

                <h3 className="font-serif text-2xl font-semibold text-white transition-colors group-hover:text-[#F97316] sm:text-3xl">
                  {item.name}
                </h3>

              </div>

              <div className="mt-8 border-t border-white/10 pt-6">

                <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                  Key Contact
                </p>

                <p className="mt-2 text-base font-semibold text-white">
                  {item.representative}
                </p>

                <p className="mt-1 text-sm text-[#9CA3AF]">
                  {item.position}
                </p>

                <a
                  href={`tel:${item.phone.replace(/\s/g, '')}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm text-[#D1D5DB] transition-colors hover:text-[#F97316]"
                >
                  <Phone className="h-4 w-4 text-[#F97316]" />
                  {item.phone}
                </a>

              </div>

              <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-[#F97316]/[0.04] blur-3xl transition-all duration-500 group-hover:bg-[#F97316]/[0.10]" />

            </article>
          ))}

        </div>

      </section>

      {/* Professional Statement */}
      <section className="mt-24 border-t border-white/10 pt-16">

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
            The Creative Approach
          </p>

          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Seeing Beyond the Frame.
            <span className="text-[#F97316]"> Capturing What Matters.</span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#9CA3AF]">
            With a passion for natural light, authentic expressions and
            thoughtful composition, I approach every assignment with a
            commitment to quality. My aim is to create visual work that
            communicates, connects and stands the test of time.
          </p>

        </div>

      </section>

      {/* Contact CTA */}
      <section className="mt-20 rounded-2xl border border-white/10 bg-[#131822] p-8 sm:p-12">

        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-xl">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
              Let's Connect
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Have a Project in Mind?
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#9CA3AF]">
              Whether you're an individual, organisation or business,
              let's create something meaningful together.
            </p>

          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="group inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#F97316] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

        </div>

      </section>

    </div>
  );
}
