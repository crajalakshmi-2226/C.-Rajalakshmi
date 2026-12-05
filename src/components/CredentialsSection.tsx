import { useState } from 'react';
import { Award, Calendar, Search } from 'lucide-react';
import {
  CERTIFICATIONS,
  CERTIFICATIONS_SUMMARY,
  TECHNICAL_EVENTS,
} from '../data/portfolioData';
import { useSectionInView } from '../hooks/useSectionInView';
import { filterCertifications, type CertFilter } from '../utils/portfolioFilters';
import { Reveal } from './Reveal';

const countByGroup = (group: CertFilter) =>
  group === 'All'
    ? CERTIFICATIONS.length
    : CERTIFICATIONS.filter((c) => c.group === group).length;

const CERT_FILTERS: { label: string; value: CertFilter }[] = [
  { label: `All (${countByGroup('All')})`, value: 'All' },
  { label: `Recognitions (${countByGroup('Recognitions')})`, value: 'Recognitions' },
  { label: `Microsoft (${countByGroup('Microsoft')})`, value: 'Microsoft' },
  { label: `IBM SkillsBuild (${countByGroup('IBM SkillsBuild')})`, value: 'IBM SkillsBuild' },
  { label: `HP LIFE (${countByGroup('HP LIFE')})`, value: 'HP LIFE' },
  { label: `Industry & Labs (${countByGroup('Industry & Labs')})`, value: 'Industry & Labs' },
];

export function CredentialsSection() {
  const { sectionRef, inView } = useSectionInView(0.08);
  const { sectionRef: eventsRef, inView: eventsInView } = useSectionInView<HTMLDivElement>(0.1);
  const [groupFilter, setGroupFilter] = useState<CertFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleCerts = filterCertifications(CERTIFICATIONS, groupFilter, searchQuery);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      data-inview={inView ? 'true' : 'false'}
      className="relative z-10 snap-start scroll-mt-[72px] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Certifications & Learning */}
        <div>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div
              className={
                inView
                  ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
                  : 'opacity-0 translate-y-4'
              }
            >
              <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
                06 · Certifications &amp; Learning
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {CERTIFICATIONS_SUMMARY}
              </h2>
            </div>

            <div
              style={{ animationDelay: '90ms' }}
              className={`relative w-full lg:w-72 ${
                inView
                  ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                  : 'opacity-0'
              }`}
            >
              <label htmlFor="cert-search" className="sr-only">
                Search certifications
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                id="cert-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search issuer or topic..."
                className="min-h-[42px] w-full rounded-xl border border-white/10 bg-[#0B0B10] py-2 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-purple-400/70 focus:outline-none"
              />
            </div>
          </div>

          {/* Provider Filter Tabs triggered via IntersectionObserver */}
          <div
            role="tablist"
            aria-label="Filter certifications by provider"
            className="mt-7 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B0B10] p-1.5 w-fit max-w-full"
          >
            {CERT_FILTERS.map((filter, idx) => {
              const isActive = groupFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setGroupFilter(filter.value)}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className={`${
                    inView
                      ? 'animate-[optionReveal_440ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  } min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-[0_0_16px_rgba(168,85,247,0.35)]'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {visibleCerts.length > 0 ? (
            <div
              key={`${groupFilter}-${searchQuery}`}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleCerts.map((cert, idx) => {
                const isRecognition = cert.group === 'Recognitions';
                return (
                  <Reveal
                    key={cert.id}
                    delayMs={Math.min(idx * 20, 200)}
                    className={`flex flex-col justify-between rounded-xl border bg-[#0B0B10] p-5 transition-colors duration-150 ${
                      isRecognition
                        ? 'border-fuchsia-500/35 hover:border-fuchsia-400/65'
                        : 'border-white/[0.08] hover:border-purple-500/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-purple-300">
                        <span className="font-medium">{cert.issuer}</span>
                        <Award
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isRecognition ? 'text-fuchsia-300' : 'text-zinc-500'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                        {cert.title}
                      </h3>
                      {cert.note && (
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
                          {cert.note}
                        </p>
                      )}
                    </div>

                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-zinc-400">
                      {cert.focus}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0B0B10] px-6 py-12 text-center">
              <p className="text-sm text-zinc-300">
                No certifications matched &ldquo;{searchQuery}&rdquo; in {groupFilter}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setGroupFilter('All');
                  setSearchQuery('');
                }}
                className="mt-4 min-h-[40px] rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-purple-400"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Technical Events & Participation Timeline */}
        <div
          ref={eventsRef}
          data-inview={eventsInView ? 'true' : 'false'}
          className="mt-20 border-t border-white/[0.08] pt-16"
        >
          <div
            className={`flex flex-col gap-3 md:flex-row md:items-end md:justify-between ${
              eventsInView
                ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
                : 'opacity-0 translate-y-4'
            }`}
          >
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
                07 · Technical Events &amp; Participation
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Hackathons &amp; Symposiums
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
              <Calendar className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              <span>Active Competitive &amp; Collaborative Participation</span>
            </span>
          </div>

          <ol className="relative mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {TECHNICAL_EVENTS.map((ev, idx) => (
              <li key={ev.id}>
                <Reveal
                  delayMs={idx * 40}
                  className="flex h-full items-start gap-4 rounded-xl border border-white/[0.08] bg-[#0B0B10] p-5 transition-colors hover:border-purple-500/35"
                >
                  <span className="font-mono text-sm font-semibold text-purple-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="text-xs text-zinc-400">{ev.category}</div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-300">{ev.venue}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
