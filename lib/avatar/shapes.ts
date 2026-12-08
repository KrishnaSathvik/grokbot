import { SAMPLE_COUNT, type AvatarShape, type RadialProfile } from "./types";

const TAU = Math.PI * 2;

export interface ShapeEntry {
  id: AvatarShape;
  name: string;
}

export const SHAPES: readonly ShapeEntry[] = [
  { id: "circle", name: "Circle" },
  { id: "pebble", name: "Pebble" },
  { id: "squircle", name: "Squircle" },
  { id: "capsule", name: "Capsule" },
  { id: "triangle", name: "Triangle" },
  { id: "hexagon", name: "Hexagon" },
  { id: "cloud", name: "Cloud" },
  { id: "droplet", name: "Droplet" },
] as const;

export const SHAPE_IDS = SHAPES.map((s) => s.id) as AvatarShape[];

/**
 * Extra silhouettes named after the shape vocabulary in the official Bot
 * Marketplace data. They are this guide's procedural approximations, drawn
 * from the name alone, not traced from official artwork.
 */
export const EXTENDED_SHAPES: readonly ShapeEntry[] = [
  { id: "tablet", name: "Tablet" },
  { id: "blob", name: "Blob" },
  { id: "shield", name: "Shield" },
  { id: "wedge", name: "Wedge" },
  { id: "crystal", name: "Crystal" },
  { id: "gem", name: "Gem" },
  { id: "leaf", name: "Leaf" },
  { id: "dome", name: "Dome" },
  { id: "cylinder", name: "Cylinder" },
  { id: "bean", name: "Bean" },
  { id: "arch", name: "Arch" },
  { id: "egg", name: "Egg" },
] as const;

export const ALL_SHAPES: readonly ShapeEntry[] = [...SHAPES, ...EXTENDED_SHAPES];

/** Angle (radians, SVG orientation: 0 = right, +π/2 = down) for sample i. */
export function sampleAngle(i: number): number {
  return (i / SAMPLE_COUNT) * TAU;
}

export function profileFrom(fn: (theta: number) => number): RadialProfile {
  const out = new Float64Array(SAMPLE_COUNT);
  for (let i = 0; i < SAMPLE_COUNT; i++) out[i] = fn(sampleAngle(i));
  return out;
}

/** Circular moving-average; rounds corners without changing sample count. */
export function smoothProfile(p: RadialProfile, passes = 1, radius = 1): RadialProfile {
  let cur = p;
  for (let k = 0; k < passes; k++) {
    const next = new Float64Array(SAMPLE_COUNT);
    for (let i = 0; i < SAMPLE_COUNT; i++) {
      let sum = 0;
      let n = 0;
      for (let d = -radius; d <= radius; d++) {
        sum += cur[(i + d + SAMPLE_COUNT) % SAMPLE_COUNT];
        n++;
      }
      next[i] = sum / n;
    }
    cur = next;
  }
  return cur;
}

/** Scale so the largest radius is exactly 1. */
export function normalizeProfile(p: RadialProfile): RadialProfile {
  let max = 0;
  for (let i = 0; i < SAMPLE_COUNT; i++) max = Math.max(max, p[i]);
  const out = new Float64Array(SAMPLE_COUNT);
  for (let i = 0; i < SAMPLE_COUNT; i++) out[i] = p[i] / max;
  return out;
}

/** Regular n-gon with one vertex pointing at `pointAt` radians. */
export function polygonRadius(theta: number, n: number, pointAt: number): number {
  const step = TAU / n;
  const a = (((theta - pointAt) % step) + step) % step;
  return Math.cos(Math.PI / n) / Math.cos(a - Math.PI / n);
}

/** Superellipse |x|^n + |y|^n = 1. */
export function superellipseRadius(theta: number, n: number): number {
  const c = Math.abs(Math.cos(theta));
  const s = Math.abs(Math.sin(theta));
  return Math.pow(Math.pow(c, n) + Math.pow(s, n), -1 / n);
}

