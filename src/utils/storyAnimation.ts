export interface Point2D {
  x: number;
  y: number;
}

export interface ContinuousStroke {
  points: Point2D[];
  emphasis?: 'primary' | 'secondary' | 'accent';
}

export interface StoryPhaseState {
  sceneIndex: number;
  nextSceneIndex: number;
  blend: number;
  lineOpacity: number;
  portraitOpacity: number;
  dissolveProgress: number;
}

// ~2.5s-2.8s total cinematic entrance:
// 0..1850ms: 8-beat continuous-line mother & daughter story
// 1700..2080ms: purple single-line slowly dissolves & fades out while 9:16 portrait reveals
// 2080..2750ms: final sharp, fully opaque portrait holds cleanly
export const STORY_ANIMATION_END_MS = 1850;
export const STORY_DISSOLVE_START_MS = 1700;
export const STORY_REVEAL_COMPLETE_MS = 2080;
export const STORY_TOTAL_DURATION_MS = 2750;
export const STORY_EXIT_FADE_MS = 350;

const TOTAL_SCENE_COUNT = 8;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function getStoryPhaseState(elapsedMs: number): StoryPhaseState {
  const clamped = Math.max(0, elapsedMs);
  const storyProgress = clamp01(clamped / STORY_ANIMATION_END_MS);
  const scaled = storyProgress * (TOTAL_SCENE_COUNT - 1);
  const sceneIndex = Math.min(TOTAL_SCENE_COUNT - 1, Math.floor(scaled));
  const nextSceneIndex = Math.min(TOTAL_SCENE_COUNT - 1, sceneIndex + 1);
  const blend = easeInOutCubic(scaled - sceneIndex);

  let dissolveProgress = 0;
  if (clamped > STORY_DISSOLVE_START_MS) {
    dissolveProgress = clamp01(
      (clamped - STORY_DISSOLVE_START_MS) /
        (STORY_REVEAL_COMPLETE_MS - STORY_DISSOLVE_START_MS)
    );
  }

  const easedDissolve = easeInOutCubic(dissolveProgress);
  const lineOpacity = Number((1 - easedDissolve).toFixed(4));
  const portraitOpacity = Number(easedDissolve.toFixed(4));

  return {
    sceneIndex,
    nextSceneIndex,
    blend,
    lineOpacity,
    portraitOpacity,
    dissolveProgress: easedDissolve,
  };
}

// Helper: creates a clean natural human head-loop + body continuous line
// Coordinates normalized to [0..1, 0..1] in 9:16 portrait canvas
function ovalHead(cx: number, cy: number, rx: number, ry: number): Point2D[] {
  const pts: Point2D[] = [];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const angle = -Math.PI / 2 + (i / steps) * Math.PI * 2;
    pts.push({
      x: cx + Math.cos(angle) * rx,
      y: cy + Math.sin(angle) * ry,
    });
  }
  return pts;
}

function rectLoop(x: number, y: number, w: number, h: number): Point2D[] {
  return [
    { x, y },
    { x: x + w, y },
    { x: x + w, y: y + h },
    { x, y: y + h },
    { x, y },
  ];
}

