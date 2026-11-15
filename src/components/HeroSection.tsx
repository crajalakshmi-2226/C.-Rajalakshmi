import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Download, Github, Linkedin } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolioData';
import { useSectionInView } from '../hooks/useSectionInView';

export function HeroSection() {
  const { sectionRef, inView } = useSectionInView(0.08);
  const [downloaded, setDownloaded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const detailsVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = detailsVideoRef.current;
    if (!video || videoFailed) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.playbackRate = 0.72;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore browser autoplay policy interruptions silently; muted + playsInline satisfies standard policies
      });
    }
  }, [videoFailed]);

  const handleDownloadResume = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      data-inview={inView ? 'true' : 'false'}
      className="relative z-10 snap-start scroll-mt-[72px] pt-10 pb-14 md:pt-14 md:pb-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hero Column — Name first, followed by profile details */}
          <div
            className={`flex flex-col justify-between lg:col-span-7 ${
              inView
                ? 'animate-[fadeUp_500ms_cubic-bezier(0.16,1,0.3,1)_both]'
                : 'opacity-0 translate-y-4'
            }`}
          >
            <div>
              {/* Primary stylish name lockup comes first */}
              <p className="font-display text-[clamp(2.55rem,5.2vw,4.35rem)] leading-[1.02] font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-white via-zinc-100 to-purple-200 bg-clip-text text-transparent">
                  {PROFILE.name}
                </span>
              </p>

              {/* Profile details placed cleanly after Name */}
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-purple-300">
                <span>{PROFILE.eyebrow}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span className="text-zinc-300">{PROFILE.location}</span>
              </div>

              <p className="mt-2.5 text-sm font-medium text-zinc-400">
                {PROFILE.roles.join(' · ')}
              </p>

              <h1 className="mt-6 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-white">
                Building Intelligence.{' '}
                <span className="bg-gradient-to-r from-purple-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Creating Impact.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PROFILE.supportingText}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-6">
              {/* Action Row with IntersectionObserver optionReveal */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  style={{ animationDelay: '120ms' }}
                  className={`${
                    inView
                      ? 'animate-[optionReveal_480ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  } inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400`}
                >
                  <span>View My Projects</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download="C_Rajalakshmi_Resume.pdf"
                  data-testid="download-resume-link"
                  onClick={handleDownloadResume}
                  style={{ animationDelay: '210ms' }}
                  className={`${
                    inView
                      ? 'animate-[optionReveal_480ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  } inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0E0E14]/90 px-5 py-2.5 text-sm font-semibold text-zinc-100 whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-purple-400/60 hover:bg-[#15151F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400`}
                >
                  {downloaded ? (
                    <>
                      <Check className="h-4 w-4 text-purple-300" aria-hidden="true" />
                      <span>Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 text-purple-300" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </a>
              </div>

              {/* Bold, Tactile Social Links & Scroll Cue */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="C. Rajalakshmi on GitHub"
                    style={{ animationDelay: '290ms' }}
                    className={`group ${
                      inView
                        ? 'animate-[optionReveal_480ms_cubic-bezier(0.16,1,0.3,1)_both]'
                        : 'opacity-0'
                    } inline-flex min-h-[50px] items-center gap-3 rounded-xl border border-purple-500/40 bg-gradient-to-br from-[#13111C]/95 to-[#0A0A0F]/95 px-5 py-2.5 text-base font-bold tracking-tight text-white shadow-[0_0_24px_-8px_rgba(168,85,247,0.5)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/85 hover:shadow-[0_0_30px_-4px_rgba(192,132,252,0.72)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/35 bg-purple-500/20 text-purple-200 transition-colors group-hover:bg-purple-500/35 group-hover:text-white">
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display">GitHub</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-purple-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="C. Rajalakshmi on LinkedIn"
                    style={{ animationDelay: '360ms' }}
                    className={`group ${
                      inView
                        ? 'animate-[optionReveal_480ms_cubic-bezier(0.16,1,0.3,1)_both]'
                        : 'opacity-0'
                    } inline-flex min-h-[50px] items-center gap-3 rounded-xl border border-fuchsia-500/40 bg-gradient-to-br from-[#16101E]/95 to-[#0A0A0F]/95 px-5 py-2.5 text-base font-bold tracking-tight text-white shadow-[0_0_24px_-8px_rgba(217,70,239,0.5)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-fuchsia-400/85 hover:shadow-[0_0_30px_-4px_rgba(232,121,249,0.72)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-fuchsia-400/35 bg-fuchsia-500/20 text-fuchsia-200 transition-colors group-hover:bg-fuchsia-500/35 group-hover:text-white">
                      <Linkedin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display">LinkedIn</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-fuchsia-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <a
                  href="#about"
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-zinc-400 transition-colors hover:text-purple-300"
                >
                  <span>Scroll to explore</span>
                  <span className="inline-block animate-bounce">
                    <ArrowDown className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Details Box — 3-second looping mother-daughter story video in its background */}
          <div
            className={`lg:col-span-5 flex ${
              inView
                ? 'animate-[fadeUp_550ms_80ms_cubic-bezier(0.16,1,0.3,1)_both]'
                : 'opacity-0 translate-y-4'
            }`}
          >
            <div
              data-testid="hero-details-box"
              className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black p-7 shadow-[0_0_60px_-20px_rgba(168,85,247,0.38)] lg:min-h-[440px]"
            >
              {/* Scoped 3-second looping background animation video inside details box only */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl bg-black"
              >
                {!videoFailed && (
                  <video
                    ref={detailsVideoRef}
                    data-testid="details-story-video"
                    src="/assets/mother-daughter-story.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onLoadedMetadata={(e) => {
                      e.currentTarget.playbackRate = 0.72;
                    }}
                    onError={() => setVideoFailed(true)}
                    className="h-full w-full object-cover opacity-85"
                  />
                )}
                <div className="absolute inset-0 bg-black/45" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80" />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-55"
              >
                <svg
                  viewBox="0 0 360 360"
                  className="h-[310px] w-[310px] sm:h-[340px] sm:w-[340px]"
                  fill="none"
                >
                  <defs>
                    <radialGradient id="heroOrbGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.22" />
                      <stop offset="60%" stopColor="#d946ef" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#0b0b10" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="180" cy="180" r="150" fill="url(#heroOrbGlow)" />
                  <circle
                    cx="180"
                    cy="180"
                    r="138"
                    stroke="rgba(168,85,247,0.22)"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="104"
                    stroke="rgba(217,70,239,0.26)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="68"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />
                  <path
                    d="M180 32 L180 328 M32 180 L328 180"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                  <circle cx="180" cy="76" r="3" fill="#c084fc" />
                  <circle cx="284" cy="180" r="3" fill="#e879f9" />
                  <circle cx="112" cy="248" r="2.5" fill="#f4f4f5" />
                </svg>
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs text-zinc-300">
                <span>AI &amp; Data Science</span>
              </div>

              <div className="relative z-10 my-10 flex flex-col items-center text-center">
                <span className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] sm:text-5xl">
                  C. Rajalakshmi
                </span>
                <p className="mt-3 max-w-xs text-sm text-zinc-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  Generative AI · Agentic Systems · Responsible Machine Learning
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/[0.12] pt-4 text-xs text-zinc-200">
                <span>Thamirabharani Engineering College</span>
                <span className="font-mono text-purple-300">B.Tech AI &amp; DS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Metrics Row Below Split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                {metric.value}
              </span>
              <span className="text-xs font-medium text-zinc-400 sm:text-sm">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
