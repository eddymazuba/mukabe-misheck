import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_PACKAGES, SPECIAL_OFFERINGS } from '../data/portfolioData';
import { ServicePackage } from '../types';

interface ServicesPageProps {
  onSelectPackage: (pkg: ServicePackage) => void;
}

export function ServicesPage({ onSelectPackage }: ServicesPageProps) {
  const [currency, setCurrency] = useState<'ZMW' | 'USD'>('ZMW');

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#FB923C]">Services & Investment</p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Photography <span className="text-[#F97316]">Packages.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
            Transparent rates for weddings, studio portraits, cultural events, and fine-art
            commissions. Every package includes personalized pre-shoot planning at Makeni Villa.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 self-start rounded-xl border border-white/10 bg-[#131822] p-1 md:self-auto"
          role="group"
          aria-label="Currency display toggle"
        >
          <button
            type="button"
            onClick={() => setCurrency('ZMW')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
              currency === 'ZMW' ? 'bg-[#F97316] text-white' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            ZMW (Kwacha)
          </button>
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
              currency === 'USD' ? 'bg-[#F97316] text-white' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            USD (International)
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SERVICE_PACKAGES.map((pkg) => (
          <article
            key={pkg.id}
            className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors ${
              pkg.highlighted
                ? 'border-[#F97316]/60 bg-[#161C28]'
                : 'border-white/10 bg-[#131822]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-[#9CA3AF]">
                <span className="text-[#FB923C]">
                  {pkg.index}. {pkg.category}
                </span>
                <span className="font-mono tabular-nums">{pkg.duration}</span>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl font-semibold text-white">{pkg.name}</h2>
                <p className="font-mono text-xl font-medium tabular-nums text-[#F97316]">
                  {currency === 'ZMW' ? pkg.priceZmw : pkg.priceUsd}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">{pkg.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                {pkg.deliverables.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-[#E5E7EB]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  pkg.highlighted
                    ? 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                    : 'border border-white/20 bg-[#0B0E14] text-white hover:border-[#F97316] hover:bg-[#F97316]'
                }`}
              >
                <span>Select Package & Inquire</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-16 rounded-2xl border border-white/10 bg-[#131822] p-7 lg:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#FB923C]">Special Offerings</p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-white">
              Heirloom Prints & Custom Additions
            </h2>
          </div>
          <p className="text-xs text-[#9CA3AF]">Available to pair with any session package</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SPECIAL_OFFERINGS.map((offering) => (
            <div
              key={offering.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B0E14] p-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl font-semibold text-white">{offering.title}</h3>
                <span className="font-mono text-xs font-medium tabular-nums text-[#F97316] whitespace-nowrap shrink-0">
                  {currency === 'ZMW' ? offering.addOnZmw : offering.addOnUsd}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{offering.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
