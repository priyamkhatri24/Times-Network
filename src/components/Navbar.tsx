import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGOS, NAV_LINKS } from '../data/summitData';
import type { InquiryType } from '../utils/summitLogic';

interface NavbarProps {
  onSelectInquiry: (type: InquiryType) => void;
}

export function Navbar({ onSelectInquiry }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePrimaryCta = () => {
    setDrawerOpen(false);
    onSelectInquiry('Delegate Pass');
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E4DACD] bg-[#FAF8F5]/95 backdrop-blur-md shadow-[0_2px_16px_rgba(24,19,14,0.06)]'
          : 'border-b border-[#E4DACD] bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:h-[82px] lg:px-8">
        {/* Zone 1: Primary Colored Brand Logo */}
        <a
          href="#top"
          aria-label="Times Network Healthverse Home"
          className="flex shrink-0 items-center py-1 focus-visible:rounded"
        >
          <img
            src={BRAND_LOGOS.color}
            alt="Herbalife Presents Times Network Healthverse Summit & Awards — Mapping India's Wellness Journey"
            className="h-12 w-auto object-contain sm:h-14 lg:h-[64px]"
          />
        </a>

        {/* Zone 2: 5 Single-Line Editorial Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap shrink-0 py-1 text-[13px] font-medium tracking-wide text-[#3D3329] transition-colors duration-150 hover:text-[#87582A]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#A7713A] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handlePrimaryCta}
            className="hidden whitespace-nowrap shrink-0 cursor-pointer rounded-md bg-[#93602C] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#7A4E22] sm:inline-flex sm:items-center sm:justify-center"
          >
            Register &amp; Nominate
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E4DACD] text-[#18130E] transition-colors hover:bg-[#F2ECE4] lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E4DACD] bg-white px-4 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#F2ECE4]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="py-3.5 text-sm font-medium text-[#18130E] transition-colors hover:text-[#87582A]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="w-full cursor-pointer rounded-md bg-[#93602C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7A4E22]"
            >
              Register &amp; Nominate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