// 8 minimal continuous single-line human artwork keyframes
// Natural human proportions, zero facial features, pure graceful contour lines
export const STORY_SCENES: ContinuousStroke[][] = [
  // 1. Poor mother working hard (stooped labor figure) to support little daughter's education
  [
    {
      emphasis: 'primary',
      points: [
        ...ovalHead(0.32, 0.42, 0.045, 0.032),
        { x: 0.34, y: 0.455 },
        { x: 0.41, y: 0.49 },
        { x: 0.44, y: 0.59 },
        { x: 0.39, y: 0.65 },
        { x: 0.33, y: 0.77 },
        { x: 0.29, y: 0.87 },
        { x: 0.35, y: 0.87 },
        { x: 0.42, y: 0.73 },
        { x: 0.46, y: 0.87 },
        { x: 0.51, y: 0.87 },
        { x: 0.44, y: 0.62 },
        { x: 0.41, y: 0.51 },
        { x: 0.50, y: 0.60 },
        { x: 0.56, y: 0.68 },
      ],
    },
    {
      emphasis: 'secondary',
      // Little daughter beside an open book
      points: [
        ...ovalHead(0.71, 0.60, 0.036, 0.026),
        { x: 0.71, y: 0.63 },
        { x: 0.66, y: 0.66 },
        { x: 0.65, y: 0.78 },
        { x: 0.68, y: 0.87 },
        { x: 0.72, y: 0.87 },
        { x: 0.75, y: 0.76 },
        { x: 0.77, y: 0.87 },
        { x: 0.76, y: 0.66 },
        { x: 0.71, y: 0.63 },
      ],
    },
    {
      emphasis: 'accent',
      // Ground & book horizon line
      points: [
        { x: 0.14, y: 0.875 },
        { x: 0.61, y: 0.875 },
        { x: 0.65, y: 0.845 },
        { x: 0.71, y: 0.86 },
        { x: 0.77, y: 0.845 },
        { x: 0.86, y: 0.875 },
      ],
    },
  ],

  // 2. Mother leaning lovingly, encouraging her little daughter to study
  [
    {
      emphasis: 'primary',
      points: [
        ...ovalHead(0.36, 0.33, 0.044, 0.032),
        { x: 0.37, y: 0.365 },
        { x: 0.43, y: 0.41 },
        { x: 0.41, y: 0.58 },
        { x: 0.34, y: 0.75 },
        { x: 0.32, y: 0.87 },
        { x: 0.39, y: 0.87 },
        { x: 0.42, y: 0.67 },
        { x: 0.45, y: 0.87 },
        { x: 0.43, y: 0.54 },
        { x: 0.44, y: 0.42 },
        { x: 0.54, y: 0.49 },
        { x: 0.61, y: 0.55 },
      ],
    },
    {
      emphasis: 'secondary',
      points: [
        ...ovalHead(0.67, 0.57, 0.038, 0.027),
        { x: 0.67, y: 0.60 },
        { x: 0.61, y: 0.63 },
        { x: 0.62, y: 0.77 },
        { x: 0.64, y: 0.87 },
        { x: 0.69, y: 0.87 },
        { x: 0.72, y: 0.75 },
        { x: 0.74, y: 0.87 },
        { x: 0.73, y: 0.63 },
        { x: 0.64, y: 0.70 },
        { x: 0.57, y: 0.72 },
      ],
    },
    {
      emphasis: 'accent',
      points: [
        { x: 0.49, y: 0.73 },
        { x: 0.56, y: 0.71 },
        { x: 0.62, y: 0.73 },
        { x: 0.56, y: 0.75 },
        { x: 0.49, y: 0.73 },
      ],
    },
  ],

  // 3. Daughter studying late at night while mother stands behind supporting her
  [
    {
      emphasis: 'primary',
      // Supportive standing mother behind
      points: [
        ...ovalHead(0.32, 0.31, 0.044, 0.032),
        { x: 0.32, y: 0.345 },
        { x: 0.39, y: 0.39 },
        { x: 0.37, y: 0.60 },
        { x: 0.30, y: 0.86 },
        { x: 0.39, y: 0.86 },
        { x: 0.40, y: 0.58 },
        { x: 0.41, y: 0.40 },
        { x: 0.50, y: 0.47 },
        { x: 0.56, y: 0.52 },
      ],
    },
    {
      emphasis: 'secondary',
      // Daughter seated hunched studying at night desk
      points: [
        ...ovalHead(0.57, 0.51, 0.040, 0.028),
        { x: 0.55, y: 0.545 },
        { x: 0.49, y: 0.59 },
        { x: 0.48, y: 0.71 },
        { x: 0.61, y: 0.72 },
        { x: 0.62, y: 0.86 },
        { x: 0.50, y: 0.73 },
        { x: 0.47, y: 0.86 },
        { x: 0.54, y: 0.59 },
        { x: 0.63, y: 0.64 },
        { x: 0.72, y: 0.65 },
      ],
    },
    {
      emphasis: 'accent',
      // Night lamp beam + desk contour + crescent moon arc
      points: [
        { x: 0.78, y: 0.23 },
        { x: 0.73, y: 0.26 },
        { x: 0.77, y: 0.30 },
        { x: 0.76, y: 0.46 },
        { x: 0.69, y: 0.50 },
        { x: 0.80, y: 0.50 },
        { x: 0.80, y: 0.67 },
        { x: 0.58, y: 0.67 },
        { x: 0.84, y: 0.67 },
      ],
    },
  ],

  // 4. Daughter growing up into full adult height and entering college
  [
    {
      emphasis: 'primary',
      // Tall young woman striding confidently with backpack/book
      points: [
        ...ovalHead(0.47, 0.25, 0.044, 0.032),
        { x: 0.47, y: 0.285 },
        { x: 0.39, y: 0.33 },
        { x: 0.42, y: 0.53 },
        { x: 0.35, y: 0.71 },
        { x: 0.31, y: 0.87 },
        { x: 0.46, y: 0.57 },
        { x: 0.55, y: 0.72 },
        { x: 0.61, y: 0.87 },
        { x: 0.52, y: 0.53 },
        { x: 0.55, y: 0.33 },
        { x: 0.47, y: 0.285 },
        { x: 0.58, y: 0.42 },
        { x: 0.64, y: 0.48 },
      ],
    },
    {
      emphasis: 'secondary',
      // Subtle fading proud mother silhouette watching from behind
      points: [
        ...ovalHead(0.21, 0.36, 0.036, 0.026),
        { x: 0.21, y: 0.39 },
        { x: 0.17, y: 0.43 },
        { x: 0.17, y: 0.67 },
        { x: 0.16, y: 0.87 },
        { x: 0.24, y: 0.87 },
        { x: 0.25, y: 0.44 },
        { x: 0.30, y: 0.49 },
      ],
    },
    {
      emphasis: 'accent',
      // College architectural arch / pillars
      points: [
        { x: 0.66, y: 0.87 },
        { x: 0.66, y: 0.24 },
        { x: 0.76, y: 0.17 },
        { x: 0.86, y: 0.24 },
        { x: 0.86, y: 0.87 },
      ],
    },
  ],

  // 5. Working hard and progressing in her software engineering career
  [
    {
      emphasis: 'primary',
      // Seated focused engineer working intently at laptop
      points: [
        ...ovalHead(0.39, 0.32, 0.045, 0.032),
        { x: 0.39, y: 0.355 },
        { x: 0.31, y: 0.41 },
        { x: 0.32, y: 0.63 },
        { x: 0.51, y: 0.64 },
        { x: 0.52, y: 0.86 },
        { x: 0.30, y: 0.67 },
        { x: 0.29, y: 0.86 },
        { x: 0.44, y: 0.41 },
        { x: 0.54, y: 0.52 },
        { x: 0.61, y: 0.54 },
      ],
    },
    {
      emphasis: 'secondary',
      // Sleek laptop + desk line
      points: [
        { x: 0.55, y: 0.55 },
        { x: 0.72, y: 0.55 },
        { x: 0.77, y: 0.42 },
        { x: 0.60, y: 0.42 },
        { x: 0.55, y: 0.55 },
        { x: 0.83, y: 0.55 },
        { x: 0.83, y: 0.86 },
      ],
    },
    {
      emphasis: 'accent',
      // Upward career growth trajectory line
      points: [
        { x: 0.58, y: 0.34 },
        { x: 0.66, y: 0.29 },
        { x: 0.73, y: 0.31 },
        { x: 0.84, y: 0.21 },
        { x: 0.79, y: 0.21 },
        { x: 0.84, y: 0.21 },
        { x: 0.84, y: 0.26 },
      ],
    },
  ],

  // 6. Becoming a successful software engineer standing tall with laptop
  [
    {
      emphasis: 'primary',
      // Full standing poised software engineer silhouette matching final reveal pose
      points: [
        ...ovalHead(0.50, 0.21, 0.048, 0.035),
        { x: 0.50, y: 0.25 },
        { x: 0.38, y: 0.30 },
        { x: 0.34, y: 0.47 },
        { x: 0.39, y: 0.56 },
        { x: 0.41, y: 0.53 },
        { x: 0.41, y: 0.68 },
        { x: 0.42, y: 0.88 },
        { x: 0.48, y: 0.88 },
        { x: 0.50, y: 0.63 },
        { x: 0.52, y: 0.88 },
        { x: 0.58, y: 0.88 },
        { x: 0.59, y: 0.53 },
        { x: 0.62, y: 0.30 },
        { x: 0.50, y: 0.25 },
      ],
    },
    {
      emphasis: 'secondary',
      // Laptop held naturally at her right side
      points: rectLoop(0.32, 0.44, 0.11, 0.16),
    },
    {
      emphasis: 'accent',
      // Subtle blazer lapel V-contour
      points: [
        { x: 0.44, y: 0.28 },
        { x: 0.50, y: 0.41 },
        { x: 0.56, y: 0.28 },
      ],
    },
  ],

  // 7. Mother proudly placing a gold medal around her daughter's neck
  [
    {
      emphasis: 'primary',
      // Mother reaching lovingly toward daughter's neck
      points: [
        ...ovalHead(0.33, 0.27, 0.045, 0.032),
        { x: 0.33, y: 0.305 },
        { x: 0.25, y: 0.35 },
        { x: 0.25, y: 0.64 },
        { x: 0.26, y: 0.88 },
        { x: 0.34, y: 0.88 },
        { x: 0.38, y: 0.62 },
        { x: 0.39, y: 0.35 },
        { x: 0.51, y: 0.34 },
        { x: 0.60, y: 0.33 },
      ],
    },
    {
      emphasis: 'secondary',
      // Proud daughter standing gracefully facing mother
      points: [
        ...ovalHead(0.67, 0.24, 0.045, 0.032),
        { x: 0.67, y: 0.275 },
        { x: 0.58, y: 0.33 },
        { x: 0.59, y: 0.62 },
        { x: 0.61, y: 0.88 },
        { x: 0.68, y: 0.88 },
        { x: 0.72, y: 0.62 },
        { x: 0.75, y: 0.88 },
        { x: 0.76, y: 0.33 },
        { x: 0.67, y: 0.275 },
      ],
    },
    {
      emphasis: 'accent',
      // Gold medal ribbon + circular pendant around daughter's neck
      points: [
        { x: 0.62, y: 0.29 },
        { x: 0.67, y: 0.40 },
        { x: 0.72, y: 0.29 },
        { x: 0.67, y: 0.40 },
        ...ovalHead(0.67, 0.435, 0.026, 0.019),
      ],
    },
  ],

  // 8. Emotional mother-daughter hug; daughter holds her degree certificate
  [
    {
      emphasis: 'primary',
      // Left figure (mother) leaning into close warm embrace
      points: [
        ...ovalHead(0.41, 0.26, 0.044, 0.031),
        { x: 0.42, y: 0.295 },
        { x: 0.33, y: 0.35 },
        { x: 0.34, y: 0.64 },
        { x: 0.36, y: 0.88 },
        { x: 0.44, y: 0.88 },
        { x: 0.47, y: 0.61 },
        { x: 0.49, y: 0.35 },
        { x: 0.61, y: 0.39 },
        { x: 0.64, y: 0.47 },
      ],
    },
    {
      emphasis: 'secondary',
      // Right figure (daughter) leaning affectionately into hug, holding degree certificate
      points: [
        ...ovalHead(0.57, 0.23, 0.044, 0.031),
        { x: 0.56, y: 0.265 },
        { x: 0.47, y: 0.32 },
        { x: 0.39, y: 0.41 },
        { x: 0.42, y: 0.48 },
        { x: 0.52, y: 0.58 },
        { x: 0.54, y: 0.88 },
        { x: 0.63, y: 0.88 },
        { x: 0.66, y: 0.55 },
        { x: 0.67, y: 0.33 },
        { x: 0.74, y: 0.46 },
        { x: 0.75, y: 0.54 },
      ],
    },
    {
      emphasis: 'accent',
      // Degree certificate held by daughter + medal ribbon
      points: rectLoop(0.71, 0.46, 0.09, 0.12),
    },
  ],
];

