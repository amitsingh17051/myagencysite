export const palettes = {
  coral: ["Coral", "#ee4d45", "#0b0b0e", "#f7f7f8"],
  ocean: ["Ocean", "#1765cc", "#102f57", "#f1f6fd"],
  forest: ["Forest", "#087962", "#103e35", "#eff7f3"],
  plum: ["Plum", "#933983", "#402344", "#f9f3fa"],
  terracotta: ["Terracotta", "#b44a21", "#472c24", "#faf4ec"],
  indigo: ["Indigo", "#6048ce", "#272153", "#f4f3fc"],
} as const;
export type PaletteKey = keyof typeof palettes;
export function knownPalette(key:unknown):key is PaletteKey {
  return typeof key==="string" && Object.hasOwn(palettes,key);
}
