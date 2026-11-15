import { GraduationCap } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { useSectionInView } from '../hooks/useSectionInView';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

const MARQUEE_ITEMS = [
  'Artificial Intelligence',
  'Generative AI',
  'Agentic AI',
  'Machine Learning',
  'Responsible AI',
  'Data Science',
  'Full-Stack Engineering',
];

export function AboutEducationSection() {
  const { sectionRef, inView } = useSectionInView(0.1);
  return (
    <>
      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="relative z-10 overflow-hidden bg-[#08080C]/75 py-3.5 backdrop-blur-sm"
      >
        <div className="flex w-max animate-[marquee_34s_linear_infinite] items-center gap-8 whitespace-nowrap text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-purple-500/60">·</span>
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      <SectionDivider />

      {/* About Me & Education Timeline */}
      <section
        ref={sectionRef}
        id="about"
        data-inview={inView ? 'true' : 'false'}
        className="relative z-10 snap-start scroll-mt-[72px] py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
            {/* About Me Column */}
            <div
              className={`lg:col-span-5 ${
                inView
                  ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
                01 · About Me
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Engineering practical AI for everyday problems.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                <div
                  style={{ animationDelay: '120ms' }}
                  className={
                    inView
                      ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  }
                >
                  <span className="block text-xs font-medium text-zinc-500 uppercase">
                    Institution
                  </span>
                  <span className="mt-1 block text-sm font-medium text-zinc-100">
                    Thamirabharani Engineering College
                  </span>
                </div>
                <div
                  style={{ animationDelay: '190ms' }}
                  className={
                    inView
                      ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  }
                >
                  <span className="block text-xs font-medium text-zinc-500 uppercase">
                    Based In
                  </span>
                  <span className="mt-1 block text-sm font-medium text-zinc-100">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Education Animated Timeline Column */}
            <Reveal delayMs={80} className="lg:col-span-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
                    02 · Education
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                    Academic Foundation
                  </h3>
                </div>
                <GraduationCap className="h-6 w-6 text-purple-400/80" aria-hidden="true" />
              </div>

              <ol className="relative mt-8 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-white/10">
                {EDUCATION.map((item, idx) => (
                  <li key={item.id} className="relative pl-10">
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-purple-500/40 bg-[#0B0B10]"
                    >
                      <span className="h-2 w-2 rounded-full bg-purple-400" />
                    </span>
                    <Reveal delayMs={idx * 70} direction="right">

                      <div className="rounded-xl border border-white/[0.08] bg-[#0B0B10] p-6 transition-colors duration-200 hover:border-purple-500/35">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-lg font-semibold text-white">
                            {item.degree}
                          </h4>
                          <span className="font-mono text-sm font-semibold text-purple-300 tabular-nums">
                            {item.scoreLabel}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm text-zinc-300">{item.institution}</p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                          <span>{item.periodOrStage}</span>
                          {item.highlights.map((highlight) => (
                            <span key={highlight} className="inline-flex items-center gap-3">
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span>{highlight}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
