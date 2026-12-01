
import {
  ArrowUpRight,
  Facebook,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

import {
  JOURNAL_POSTS,
  PHOTOGRAPHER_PROFILE,
} from '../data/portfolioData';

import { JournalPost, PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectJournal: (post: JournalPost) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Misheck' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Collaborations' },
  { id: 'contact', label: 'Contact & Booking' },
];

export function Footer({
  onNavigate,
  onSelectJournal,
}: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#07090D] text-white">

      {/* Subtle background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#F97316]/[0.06] blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 pb-8 pt-16 sm:px-8 lg:px-12 lg:pt-20">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-5">

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group flex flex-col items-start gap-3 text-left sm:flex-row sm:items-center"
              aria-label="Go to homepage"
            >
              <BrandLogo className="h-12 w-[184px] sm:h-14 sm:w-[214px]" />

              <div className="min-w-0">
                

                
              </div>
            </button>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#9CA3AF]">
              {PHOTOGRAPHER_PROFILE.tagline}. Creating photographs
              that preserve meaningful moments, people and stories.
              Based in {PHOTOGRAPHER_PROFILE.location}.
            </p>

            {/* Contact details */}
            <div className="mt-7 space-y-4">

              <a
                href={`tel:${PHOTOGRAPHER_PROFILE.phone}`}
                className="group flex w-fit items-center gap-3 text-sm text-[#D1D5DB] transition-colors hover:text-[#F97316]"
              >
                <Phone
                  size={16}
                  className="text-[#F97316]"
                />
                <span>Call & WhatsApp · {PHOTOGRAPHER_PROFILE.phone}</span>
              </a>

              <a
                href={`mailto:${PHOTOGRAPHER_PROFILE.email}`}
                className="group flex w-fit items-center gap-3 text-sm text-[#D1D5DB] transition-colors hover:text-[#F97316]"
              >
                <Mail
                  size={16}
                  className="text-[#F97316]"
                />
                <span className="break-all">{PHOTOGRAPHER_PROFILE.email}</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-[#D1D5DB]">
                <MapPin
                  size={16}
                  className="shrink-0 text-[#F97316]"
                />
                <span>{PHOTOGRAPHER_PROFILE.studioAddress}</span>
              </div>

            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">

            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Explore
            </h3>

            <div className="mt-6 h-px w-8 bg-[#F97316]" />

            <ul className="mt-6 space-y-3.5">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group flex items-center gap-2 text-sm text-[#9CA3AF] transition-all hover:translate-x-1 hover:text-[#F97316]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Journal and Socials */}
          <div className="lg:col-span-4">

            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              From the Journal
            </h3>

            <div className="mt-6 h-px w-8 bg-[#F97316]" />

            <ul className="mt-6 space-y-4">
              {JOURNAL_POSTS.slice(0, 3).map((post) => (
                <li key={post.id}>
                  <button
                    type="button"
                    onClick={() => onSelectJournal(post)}
                    className="group flex w-full items-start justify-between gap-3 text-left"
                  >
                    <span className="line-clamp-2 text-sm leading-6 text-[#9CA3AF] transition-colors group-hover:text-white">
                      {post.title}
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="mt-1 shrink-0 text-[#F97316] opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </button>
                </li>
              ))}
            </ul>

            {/* Social Media */}
            <div className="mt-9 border-t border-white/10 pt-6">

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
                Follow the work
              </p>

              <a
                href={PHOTOGRAPHER_PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-[#D1D5DB] transition-colors hover:border-[#F97316] hover:text-white"
              >
                <Facebook size={16} className="text-[#F97316]" aria-hidden="true" />
                {PHOTOGRAPHER_PROFILE.facebookName}
              </a>

            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">
              Have a project in mind?
            </p>

            <h3 className="mt-2 font-serif text-xl font-semibold text-white sm:text-2xl">
              Let's create something meaningful.
            </h3>

            <p className="mt-2 text-sm text-[#9CA3AF]">
              Get in touch to discuss your next photography session.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#EA580C] hover:shadow-lg hover:shadow-orange-500/20"
          >
            Book a Session
            <ArrowUpRight size={17} />
          </button>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Misheck Justin Mukabe.
            All rights reserved.
          </p>

          <p className="tracking-wide">
            MAKЕNI VILLA · LUSAKA, ZAMBIA
          </p>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-[#9CA3AF] transition-colors hover:text-[#F97316]"
          >
            Back to top
            <ArrowUpRight size={13} />
          </button>

        </div>

      </div>
    </footer>
  );
}
