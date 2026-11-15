import { PROFILE } from '../data/portfolioData';

export function BackgroundPortrait() {
  return (
    <div
      aria-hidden="true"
      data-testid="background-portrait"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black select-none"
    >
      <img
        src={PROFILE.photoUrl}
        alt=""
        className="h-full w-full object-cover object-[center_14%] opacity-[0.40] brightness-115 contrast-105"
      />
      {/* Light protective gradient overlay so her portrait shines brighter while preserving dark readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/72" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.68) 88%)',
        }}
      />
    </div>
  );
}
