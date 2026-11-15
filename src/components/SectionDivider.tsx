export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      data-testid="section-divider"
      className="relative z-10 h-px w-full overflow-hidden bg-white/[0.06]"
    >
      {/* Subtle centered glowing purple gradient hairline */}
      <div className="absolute inset-y-0 left-1/2 w-[min(82%,820px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-purple-500/65 to-transparent shadow-[0_0_16px_rgba(168,85,247,0.48)]" />

      {/* Traveling animated purple-fuchsia light pulse */}
      <div className="animate-[dividerGlowSweep_5.5s_ease-in-out_infinite] absolute inset-y-0 left-0 w-56 bg-gradient-to-r from-transparent via-fuchsia-400/95 to-transparent shadow-[0_0_20px_rgba(217,70,239,0.72)]" />
    </div>
  );
}
