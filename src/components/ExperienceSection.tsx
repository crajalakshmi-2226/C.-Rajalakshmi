import { useEffect, useRef, useState } from 'react';
import { Award, Briefcase, CheckCircle2, Layers } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { useSectionInView } from '../hooks/useSectionInView';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  const { sectionRef, inView } = useSectionInView(0.12);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [barVisible, setBarVisible] = useState(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setBarVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      data-inview={inView ? 'true' : 'false'}
      className="relative z-10 snap-start scroll-mt-[72px] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`flex flex-col gap-3 md:flex-row md:items-end md:justify-between ${
            inView
              ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
              : 'opacity-0 translate-y-4'
          }`}
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
              03 · Experience
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Industry Training &amp; Client Work
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Hands-on AI internship experience and independent full-stack client project delivery.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {EXPERIENCE.map((exp) => (
            <Reveal key={exp.id}>
              <article className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B10] p-7 md:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/10 blur-3xl"
                />

                <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-2 font-medium text-purple-300">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{exp.organization}</span>
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{exp.period}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {exp.role}
                    </h3>

                    {exp.summary && (
                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
                        {exp.summary}
                      </p>
                    )}

                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="mt-4 max-w-2xl space-y-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Right Highlight Card: Performance Evaluation OR Client Delivery & Tech Stack */}
                  {exp.scoreNumeric !== undefined && exp.overallScore ? (
                    <div ref={barRef} className="lg:col-span-5">
                      <div className="rounded-xl border border-purple-500/25 bg-[#101018] p-6">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-purple-300 uppercase">
                            <Award className="h-4 w-4" aria-hidden="true" />
                            <span>Performance Evaluation</span>
                          </span>
                          <span className="font-mono text-sm font-semibold text-fuchsia-300">
                            Grade {exp.grade}
                          </span>
                        </div>

                        <div className="mt-4 flex items-baseline justify-between gap-4">
                          <span className="font-display text-4xl font-bold tracking-tight text-white tabular-nums">
                            {exp.overallScore}
                          </span>
                          <span className="text-sm font-medium text-zinc-300">
                            {exp.distinction}
                          </span>
                        </div>

                        <div
                          role="progressbar"
                          aria-label="Internship Overall Score"
                          aria-valuenow={exp.scoreNumeric}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10"
                        >
                          <div
                            style={{
                              transform: `scaleX(${barVisible ? exp.scoreNumeric / 100 : 0})`,
                            }}
                            className="h-full origin-left rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 transition-transform duration-1000 ease-out"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="lg:col-span-5">
                      <div className="rounded-xl border border-fuchsia-500/25 bg-[#101018] p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-purple-300 uppercase">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>{exp.deliveryLabel ?? 'Client Delivery'}</span>
                          </span>
                          {exp.deliveryStatus && (
                            <span className="font-mono text-xs font-semibold text-fuchsia-300">
                              {exp.deliveryStatus}
                            </span>
                          )}
                        </div>

                        {exp.deliveryHighlight && (
                          <p className="mt-3 font-display text-xl font-bold tracking-tight text-white">
                            {exp.deliveryHighlight}
                          </p>
                        )}

                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="mt-5 border-t border-white/[0.08] pt-4">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-wider text-zinc-400 uppercase">
                              <Layers className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                              <span>Technologies</span>
                            </span>
                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-zinc-100">
                              {exp.technologies.map((tech, idx) => (
                                <span key={tech} className="inline-flex items-center gap-3">
                                  {idx > 0 && (
                                    <span aria-hidden="true" className="text-purple-500/70">
                                      ·
                                    </span>
                                  )}
                                  <span>{tech}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
