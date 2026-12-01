
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PHOTOGRAPHER_PROFILE } from '../data/portfolioData';
import { PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Collaborations' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0D1119]/95 text-white shadow-sm backdrop-blur-xl">

      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">

        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex shrink-0 items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          aria-label="Misheck Justin Mukabe - Home"
        >
          <BrandLogo className="h-10 w-[148px] sm:h-11 sm:w-[168px]" />

          <span className="hidden max-w-[8.5rem] text-[10px] font-medium uppercase leading-snug tracking-[0.14em] text-[#9CA3AF] xl:block">
            {PHOTOGRAPHER_PROFILE.tagline}
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isActive
                    ? 'text-[#F97316]'
                    : 'text-[#B8BEC9] hover:text-white'
                }`}
              >
                {link.label}

                <span
                  className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#F97316] transition-all duration-300 ${
                    isActive
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#EA580C] hover:shadow-lg hover:shadow-orange-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1119]"
          >
            Let's Talk
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] lg:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`grid overflow-hidden border-t border-white/10 bg-[#0D1119] transition-all duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] border-transparent opacity-0'
        }`}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
      >
        <div className="min-h-0 overflow-hidden">

          <nav
            className="mx-auto flex max-w-[1400px] flex-col gap-1 px-6 py-5"
            aria-label="Mobile navigation"
          >

            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
              Navigation
            </p>

            {NAV_LINKS.map((link, index) => {
              const isActive = activePage === link.id;

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSelect(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className={`flex min-h-[50px] items-center justify-between rounded-lg px-4 text-left text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F97316]/10 text-[#F97316]'
                      : 'text-[#B8BEC9] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-[#6B7280]">
                      0{index + 1}
                    </span>
                    {link.label}
                  </span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  )}
                </button>
              );
            })}

            <div className="mt-4 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => handleSelect('contact')}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
              >
                Let's Talk
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
              {PHOTOGRAPHER_PROFILE.tagline}
            </p>

          </nav>

        </div>
      </div>

    </header>
  );
}
