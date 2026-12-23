export interface NebulaPreset {
  readonly xRatio: number;
  readonly yRatio: number;
  readonly radiusRatio: number;
  readonly scrollShiftX: number;
  readonly scrollShiftY: number;
  readonly scrollScale: number;
  readonly colorInner: string;
  readonly colorMid: string;
  readonly phase: number;
}

export interface Nebula {
  x: number;
  y: number;
  radius: number;
  scrollShiftX: number;
  scrollShiftY: number;
  scrollScale: number;
  colorInner: string;
  colorMid: string;
  phase: number;
}

export interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vy: number;
  twinklePhase: number;
  tint: string;
  parallax: number;
}

export interface Sparkle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
  parallax: number;
}

export interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
}

export interface BinaryParticle {
  x: number;
  y: number;
  digit: '0' | '1';
  size: number;
  font: string;
  alpha: number;
  vy: number;
  vx: number;
  parallax: number;
}

export interface SpaceSceneState {
  width: number;
  height: number;
  nebulae: Nebula[];
  stars: Star[];
  sparkles: Sparkle[];
  comets: Comet[];
  binaryParticles: BinaryParticle[];
}

export interface RenderOptions {
  time: number;
  scrollRatio: number;
  scrollDelta: number;
  prefersReducedMotion: boolean;
}

export interface PcZone {
  readonly minX: number;
  readonly maxX: number;
  readonly minY: number;
  readonly maxY: number;
}

export interface PcAnchorPosition {
  left: number;
  top: number;
  parallax: number;
  zoneIndex: number;
  spawnScrollY: number;
}

export const BINARY_DIGITS: readonly ('0' | '1')[] = ['0', '1'];

export const NEBULA_PRESETS: readonly NebulaPreset[] = [
  {
    xRatio: 0.18,
    yRatio: 0.28,
    radiusRatio: 0.42,
    scrollShiftX: 0.22,
    scrollShiftY: -0.1,
    scrollScale: 0.18,
    colorInner: 'rgba(14, 116, 144, 0.28)',
    colorMid: 'rgba(8, 51, 68, 0.16)',
    phase: 0.4,
  },
  {
    xRatio: 0.56,
    yRatio: 0.36,
    radiusRatio: 0.36,
    scrollShiftX: -0.18,
    scrollShiftY: 0.16,
    scrollScale: -0.12,
    colorInner: 'rgba(52, 211, 153, 0.30)',
    colorMid: 'rgba(16, 185, 129, 0.14)',
    phase: 1.5,
  },
  {
    xRatio: 0.62,
    yRatio: 0.42,
    radiusRatio: 0.28,
    scrollShiftX: -0.25,
    scrollShiftY: -0.12,
    scrollScale: 0.22,
    colorInner: 'rgba(34, 211, 238, 0.26)',
    colorMid: 'rgba(6, 182, 212, 0.10)',
    phase: 2.7,
  },
  {
    xRatio: 0.84,
    yRatio: 0.55,
    radiusRatio: 0.34,
    scrollShiftX: -0.2,
    scrollShiftY: -0.15,
    scrollScale: 0.15,
    colorInner: 'rgba(20, 184, 166, 0.24)',
    colorMid: 'rgba(15, 23, 42, 0.12)',
    phase: 3.9,
  },
  {
    xRatio: 0.28,
    yRatio: 0.78,
    radiusRatio: 0.36,
    scrollShiftX: 0.28,
    scrollShiftY: -0.22,
    scrollScale: 0.2,
    colorInner: 'rgba(14, 165, 233, 0.20)',
    colorMid: 'rgba(7, 89, 133, 0.10)',
    phase: 5.1,
  },
];

export const PC_ZONES: readonly PcZone[] = [
  { minX: 4, maxX: 30, minY: 10, maxY: 36 },
  { minX: 56, maxX: 78, minY: 10, maxY: 38 },
  { minX: 6, maxX: 34, minY: 48, maxY: 72 },
  { minX: 54, maxX: 76, minY: 48, maxY: 72 },
];