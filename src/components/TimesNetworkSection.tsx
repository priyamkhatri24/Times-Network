import {
  Briefcase,
  Cpu,
  GraduationCap,
  Landmark,
  Megaphone,
  Stethoscope,
} from 'lucide-react';
import {
  AUDIENCE_COHORTS,
  EDITORIAL_IMAGES,
  LANDMARK_PROPERTIES,
  TIMES_NETWORK_METRICS,
  WHY_TIMES_NETWORK,
} from '../data/summitData';
import { ResilientImage } from './ResilientImage';

const COHORT_ICONS = [Landmark, Stethoscope, Cpu, Briefcase, GraduationCap, Megaphone];

export function TimesNetworkSection() {
  return (
    <section
      id="times-network"
      className="border-b border-[#E4DACD] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Cinematic Broadcast Studio Banner + Giant Reach Numbers */}
        <div className="relative overflow-hidden rounded-xl bg-[#15110D] text-white">
          <ResilientImage
            src={EDITORIAL_IMAGES.broadcastStudio}
            alt="Times Network flagship modern broadcast studio in India"
            fallbackTitle="Times Network — India's Content Powerhouse"
            className="h-[300px] w-full object-cover sm:h-[340px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#15110D] via-[#15110D]/70 to-[#15110D]/25"
          />

          <div className="relative -mt-36 px-6 pb-8 sm:px-10 sm:pb-10">
            <p className="text-xs font-semibold tracking-wider text-[#D6A570]">
              The Nation&apos;s Most Influential Media Network · Times Influence
            </p>
            <h2 className="font-display text-balance mt-2 max-w-2xl text-[clamp(2rem,3.6vw,3.3rem)] font-semibold leading-[1.08] text-white">
              Unmatched National Scale &amp; Editorial Trust
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3 lg:grid-cols-5">
              {TIMES_NETWORK_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display tabular-nums text-3xl font-semibold text-[#D6A570] sm:text-4xl">
                    {metric.figure}
                  </p>
                  <p className="mt-1 text-xs text-white/80">{metric.label}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[11px] text-white/60">
              Source: *BARC – India (2+, Aug&apos;25–Jan&apos;26 Avg Monthly Reach) · #ComScore MMX
              (Dec&apos;25–Feb&apos;26 Avg Monthly).
            </p>
          </div>
        </div>

        {/* Compact 3-Column Why Times Network Pillars */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {WHY_TIMES_NETWORK.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-xl border border-[#E4DACD] bg-[#FAF8F5] p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-[#18130E]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#594D42]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>

        {/* Who Attends (6 Visual Icon Cards) + Landmark Properties Strip */}
        <div className="mt-14 border-t border-[#E4DACD] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#87582A]">
                Who You Will Meet · New Delhi
              </p>
              <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#18130E]">
                Summit Audience Profile
              </h3>
            </div>
            <p className="text-xs text-[#594D42]">
              Six high-influence leadership cohorts under one roof
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {AUDIENCE_COHORTS.map((cohort, idx) => {
              const Icon = COHORT_ICONS[idx % COHORT_ICONS.length];
              return (
                <div
                  key={cohort.index}
                  className="rounded-xl border border-[#E4DACD] bg-[#FAF8F5] p-4"
                >
                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#A7713A]/15 text-[#87582A]"
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h4 className="mt-3 text-xs font-bold leading-snug text-[#18130E]">
                    {cohort.title}
                  </h4>
                  <p className="mt-1 text-[11px] leading-snug text-[#594D42]">
                    {cohort.members}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Landmark Times Network Properties */}
          <div className="mt-10 rounded-xl border border-[#E4DACD] bg-[#FAF8F5] px-6 py-5">
            <p className="text-[11px] font-semibold tracking-wider text-[#87582A]">
              Landmark Times Network Properties Shaping India@2047
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#18130E]">
              {LANDMARK_PROPERTIES.map((prop, idx) => (
                <span key={prop} className="inline-flex items-center gap-6">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#C8B9A6]">·</span>
                  )}
                  {prop}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
