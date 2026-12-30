export const educationColours = {
  classic: ["Classic","#f58220","#1a2151"],
  ocean: ["Ocean","#0672cb","#0b2e4a"],
  jade: ["Jade","#03846c","#113a37"],
  violet: ["Violet","#7752c5","#301f55"],
  berry: ["Berry","#cf3568","#442043"],
  rust: ["Rust","#bf5021","#372925"]
} as const;
export type EducationColour=keyof typeof educationColours;
