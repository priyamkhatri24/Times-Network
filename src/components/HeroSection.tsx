import { ArrowRight, ArrowDownRight } from 'lucide-react';
import {
  BRAND_LOGOS,
  EDITORIAL_IMAGES,
  INDIA_HEALTH_STATS,
} from '../data/summitData';
import type { InquiryType } from '../utils/summitLogic';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectInquiry: (type: InquiryType) => void;
}

export function HeroSection({ onSelectInquiry }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#15110D] text-white"
    >
      {/* Full-Bleed Architectural New Delhi Summit Backdrop */}
      <div className="absolute inset-0">
        <ResilientImage
          src={EDITORIAL_IMAGES.heroAuditorium}
          alt="Grand sandstone and glass leadership summit auditorium in New Delhi"
          loading="eager"
          fallbackTitle="Times Network Healthverse — New Delhi"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured Cinematic Scrim ensuring crisp 4.5:1+ contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#15110D]/95 via-[#15110D]/80 to-[#15110D]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#15110D] via-transparent to-[#15110D]/30"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative mx-auto max-w-[1280px] px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Left Hero Lockup */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-0.5 text-xs font-medium tracking-wider text-[#D6A570] sm:flex-row sm:items-center sm:gap-2.5">
              <span>Full-Day National Summit &amp; Awards</span>
              <span aria-hidden="true" className="hidden text-white/40 sm:inline">·</span>
              <span>New Delhi · 2026</span>
            </div>

            <h1 className="font-display text-balance mt-4 text-[clamp(2.75rem,5.2vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.01em] text-white">
              Mapping India&apos;s Wellness Journey
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.65] text-white/85 sm:text-lg">
              Building <strong className="font-semibold text-[#E5BC8E]">India&apos;s Health First Code</strong> — where policymakers, clinicians, innovators, and changemakers turn five priorities into national action.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onSelectInquiry('Delegate Pass')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#A7713A] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#87582A]"
              >
                Register or Nominate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#agenda"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#D6A570] hover:bg-white/15"
              >
                Explore Agenda
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right White Logo Institutional Lockup Card */}
          <div className="flex flex-col items-start lg:col-span-5 lg:items-end">
            <div className="w-full max-w-[300px] rounded-xl border border-white/15 bg-[#15110D]/75 p-6 backdrop-blur-md">
              <img
                src={BRAND_LOGOS.white}
                alt="Herbalife Presents Times Network Healthverse Summit & Awards"
                className="brand-logo-on-dark h-auto w-full object-contain"
              />
              <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-medium text-white/80">
                <span>Process Partner: EY</span>
                <span className="text-[#D6A570]">5 Chapters · 1 Code</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Architectural Stat Strip */}
        <div
          aria-label="Key India Health Imperatives"
          className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-7 lg:grid-cols-4 lg:gap-8"
        >
          {INDIA_HEALTH_STATS.map((stat) => (
            <div key={stat.id}>
              <p className="font-display tabular-nums text-3xl font-semibold text-[#D6A570] sm:text-4xl">
                {stat.figure}
              </p>
              <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                {stat.headline}
              </p>
              <p className="mt-0.5 text-[11px] text-white/65">{stat.source}</p>
            </div>
          ))}

          <div>
            <p className="font-display tabular-nums text-3xl font-semibold text-white sm:text-4xl">
              5 → 1
            </p>
            <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
              Health First Citizen Code
            </p>
            <p className="mt-0.5 text-[11px] text-white/65">
              Prevent · Access · Prioritise · Innovate · Integrate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
