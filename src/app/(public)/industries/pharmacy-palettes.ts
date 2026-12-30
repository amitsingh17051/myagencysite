export const palettes = {
  evergreen: ["Evergreen", "#01453e", "#ffda77"],
  ocean: ["Ocean", "#123e78", "#91f1e7"],
  plum: ["Plum", "#562556", "#ffcaa8"],
  clay: ["Terracotta", "#86392d", "#ffdc94"],
  indigo: ["Indigo", "#302c73", "#d7c4ff"],
  midnight: ["Midnight", "#142b39", "#cef483"],
} as const;
export type Palette = keyof typeof palettes;
