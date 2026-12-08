import type { AvatarAppearance, AvatarColor, AvatarExpression, AvatarShape } from "./types";

/**
 * The official Bot Marketplace describes each listing's avatar with a shape
 * and colour name. These maps translate that vocabulary into this guide's
 * engine. Shapes without an exact counterpart use the nearest procedural
 * silhouette; the result is an approximation, not official artwork.
 */
export const OFFICIAL_SHAPE_MAP: Record<string, AvatarShape> = {
  arch: "arch",
  bean: "bean",
  blob: "blob",
  capsule: "capsule",
  circle: "circle",
  cloud: "cloud",
  crystal: "crystal",
  cylinder: "cylinder",
  dome: "dome",
  droplet: "droplet",
  egg: "egg",
  gem: "gem",
  hex: "hexagon",
  hexagon: "hexagon",
  leaf: "leaf",
  pebble: "pebble",
  shield: "shield",
  squircle: "squircle",
  tablet: "tablet",
  teardrop: "droplet",
  triangle: "triangle",
  wedge: "wedge",
};

export const OFFICIAL_COLOR_MAP: Record<string, AvatarColor> = {
  black: "ink",
  blue: "blue",
  brown: "brown",
  cream: "cream",
  cyan: "turquoise",
  gray: "grey",
  green: "green",
  grey: "grey",
  magenta: "pink",
  orange: "orange",
  pink: "pink",
  purple: "purple",
  red: "red",
  violet: "purple",
  yellow: "amber",
};

export function officialAppearance(shape: string, color: string, expression: AvatarExpression = "neutral"): AvatarAppearance {
  return {
    shape: OFFICIAL_SHAPE_MAP[shape.toLowerCase()] ?? "circle",
    color: OFFICIAL_COLOR_MAP[color.toLowerCase()] ?? "grey",
    expression,
  };
}
