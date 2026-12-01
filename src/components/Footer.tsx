import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_POSTS, PHOTOGRAPHER_PROFILE } from '../data/portfolioData';
import { JournalPost, PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectJournal: (post: JournalPost) => void;
}

export function Footer({ onNavigate, onSelectJournal }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#07090D] text-[#F9FAFB]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-white">
              {PHOTOGRAPHER_PROFILE.name}
              <span className="text-[#F97316]">.</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] max-w-sm">
              {PHOTOGRAPHER_PROFILE.tagline}. Documentary weddings, editorial portraits, events, and
              fine-art commissions based in {PHOTOGRAPHER_PROFILE.location}.
            </p>
            <div className="mt-6 space-y-1 text-sm text-[#D1D5DB]">
              <p>{PHOTOGRAPHER_PROFILE.studioAddress}</p>
              <p className="font-mono text-xs tabular-nums text-[#9CA3AF]">
                {PHOTOGRAPHER_PROFILE.phone} · {PHOTOGRAPHER_PROFILE.email}
              </p>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#9CA3AF]">Studio Pages</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Misheck' },
                  { id: 'portfolio', label: 'Portfolio Gallery' },
                  { id: 'services', label: 'Services & Pricing' },
                  { id: 'testimonials', label: 'Client Testimonials' },
                  { id: 'contact', label: 'Contact & Booking' },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#D1D5DB] hover:text-[#F97316] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Journal & Social Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#9CA3AF]">
              Field Notes & Socials
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {JOURNAL_POSTS.map((post) => (
                <li key={post.id}>
                  <button
                    type="button"
                    onClick={() => onSelectJournal(post)}
                    className="text-left text-[#D1D5DB] hover:text-[#F97316] transition-colors line-clamp-1"
                  >
                    {post.title}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium text-[#D1D5DB]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F97316] transition-colors"
              >
                Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://behance.net"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F97316] transition-colors"
              >
                Behance <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F97316] transition-colors"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PHOTOGRAPHER_PROFILE.email}`}
                className="inline-flex items-center gap-1 hover:text-[#F97316] transition-colors"
              >
                Email Studio <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Misheck Justin Mukabe. All photographs copyrighted.</p>
          <p>Makeni Villa · Lusaka, Zambia · 8 Years of Visual Storytelling</p>
        </div>
      </div>
    </footer>
  );
}
