import { useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import {
  EDITORIAL_IMAGES,
  FEATURED_ADDRESSES,
  OTHER_SUGGESTED_SPEAKERS,
  TENTATIVE_AGENDA,
} from '../data/summitData';
import {
  filterAgendaSessions,
  type AgendaFormatFilter,
} from '../utils/summitLogic';
import { ResilientImage } from './ResilientImage';

const FORMAT_FILTERS: { label: string; value: AgendaFormatFilter }[] = [
  { label: 'All Sessions', value: 'All' },
  { label: 'Keynote & Special', value: 'Keynote & Special' },
  { label: 'Fireside Chat', value: 'Fireside Chat' },
  { label: 'Panel Discussion', value: 'Panel Discussion' },
];

export function AgendaSpeakersSection() {
  const [formatFilter, setFormatFilter] = useState<AgendaFormatFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSessions = useMemo(
    () => filterAgendaSessions(TENTATIVE_AGENDA, formatFilter, searchQuery),
    [formatFilter, searchQuery]
  );

  const resetFilters = () => {
    setFormatFilter('All');
    setSearchQuery('');
  };

  return (
    <section
      id="agenda"
      className="border-b border-[#E4DACD] bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#87582A]">
              Summit Stage · New Delhi · Tentative Agenda (Suggested)
            </p>
            <h2 className="font-display text-balance mt-2.5 text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.08] text-[#18130E]">
              Keynotes, Panels &amp; Distinguished Voices
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#594D42] sm:text-sm">
            11 curated dialogues across cabinet leadership, clinical pioneers, AI architects, and
            wellness advocates.
          </p>
        </div>

        {/* Cinematic Mainstage Banner Featuring Chief Guest & Keynote */}
        <div className="relative mt-10 overflow-hidden rounded-xl bg-[#15110D]">
          <ResilientImage
            src={EDITORIAL_IMAGES.summitStage}
            alt="National leadership summit mainstage fireside conversation in New Delhi"
            fallbackTitle="Healthverse Mainstage — New Delhi"
            className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[360px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#15110D] via-[#15110D]/60 to-[#15110D]/20"
          />

          <div className="relative -mt-20 grid grid-cols-1 gap-5 px-5 pb-6 sm:px-8 sm:pb-8 lg:grid-cols-2">
            {FEATURED_ADDRESSES.map((address) => (
              <article
                key={address.id}
                className="rounded-xl border border-white/15 bg-[#15110D]/85 p-6 text-white backdrop-blur-md"
              >
                <p className="text-[11px] font-semibold tracking-wider text-[#D6A570]">
                  {address.sessionType}
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-semibold leading-snug text-white">
                  {address.title}
                </h3>

                <div className="mt-4 flex items-center gap-3.5 border-y border-white/12 py-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D6A570]/50 bg-[#A7713A]/25 font-display text-base font-semibold text-[#E5BC8E]"
                  >
                    {address.id === 'jp-nadda' ? 'JN' : 'RG'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{address.speakerName}</p>
                    <p className="text-xs text-white/75">{address.speakerRole}</p>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-white/80">
                  {address.highlights.map((item, i) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-[#D6A570]">·</span>
                      )}
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Streamlined Filterable Tentative Agenda */}
        <div className="mt-12">
          <div className="flex flex-col gap-4 border-b border-[#E4DACD] pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter agenda by session format"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EFE8DF] p-1"
            >
              {FORMAT_FILTERS.map((f) => {
                const active = formatFilter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setFormatFilter(f.value)}
                    aria-pressed={active}
                    className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? 'bg-[#15110D] text-white'
                        : 'text-[#3D3329] hover:bg-white/80 hover:text-[#18130E]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <label htmlFor="agenda-search" className="sr-only">
                  Search sessions or speakers
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6B5C]"
                  aria-hidden="true"
                />
                <input
                  id="agenda-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search speaker or topic..."
                  className="w-full rounded-md border border-[#DCD0C1] bg-white py-2 pl-9 pr-3 text-xs text-[#18130E] placeholder:text-[#8A7B6B] focus:border-[#A7713A] sm:w-60"
                />
              </div>
              <p
                data-testid="agenda-count"
                className="tabular-nums whitespace-nowrap text-xs font-semibold text-[#594D42]"
              >
                Showing {filteredSessions.length} of {TENTATIVE_AGENDA.length} sessions
              </p>
            </div>
          </div>

          {filteredSessions.length === 0 ? (
            <div className="mt-6 rounded-xl border border-[#E4DACD] bg-white px-6 py-10 text-center">
              <p className="font-display text-2xl font-semibold text-[#18130E]">
                No matching sessions found
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#A7713A] px-4 py-2 text-xs font-semibold text-[#87582A] transition-colors hover:bg-[#A7713A] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Agenda Filters
              </button>
            </div>
          ) : (
            <div
              data-testid="agenda-list"
              className="mt-4 divide-y divide-[#E4DACD] overflow-hidden rounded-xl border border-[#E4DACD] bg-white"
            >
              {filteredSessions.map((session, idx) => (
                <article
                  key={session.id}
                  className="grid grid-cols-1 gap-3 px-5 py-4 transition-colors duration-150 hover:bg-[#FAF8F5] sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-6"
                >
                  <div className="flex items-center gap-2.5 text-xs lg:col-span-3">
                    <span className="tabular-nums font-bold text-[#A7713A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="text-[#C8B9A6]">·</span>
                    <span className="font-semibold text-[#18130E]">{session.format}</span>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#18130E]">
                      {session.theme}
                    </h3>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#594D42]">
                      {session.speakers.map((speaker, sIdx) => (
                        <span key={speaker.name}>
                          {sIdx > 0 && (
                            <span aria-hidden="true" className="mr-3 text-[#C8B9A6]">/</span>
                          )}
                          <strong className="font-semibold text-[#18130E]">{speaker.name}</strong>{' '}
                          <span className="text-[#6F6052]">({speaker.role})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Visual Portrait-Frame Suggested Speakers Grid */}
        <div className="mt-14 border-t border-[#E4DACD] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#87582A]">
                Other Suggested Speakers
              </p>
              <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#18130E]">
                Voices Across India&apos;s Health Ecosystem
              </h3>
            </div>
            <p className="text-xs text-[#594D42]">
              Official speaker portraits ready for drop-in replacement
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {OTHER_SUGGESTED_SPEAKERS.map((speaker) => (
              <div
                key={speaker.name}
                className="group overflow-hidden rounded-xl border border-[#E4DACD] bg-white transition-colors duration-150 hover:border-[#A7713A]"
              >
                {/* Architectural Portrait Asset Slot */}
                <div
                  aria-hidden="true"
                  className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-[#2A2017] via-[#1C1610] to-[#14100C]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D6A570]/45 bg-[#A7713A]/20 font-display text-xl font-semibold text-[#E5BC8E] transition-transform duration-200 group-hover:scale-105">
                    {speaker.initials}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-xs font-bold leading-snug text-[#18130E] sm:text-sm">
                    {speaker.name}
                  </h4>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#594D42]">{speaker.role}</p>
                  <p className="mt-1.5 text-[11px] font-semibold text-[#87582A]">
                    {speaker.organisation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
