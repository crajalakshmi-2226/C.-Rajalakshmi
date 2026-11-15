import { useState } from 'react';
import { Brain, Code2, Cpu, Database, Layers } from 'lucide-react';
import { SKILL_GROUPS, type SkillCategoryId } from '../data/portfolioData';
import { useSectionInView } from '../hooks/useSectionInView';
import { filterSkillGroups, type SkillFilter } from '../utils/portfolioFilters';
import { Reveal } from './Reveal';

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Brain> = {
  'Artificial Intelligence': Brain,
  'Machine Learning': Cpu,
  'Data Science': Database,
  Programming: Code2,
  'Web Development & Tools': Layers,
};

const SKILL_FILTERS: SkillFilter[] = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Programming',
  'Web Development & Tools',
];

export function SkillsSection() {
  const { sectionRef, inView } = useSectionInView(0.1);
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');
  const visibleGroups = filterSkillGroups(SKILL_GROUPS, activeFilter);

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-inview={inView ? 'true' : 'false'}
      className="relative z-10 snap-start scroll-mt-[72px] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div
            className={
              inView
                ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
                : 'opacity-0 translate-y-4'
            }
          >
            <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
              04 · Technical Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Core Capabilities &amp; Stack
            </h2>
          </div>

          {/* Interactive Category Filter Buttons triggered via IntersectionObserver */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B0B10] p-1.5"
          >
            {SKILL_FILTERS.map((category, idx) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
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
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={activeFilter}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.category];
            return (
              <Reveal
                key={group.category}
                delayMs={idx * 50}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B10] p-6 transition-colors duration-200 hover:border-purple-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {group.category}
                    </h3>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#12121A] text-purple-400 transition-colors group-hover:border-purple-500/40 group-hover:text-fuchsia-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {group.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between text-sm text-zinc-200"
                    >
                      <span className="font-medium">{skill}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-8 overflow-hidden rounded-full bg-white/10"
                      >
                        <span className="block h-full w-full origin-left scale-x-75 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400 transition-transform duration-200 group-hover:scale-x-100" />
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
