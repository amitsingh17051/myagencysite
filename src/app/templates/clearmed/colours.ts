export const hospitalColours = {
  blue: ["Cobalt","#2f5af6"], teal: ["Teal","#00766f"], forest: ["Forest","#257345"],
  violet: ["Violet","#713ec5"], rose: ["Rose","#be3466"], navy: ["Navy","#193865"]
} as const;
export type HospitalColour=keyof typeof hospitalColours;
