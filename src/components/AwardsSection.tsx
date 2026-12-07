import { useState, type ComponentType } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  Baby,
  Brain,
  Building2,
  Cpu,
  Globe,
  HandHeart,
  HeartPulse,
  Leaf,
  MapPin,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  AWARD_CATEGORIES,
  BRAND_LOGOS,
  EDITORIAL_IMAGES,
  EY_SELECTION_STAGES,
  GRAND_JURY_PANEL,
  SPECIAL_JURY_HONORS,
} from '../data/summitData';
import { ResilientImage } from './ResilientImage';

interface AwardsSectionProps {
  onNominateCategory: (categoryTitle: string) => void;
}

const AWARD_ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  'lifestyle-disease-prevention': HeartPulse,
  'healthcare-access-equity': MapPin,
  'maternal-child-womens-health': Baby,
  'cancer-prevention-care': ShieldCheck,
  'sport-fitness-health': Activity,
  'mental-health-wellbeing': Brain,
  'integrative-health-ayush': Leaf,
  'healthy-workplace': Building2,
  'csr-philanthropy-healthcare': HandHeart,
  'ai-robotics-innovation': Cpu,
  'global-health-impact': Globe,
  'lifetime-contribution': Award,
  'health-changemaker': Star,
};

export function AwardsSection({ onNominateCategory }: AwardsSectionProps) {
  const [activeTab, setActiveTab] = useState<'categories' | 'special'>('categories');
  const activeItems = activeTab === 'categories' ? AWARD_CATEGORIES : SPECIAL_JURY_HONORS;

  return (
    <section
      id="awards"
      className="bg-[#15110D] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Visual Hero Row: Sculptural Trophy + White Brand Mark */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="max-w-[205px]">
                <img
                  src={BRAND_LOGOS.white}
                  alt="Times Network Healthverse Summit & Awards"
                  className="brand-logo-on-dark h-auto w-full object-contain"
                />
              </div>

              <p className="mt-6 text-xs font-semibold tracking-wider text-[#D6A570]">
                Honouring India&apos;s Healthcare Champions · Process Partner: EY
              </p>

              <h2 className="font-display text-balance mt-2.5 text-[clamp(2.1rem,3.6vw,3.35rem)] font-semibold leading-[1.08] text-white">
                Celebrating the pioneers transforming Indian healthcare
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80">
                Evaluated through an independent 4-stage research and Grand Jury framework in
                collaboration with <strong className="font-semibold text-white">EY</strong>.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/12 pt-6">
              <button
                type="button"
                onClick={() => onNominateCategory('')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#A7713A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#87582A]"
              >
                Submit a Nomination
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-white/70">
                10 Award Categories · 3 Special Jury Honors
              </span>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-white/12 bg-[#0D0A08] lg:col-span-6">
            <ResilientImage
              src={EDITORIAL_IMAGES.championsTrophy}
              alt="Sculptural brushed brass and dark glass Healthcare Champions award trophy"
              fallbackTitle="India's Healthcare Champions"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15110D]/85 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-4 text-xs">
              <span className="font-medium text-white/85">
                Awards Presented by Chief Guest Shri. J.P. Nadda
              </span>
              <span className="tabular-nums font-semibold text-[#D6A570]">New Delhi</span>
            </div>
          </div>
        </div>

        {/* Interactive Categories / Special Honors Grid */}
        <div className="mt-14 border-t border-white/12 pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-3xl font-semibold text-white">
              {activeTab === 'categories'
                ? 'Suggested Award Categories'
                : 'Special Jury Honors'}
            </h3>

            <div
              role="tablist"
              aria-label="Award Recognition Tiers"
              className="inline-flex rounded-lg border border-white/15 bg-white/5 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'categories'}
                onClick={() => setActiveTab('categories')}
                className={`cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                  activeTab === 'categories'
                    ? 'bg-[#A7713A] text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Award Categories (10)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'special'}
                onClick={() => setActiveTab('special')}
                className={`cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                  activeTab === 'special'
                    ? 'bg-[#A7713A] text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Special Jury Honors (3)
              </button>
            </div>
          </div>

          <div
            data-testid="awards-grid"
            className={`mt-7 grid grid-cols-1 gap-4 ${
              activeTab === 'categories' ? 'md:grid-cols-2 lg:grid-cols-2' : 'md:grid-cols-3'
            }`}
          >
            {activeItems.map((award) => {
              const Icon = AWARD_ICON_MAP[award.id] ?? Award;
              return (
                <article
                  key={award.id}
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#1E1812] p-5 transition-colors duration-150 hover:border-[#A7713A]"
                >
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#A7713A]/40 bg-[#A7713A]/15 text-[#D6A570]"
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="tabular-nums text-[11px] font-semibold text-[#D6A570]">
                        {award.index}
                      </span>
                      <h4 className="font-display mt-0.5 text-xl font-semibold leading-snug text-white">
                        {award.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                        {award.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => onNominateCategory(award.title)}
                      aria-label={`Nominate for ${award.title}`}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#D6A570] transition-colors hover:text-white"
                    >
                      Nominate
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Compact EY 4-Stage Process & Suggested Grand Jury */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/12 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#D6A570]">
              Process Partner: EY
            </p>
            <h3 className="font-display mt-1.5 text-3xl font-semibold text-white">
              4-Stage Selection Process
            </h3>
            <ol className="mt-6 space-y-4">
              {EY_SELECTION_STAGES.map((step) => (
                <li
                  key={step.stage}
                  className="flex items-start gap-4 border-b border-white/10 pb-4 last:border-b-0"
                >
                  <span className="font-display tabular-nums text-2xl font-semibold text-[#D6A570]">
                    {step.stage}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{step.title}</h4>
                    <p className="mt-0.5 text-xs text-white/75">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#D6A570]">
              Independent Authority
            </p>
            <h3 className="font-display mt-1.5 text-3xl font-semibold text-white">
              Suggested Grand Jury Panel
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GRAND_JURY_PANEL.map((member) => (
                <div
                  key={member.name}
                  className="rounded-xl border border-white/10 bg-[#1E1812] p-4"
                >
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6A570]/45 bg-[#A7713A]/20 font-display text-base font-semibold text-[#E5BC8E]"
                  >
                    {member.initials}
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white">{member.name}</h4>
                  <p className="mt-0.5 text-[11px] text-white/70">{member.role}</p>
                  <p className="mt-1 text-[11px] font-semibold text-[#D6A570]">
                    {member.organisation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
