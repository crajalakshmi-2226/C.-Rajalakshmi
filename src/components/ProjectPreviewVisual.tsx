import type { ProjectPreviewKind } from '../data/portfolioData';

interface ProjectPreviewVisualProps {
  kind: ProjectPreviewKind;
  title: string;
}

export function ProjectPreviewVisual({ kind, title }: ProjectPreviewVisualProps) {
  return (
    <div
      aria-label={`${title} interface preview`}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#07070B] p-4 select-none"
    >
      {/* Subtle studio top window bar */}
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2 text-[11px] font-mono text-zinc-500">
        <span className="truncate text-zinc-300">{title}</span>
        <span>UI Preview</span>
      </div>

      {kind === 'careai' && (
        <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3">
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3">
            <div className="text-[11px] font-medium text-purple-300">Daily Wellness</div>
            <div className="space-y-2 text-[11px]">
              <div className="flex justify-between text-zinc-300">
                <span>Sleep</span>
                <span className="font-mono text-purple-300">7h 45m</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-purple-500" />
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>Hydration</span>
                <span className="font-mono text-fuchsia-300">2.4 L</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-fuchsia-500" />
              </div>
            </div>
            <div className="text-[10px] text-zinc-500">Mood · Balanced</div>
          </div>
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3">
            <div className="space-y-2 text-[11px]">
              <div className="rounded-md bg-white/[0.04] p-2 text-zinc-300">
                Logged 35 min walk &amp; balanced lunch.
              </div>
              <div className="rounded-md border border-purple-500/25 bg-purple-500/10 p-2 text-purple-100">
                Insight: Evening hydration reminder scheduled for 7:00 PM.
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <span>Chat + Form Input</span>
              <span className="text-purple-300">Progress Ready</span>
            </div>
          </div>
        </div>
      )}

      {kind === 'hologramicar' && (
        <div className="relative flex h-[calc(100%-2.25rem)] flex-col justify-between overflow-hidden rounded-lg border border-purple-500/25 bg-[#080812] p-3">
          <svg
            viewBox="0 0 360 150"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="holoGrid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#d946ef" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <line x1="20" y1="135" x2="145" y2="35" stroke="url(#holoGrid)" strokeWidth="1.5" />
            <line x1="340" y1="135" x2="215" y2="35" stroke="url(#holoGrid)" strokeWidth="1.5" />
            <line x1="180" y1="135" x2="180" y2="35" stroke="#a855f7" strokeDasharray="6 6" strokeWidth="1.5" />
            {[50, 72, 96, 122].map((y) => (
              <line key={y} x1="40" y1={y} x2="320" y2={y} stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
            ))}
            <polygon points="150,118 210,118 196,92 164,92" fill="none" stroke="#e879f9" strokeWidth="1.8" />
            <circle cx="62" cy="48" r="22" fill="none" stroke="#a855f7" strokeOpacity="0.6" strokeWidth="1.5" />
            <text x="62" y="52" textAnchor="middle" fill="#f5d0fe" fontSize="11" fontFamily="monospace">
              3D HUD
            </text>
          </svg>
          <div className="flex items-center justify-between text-[10px] font-mono text-purple-200">
            <span>Hologram Cockpit</span>
            <span>Interactive Steering</span>
          </div>
        </div>
      )}

      {kind === 'saferoute' && (
        <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3">
          <div className="col-span-8 relative overflow-hidden rounded-lg border border-white/[0.07] bg-[#0B0E15] p-2">
            <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
              <path d="M15,30 H245 M15,75 H245 M15,115 H245 M65,10 V130 M155,10 V130 M215,10 V130" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1" />
              <path d="M30,110 L65,110 L65,75 L155,75 L155,35 L230,35" fill="none" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="30" cy="110" r="5" fill="#d946ef" />
              <circle cx="230" cy="35" r="5" fill="#c084fc" />
            </svg>
          </div>
          <div className="col-span-4 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3 text-[11px]">
            <span className="font-medium text-purple-300">Accessible Path</span>
            <div className="space-y-1.5 text-[10px] text-zinc-300">
              <div>Step-Free Curb</div>
              <div>Even Surface</div>
              <div>AI Context Ready</div>
            </div>
            <span className="font-mono text-[10px] text-zinc-400">Inclusive Map</span>
          </div>
        </div>
      )}

      {kind === 'arogyakaval' && (
        <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3">
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-white">Tamil / English</span>
              <span className="font-mono text-purple-300">Bilingual</span>
            </div>
            <div className="rounded-md bg-white/[0.04] p-2 text-[11px] text-zinc-300">
              Weather-aware advisory &amp; symptom guidance
            </div>
            <div className="text-[10px] text-zinc-400">Care Companion</div>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-fuchsia-500/30 bg-fuchsia-950/20 p-3">
            <span className="text-[11px] font-semibold text-fuchsia-200">Family SOS</span>
            <div className="rounded-md border border-fuchsia-400/30 bg-fuchsia-500/15 py-2 text-center text-[11px] font-semibold text-white">
              Emergency Call
            </div>
            <span className="text-[10px] text-zinc-400">Primary Contacts</span>
          </div>
        </div>
      )}

      {kind === 'gatekeepershield' && (
        <div className="flex h-[calc(100%-2.25rem)] flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-zinc-200">Vacancy Evidence Review</span>
            <span className="font-mono text-xs font-semibold text-fuchsia-300">Risk Signals</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="rounded-md border border-white/10 bg-white/[0.03] p-2 text-zinc-300">
              Fee Requests
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.03] p-2 text-zinc-300">
              Domain Check
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.03] p-2 text-zinc-300">
              Ethical AI Notes
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
            <span>Evidence-Based Scoring</span>
            <span className="text-purple-300">Recommendations</span>
          </div>
        </div>
      )}

      {kind === 'job-analyzer' && (
        <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3">
          <div className="col-span-5 flex flex-col items-center justify-center rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3 text-center">
            <span className="font-display text-2xl font-bold text-purple-300 tabular-nums">
              Match
            </span>
            <span className="mt-1 text-[10px] text-zinc-400">
              Skills vs Job Spec
            </span>
          </div>
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3 text-[11px]">
            <div className="text-zinc-200">Skill Gap &amp; Prep Plan</div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-5/6 rounded-full bg-purple-500" />
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-fuchsia-500" />
              </div>
            </div>
            <div className="text-[10px] text-zinc-400">Interview Prep Guide</div>
          </div>
        </div>
      )}

      {kind === 'life-ve-buddy' && (
        <div className="flex h-[calc(100%-2.25rem)] flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-purple-300">Student Routine Planner</span>
            <span className="font-mono text-zinc-400">Automated</span>
          </div>
          <div className="space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between rounded bg-white/[0.04] px-2.5 py-1.5 text-zinc-200">
              <span>08:30 · Study Block</span>
              <span className="font-mono text-[10px] text-purple-300">Scheduled</span>
            </div>
            <div className="flex items-center justify-between rounded bg-white/[0.04] px-2.5 py-1.5 text-zinc-200">
              <span>18:00 · Wellness Reminder</span>
              <span className="font-mono text-[10px] text-fuchsia-300">Active</span>
            </div>
          </div>
          <div className="text-[10px] text-zinc-500">Day-to-Day Routine Support</div>
        </div>
      )}

      {kind === 'affordable-wear' && (
        <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3">
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-purple-300">Storefront Catalog</span>
              <span className="font-mono text-[10px] text-zinc-400">Client Live</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="rounded-md border border-white/[0.06] bg-white/[0.03] p-2">
                <div className="h-6 rounded bg-gradient-to-br from-purple-500/25 to-fuchsia-500/15" />
                <div className="mt-1.5 font-medium text-zinc-200">Casual Wear</div>
                <div className="font-mono text-[9px] text-purple-300">In Stock · Cart</div>
              </div>
              <div className="rounded-md border border-white/[0.06] bg-white/[0.03] p-2">
                <div className="h-6 rounded bg-gradient-to-br from-fuchsia-500/25 to-purple-500/15" />
                <div className="mt-1.5 font-medium text-zinc-200">Daily Essentials</div>
                <div className="font-mono text-[9px] text-fuchsia-300">Quick Add</div>
              </div>
            </div>
            <div className="text-[10px] text-zinc-500">Product Browsing &amp; Cart</div>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-purple-500/25 bg-[#0A0A14] p-3 text-[10px]">
            <span className="font-medium text-white">Checkout Flow</span>
            <div className="space-y-1.5">
              <div className="rounded bg-purple-500/15 px-2 py-1 text-purple-200">
                UPI Payment Ready
              </div>
              <div className="rounded bg-white/[0.04] px-2 py-1 text-zinc-300">
                Order Tracking · Live
              </div>
            </div>
            <span className="font-mono text-[9px] text-fuchsia-300">Firebase · PostgreSQL</span>
          </div>
        </div>
      )}

      {kind === 'auravision' && (
        <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3">
          <div className="col-span-8 relative flex flex-col justify-between rounded-lg border border-purple-500/30 bg-[#0A0A14] p-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-fuchsia-300">
              <span>Visual Zone 01</span>
              <span>Active Build</span>
            </div>
            <div className="mx-auto h-14 w-24 rounded border border-dashed border-purple-400/60" />
            <div className="text-[10px] text-zinc-400">Safety Frame Monitor</div>
          </div>
          <div className="col-span-4 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0D0D14] p-3 text-[10px]">
            <span className="font-medium text-white">Alert Feed</span>
            <div className="rounded bg-purple-500/15 p-1.5 text-purple-200">
              Incident Trigger
            </div>
            <span className="font-mono text-zinc-400">In Dev</span>
          </div>
        </div>
      )}
    </div>
  );
}
