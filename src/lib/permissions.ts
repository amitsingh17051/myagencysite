export const grants = {
  ADMIN: ["dashboard", "projects", "upload", "services", "faqs", "testimonials", "menu", "inquiries", "deleteInquiry", "settings", "team"],
  EDITOR: ["projects", "upload", "services", "faqs", "testimonials"],
  SUPPORT: ["inquiries"],
  CAFE_MANAGER: ["menu"],
} as const;

export type Role = keyof typeof grants;
export type Area = typeof grants.ADMIN[number];

export function can(role: string, area: string) {
  if (!Object.hasOwn(grants, role)) return false;
  const allowed: readonly string[] = grants[role as Role];
  return allowed.includes(area);
}

export function home(role: Role) {
  return role === "ADMIN" ? "/admin" : "/admin/" + grants[role][0];
}
