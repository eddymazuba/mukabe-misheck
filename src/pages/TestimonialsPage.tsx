import { ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { PageId } from '../types';

interface TestimonialsPageProps {
  onNavigate: (page: PageId) => void;
}

export function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  const [leadTestimonial, ...otherTestimonials] = TESTIMONIALS;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8 lg:py-16">
      <div className="border-b border-white/10 pb-8">
        <p className="text-xs font-semibold text-[#FB923C]">Client Perspectives</p>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Trusted by Couples, Founders & <span className="text-[#F97316]">Collectors.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9CA3AF]">
          Eight years of building lasting trust across Makeni Villa, Lusaka, and destination
          commissions throughout Zambia.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 border-b border-white/10 py-7 sm:grid-cols-3">
        <div>
          <p className="font-serif text-3xl font-bold tabular-nums text-white">98%</p>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            New commissions originating via client referrals
          </p>
        </div>
        <div>
          <p className="font-serif text-3xl font-bold tabular-nums text-white">100%</p>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            On-schedule gallery and print delivery record
          </p>
        </div>
        <div>
          <p className="font-serif text-3xl font-bold tabular-nums text-[#F97316]">8 Years</p>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            Dedicated practice in weddings, portraits & events
          </p>
        </div>
      </div>

      <blockquote className="mt-10 rounded-2xl border border-white/10 bg-[#161C28] p-8 md:p-12">
        <p className="text-xs font-semibold text-[#FB923C]">
          Featured Review · {leadTestimonial.occasion} · {leadTestimonial.year}
        </p>
        <p className="mt-4 font-serif text-2xl leading-relaxed text-white md:text-3xl">
          “{leadTestimonial.quote}”
        </p>
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div>
            <p className="text-sm font-semibold text-white">{leadTestimonial.clientName}</p>
            <p className="text-xs text-[#9CA3AF]">{leadTestimonial.location}</p>
          </div>
          <p className="text-xs text-[#D1D5DB]">{leadTestimonial.outcome}</p>
        </footer>
      </blockquote>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {otherTestimonials.map((item) => (
          <blockquote
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131822] p-6"
          >
            <div>
              <p className="text-xs text-[#FB923C]">
                {item.location} · {item.year}
              </p>
              <p className="mt-3 font-serif text-xl leading-relaxed text-[#F3F4F6]">
                “{item.quote}”
              </p>
            </div>
            <footer className="mt-6 border-t border-white/10 pt-4">
              <p className="text-sm font-semibold text-white">{item.clientName}</p>
              <p className="mt-0.5 text-xs text-[#9CA3AF]">{item.occasion}</p>
              <p className="mt-2 text-xs text-[#D1D5DB]">{item.outcome}</p>
            </footer>
          </blockquote>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#131822] p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-2xl font-bold text-white">
            Planning a wedding, portrait session, or cultural event?
          </h2>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            Share your preferred date and Misheck will respond within 24 hours.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Check Availability</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