/** Stadium: two semicircles of radius r joined by a straight section of half-length h, vertical. */
export function capsuleRadius(theta: number, r: number, h: number): number {
  const dx = Math.cos(theta);
  const dy = Math.sin(theta);
  // Ray-vs-stadium: try both caps and the straight walls, take the farthest hit.
  let best = 0;
  for (const cy of [-h, h]) {
    // |(t*d) - (0,cy)|^2 = r^2 → t^2 - 2 t (dy*cy) + cy^2 - r^2 = 0
    const b = -2 * dy * cy;
    const c = cy * cy - r * r;
    const disc = b * b - 4 * c;
    if (disc >= 0) {
      const t = (-b + Math.sqrt(disc)) / 2;
      const y = t * dy;
      if (t > best && ((cy < 0 && y <= cy) || (cy > 0 && y >= cy))) best = t;
    }
  }
  if (Math.abs(dx) > 1e-9) {
    const t = r / Math.abs(dx);
    const y = t * dy;
    if (t > best && Math.abs(y) <= h) best = t;
  }
  return best;
}

export const circle = () => profileFrom(() => 1);

export const pebble = () =>
  normalizeProfile(
    profileFrom(
      (t) => 1 + 0.07 * Math.cos(2 * t + 0.6) + 0.045 * Math.cos(3 * t - 1.1) + 0.02 * Math.cos(5 * t),
    ),
  );

export const squircle = () => normalizeProfile(profileFrom((t) => superellipseRadius(t, 4)));

export const capsule = () => normalizeProfile(profileFrom((t) => capsuleRadius(t, 0.72, 0.36)));

export const triangle = () =>
  normalizeProfile(smoothProfile(profileFrom((t) => polygonRadius(t, 3, -Math.PI / 2)), 3, 2));

export const hexagon = () =>
  normalizeProfile(smoothProfile(profileFrom((t) => polygonRadius(t, 6, -Math.PI / 2)), 1, 1));

export const cloud = () =>
  normalizeProfile(
    profileFrom((t) => {
      const lobes = 0.86 + 0.14 * Math.abs(Math.cos(2 * t + 0.3)) + 0.06 * Math.abs(Math.cos(3 * t - 0.8));
      // flatten the underside a little
      const bottom = Math.sin(t) > 0.5 ? 1 - 0.08 * (Math.sin(t) - 0.5) : 1;
      return lobes * bottom;
    }),
  );

export const droplet = () =>
  normalizeProfile(
    profileFrom((t) => {
      // Round at the bottom, tapering to a point at the top (-π/2).
      const up = -Math.sin(t); // 1 at top
      const pinch = up > 0 ? 1 - 0.45 * Math.pow(up, 1.6) * Math.abs(Math.cos(t)) : 1;
      const stretch = up > 0 ? 1 + 0.32 * Math.pow(up, 3) : 1;
      return pinch * stretch;
    }),
  );

/** Radius of an axis-aligned superellipse with half-width a and half-height b. */
export function superRectRadius(theta: number, a: number, b: number, n: number): number {
  const c = Math.abs(Math.cos(theta)) / a;
  const s = Math.abs(Math.sin(theta)) / b;
  return Math.pow(Math.pow(c, n) + Math.pow(s, n), -1 / n);
}

export const tablet = () => normalizeProfile(profileFrom((t) => superRectRadius(t, 0.78, 1, 6)));

export const blob = () =>
  normalizeProfile(
    profileFrom((t) => 1 + 0.09 * Math.cos(2 * t + 1.2) + 0.07 * Math.cos(3 * t + 0.4) + 0.045 * Math.cos(4 * t - 0.9)),
  );