function resampleStroke(points: Point2D[], count: number): Point2D[] {
  if (points.length === 0) {
    return Array.from({ length: count }, () => ({ x: 0.5, y: 0.5 }));
  }
  if (points.length === 1) {
    return Array.from({ length: count }, () => ({ ...points[0] }));
  }

  const segmentLengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    total += Math.hypot(dx, dy);
    segmentLengths.push(total);
  }

  if (total === 0) {
    return Array.from({ length: count }, () => ({ ...points[0] }));
  }

  const out: Point2D[] = [];
  for (let s = 0; s < count; s++) {
    const target = (s / (count - 1)) * total;
    let idx = 1;
    while (idx < segmentLengths.length - 1 && segmentLengths[idx] < target) {
      idx++;
    }
    const prevLen = segmentLengths[idx - 1];
    const segLen = segmentLengths[idx] - prevLen || 1;
    const ratio = (target - prevLen) / segLen;
    out.push({
      x: points[idx - 1].x + (points[idx].x - points[idx - 1].x) * ratio,
      y: points[idx - 1].y + (points[idx].y - points[idx - 1].y) * ratio,
    });
  }
  return out;
}

const RESAMPLE_POINTS = 36;

export function sampleInterpolatedStrokes(elapsedMs: number): {
  state: StoryPhaseState;
  strokes: ContinuousStroke[];
} {
  const state = getStoryPhaseState(elapsedMs);
  const fromScene = STORY_SCENES[state.sceneIndex];
  const toScene = STORY_SCENES[state.nextSceneIndex];
  const strokeCount = Math.max(fromScene.length, toScene.length);

  const strokes: ContinuousStroke[] = [];
  for (let i = 0; i < strokeCount; i++) {
    const src = fromScene[i] ?? fromScene[fromScene.length - 1];
    const dst = toScene[i] ?? toScene[toScene.length - 1];
    const ptsA = resampleStroke(src.points, RESAMPLE_POINTS);
    const ptsB = resampleStroke(dst.points, RESAMPLE_POINTS);

    const blended: Point2D[] = ptsA.map((pt, idx) => ({
      x: pt.x + (ptsB[idx].x - pt.x) * state.blend,
      y: pt.y + (ptsB[idx].y - pt.y) * state.blend,
    }));

    strokes.push({
      points: blended,
      emphasis: dst.emphasis ?? src.emphasis ?? 'primary',
    });
  }

  return { state, strokes };
}
