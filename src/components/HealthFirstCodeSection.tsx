import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_LOGOS, HEALTH_FIRST_CHAPTERS } from '../data/summitData';
import { getChapterProgress } from '../utils/summitLogic';
import { ResilientImage } from './ResilientImage';

export function HealthFirstCodeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChapter = HEALTH_FIRST_CHAPTERS[activeIndex];
  const progressPct = getChapterProgress(activeIndex, HEALTH_FIRST_CHAPTERS.length);

  return (
    <section
      id="health-code"
      className="border-b border-[#E4DACD] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Crisp Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#87582A]">
              5 Imperatives · 5 Chapters · 1 Citizen Code
            </p>
            <h2 className="font-display text-balance mt-2.5 text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.08] text-[#18130E]">
              Building India&apos;s Health First Code
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#594D42] sm:text-sm">
            Every chapter answers one question: <em>&ldquo;What must India put first to become a healthier nation?&rdquo;</em>
          </p>
        </div>

        {/* Image-First Interactive 2-Column Chapter Showcase */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Dynamic High-Res Photography Frame */}
          <div
            role="tabpanel"
            id={`chapter-panel-${activeChapter.id}`}
            aria-labelledby={`chapter-tab-${activeChapter.id}`}
            className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-xl bg-[#15110D] sm:min-h-[440px] lg:col-span-7"
          >
            <ResilientImage
              key={activeChapter.id}
              src={activeChapter.image}
              alt={activeChapter.imageAlt}
              fallbackTitle={activeChapter.imperative}
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#15110D]/95 via-[#15110D]/40 to-transparent"
            />

            <div className="relative p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#D6A570]">
                <span className="tabular-nums">
                  {activeChapter.number === 'Finale'
                    ? 'FINALE'
                    : `CHAPTER ${activeChapter.number}`}
                </span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>{activeChapter.actionTitle}</span>
              </div>

              <h3 className="font-display mt-2 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                {activeChapter.imperative} — {activeChapter.focusArea}
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85">
                {activeChapter.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                <p className="text-xs text-[#E5BC8E]">
                  <span className="font-semibold text-white">Code Principle: </span>
                  {activeChapter.codeContribution}
                </p>
                <a
                  href="#agenda"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#D6A570] transition-colors hover:text-white"
                >
                  View Session
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Chapter Rail + Progress */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div
                aria-hidden="true"
                className="mb-4 h-[3px] w-full overflow-hidden rounded-full bg-[#ECE4DA]"
              >
                <div
                  className="h-full origin-left bg-[#A7713A]"
                  style={{ transform: `scaleX(${progressPct / 100})` }}
                />
              </div>

              <div
                role="tablist"
                aria-label="Health First Code Chapters"
                className="flex flex-col gap-2"
              >
                {HEALTH_FIRST_CHAPTERS.map((chapter, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      id={`chapter-tab-${chapter.id}`}
                      aria-selected={isSelected}
                      aria-controls={`chapter-panel-${chapter.id}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex cursor-pointer items-center justify-between gap-4 rounded-lg border px-4 py-3.5 text-left ${
                        isSelected
                          ? 'border-[#A7713A] bg-[#87582A] text-white shadow-sm'
                          : 'border-[#E4DACD] bg-[#FAF8F5] text-[#18130E] hover:border-[#A7713A]/70 hover:bg-[#F3ECE2]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`font-display tabular-nums w-11 shrink-0 text-base font-semibold ${
                            isSelected ? 'text-[#F6DFC4]' : 'text-[#A7713A]'
                          }`}
                        >
                          {chapter.number}
                        </span>
                        <div>
                          <span className="block text-sm font-semibold leading-tight">
                            {chapter.imperative}
                          </span>
                          <span
                            className={`mt-0.5 block text-[11px] ${
                              isSelected ? 'text-white/90' : 'text-[#594D42]'
                            }`}
                          >
                            {chapter.actionTitle}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? 'text-[#F6DFC4]' : 'text-[#87582A]'
                        }`}
                      >
                        {chapter.verb}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Minimalist Monochrome Black Charter Bar */}
            <div className="mt-5 flex items-center justify-between gap-4 rounded-lg border border-[#E4DACD] bg-[#FAF8F5] px-4 py-3">
              <img
                src={BRAND_LOGOS.black}
                alt="Times Network Healthverse Monochrome Charter Mark"
                className="brand-logo-mono h-9 w-auto shrink-0 object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % HEALTH_FIRST_CHAPTERS.length)
                }
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#87582A] hover:text-[#18130E]"
              >
                Next Chapter ({activeIndex + 1}/{HEALTH_FIRST_CHAPTERS.length})
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
