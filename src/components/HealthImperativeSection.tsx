import { INDIA_HEALTH_STATS, SUMMIT_OBJECTIVES } from '../data/summitData';
import { ResilientImage } from './ResilientImage';

export function HealthImperativeSection() {
  return (
    <section
      id="vision"
      className="border-b border-[#E4DACD] bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Crisp Editorial Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#87582A]">
              Why Now · India&apos;s Health Picture
            </p>
            <h2 className="font-display text-balance mt-2.5 text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.08] text-[#18130E]">
              A societal shift that demands action beyond treatment
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#594D42]">
            Nutrition, early intervention, and everyday habits are now India&apos;s strongest levers
            for long-term national growth.
          </p>
        </div>

        {/* 3 Full-Bleed Photo-Led Statistic Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INDIA_HEALTH_STATS.map((stat) => (
            <article
              key={stat.id}
              className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-xl bg-[#15110D]"
            >
              <ResilientImage
                src={stat.image}
                alt={stat.imageAlt}
                fallbackTitle={stat.headline}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#15110D]/95 via-[#15110D]/45 to-transparent"
              />

              <div className="relative p-6 sm:p-7">
                <p className="font-display tabular-nums text-5xl font-semibold leading-none text-[#D6A570]">
                  {stat.figure}
                </p>
                <h3 className="mt-3 font-sans text-base font-semibold text-white">
                  {stat.headline}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                  {stat.detail}
                </p>
                <p className="mt-3 text-[11px] font-medium text-[#D6A570]/90">
                  Source: {stat.source}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Compact 5-Objective Strip */}
        <div className="mt-14 border-t border-[#E4DACD] pt-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {SUMMIT_OBJECTIVES.map((obj) => (
              <div key={obj.index}>
                <span className="font-display tabular-nums text-2xl font-semibold text-[#A7713A]">
                  {obj.index}.
                </span>
                <h3 className="mt-1.5 font-sans text-sm font-semibold text-[#18130E]">
                  {obj.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#594D42]">
                  {obj.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