export const shield = () =>
  normalizeProfile(
    profileFrom((t) => {
      const base = superRectRadius(t, 0.92, 0.92, 5);
      const down = Math.sin(t); // 1 at the bottom
      if (down <= 0) return base;
      // Taper the lower half towards a rounded point.
      const taper = 1 - 0.42 * Math.pow(down, 1.4) * Math.pow(Math.abs(Math.cos(t)), 0.7);
      return base * taper * (1 + 0.16 * Math.pow(down, 8));
    }),
  );

export const wedge = () =>
  normalizeProfile(smoothProfile(profileFrom((t) => polygonRadius(t, 3, Math.PI / 2) * (1 + 0.05 * Math.sin(t))), 4, 2));

export const crystal = () =>
  normalizeProfile(
    smoothProfile(
      profileFrom((t) => {
        // A hexagon stretched vertically: scale the angle's vertical component.
        const x = Math.cos(t);
        const y = Math.sin(t) / 1.25;
        const tt = Math.atan2(y, x);
        const r = polygonRadius(tt, 6, -Math.PI / 2);
        return r * Math.hypot(x, y * 1.25) / Math.hypot(x, y);
      }),
      1,
      1,
    ),
  );

export const gem = () => normalizeProfile(smoothProfile(profileFrom((t) => polygonRadius(t, 5, Math.PI / 2)), 1, 1));

export const leaf = () =>
  normalizeProfile(profileFrom((t) => 0.7 + 0.3 * Math.pow(Math.abs(Math.cos(t + Math.PI / 4)), 0.55)));

export const dome = () =>
  normalizeProfile(
    profileFrom((t) => {
      const down = Math.sin(t);
      if (down <= 0) return 1;
      // Flat base at y = 0.6, with softened corners.
      return Math.min(1, 0.6 / Math.max(down, 1e-6)) * (1 - 0.06 * Math.pow(Math.abs(Math.cos(t)), 8));
    }),
  );

export const cylinder = () => normalizeProfile(profileFrom((t) => superRectRadius(t, 0.7, 1, 5)));

export const bean = () =>
  normalizeProfile(
    profileFrom((t) => {
      const up = -Math.sin(t);
      const indent = up > 0 ? 0.2 * Math.pow(up, 6) : 0;
      return superRectRadius(t, 1, 0.78, 2.2) * (1 - indent);
    }),
  );

export const arch = () =>
  normalizeProfile(
    profileFrom((t) => (Math.sin(t) < 0 ? superRectRadius(t, 0.82, 1, 2) : superRectRadius(t, 0.82, 0.82, 8))),
  );

const builders: Record<AvatarShape, () => RadialProfile> = {
  circle,
  pebble,
  squircle,
  capsule,
  triangle,
  hexagon,
  cloud,
  droplet,
  tablet,
  blob,
  shield,
  wedge,
  crystal,
  gem,
  leaf,
  dome,
  cylinder,
  bean,
  arch,
  egg: () => egg(),
};

const cache = new Map<AvatarShape, RadialProfile>();

export function shapeProfile(shape: AvatarShape): RadialProfile {
  let p = cache.get(shape);
  if (!p) {
    p = builders[shape]();
    cache.set(shape, p);
  }
  return p;
}

/** Extra silhouettes owned by animation states (not part of the public shape catalogue). */
export const egg = () =>
  normalizeProfile(
    profileFrom((t) => {
      const up = -Math.sin(t);
      return up > 0 ? 1 + 0.18 * up * up - 0.1 * up * Math.abs(Math.cos(t)) : 1;
    }),
  );

export const flatPebble = () =>
  normalizeProfile(profileFrom((t) => (Math.sin(t) > 0 ? 1 - 0.3 * Math.sin(t) : 1 + 0.02 * Math.cos(2 * t))));

export const cometBody = () =>
  normalizeProfile(
    profileFrom((t) => {
      // Round head on the right, tapering tail to the left.
      const left = -Math.cos(t);
      return left > 0 ? 1 + 0.9 * Math.pow(left, 2.2) * (1 - 0.7 * Math.abs(Math.sin(t))) : 1;
    }),
  );
