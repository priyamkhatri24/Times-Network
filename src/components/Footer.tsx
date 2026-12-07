import { BRAND_LOGOS, LANDMARK_PROPERTIES, NAV_LINKS } from '../data/summitData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#15110D] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              aria-label="Back to top — Times Network Healthverse"
              className="inline-block max-w-[230px]"
            >
              <img
                src={BRAND_LOGOS.white}
                alt="Herbalife Presents Times Network Healthverse Summit & Awards — Mapping India's Wellness Journey"
                className="brand-logo-on-dark h-auto w-full object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/70">
              Full-Day Summit &amp; Awards · New Delhi · 2026. Organised by Times Network &amp;
              Times Influence with Process Partner EY.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#D6A570]">
              Explore Summit
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-white/80 transition-colors hover:text-[#D6A570]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#register"
                  className="text-xs text-white/80 transition-colors hover:text-[#D6A570]"
                >
                  Register &amp; Nominate
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#D6A570]">
              Times Network Properties
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {LANDMARK_PROPERTIES.map((property) => (
                <li key={property} className="text-xs text-white/75">
                  {property}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Times Network. All rights reserved. Herbalife Presents Times Network Healthverse.
          </p>
          <p>Programme reflects the official suggested concept deck.</p>
        </div>
      </div>
    </footer>
  );
}
