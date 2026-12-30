import { grants, type Role } from "./permissions";

// This deployment supports restrictions on existing admin accounts only.
// Keys are immutable user IDs from /admin/team. Never use email or request data.
const assignments: Readonly<Record<string, Exclude<Role, "ADMIN"> | "DISABLED">> = {
};

export function effectiveRole(id: string, databaseRole: string, rules: Readonly<Record<string, string>> = assignments): Role | null {
  if (databaseRole !== "ADMIN") return null;
  if (!Object.hasOwn(rules, id)) return "ADMIN";
  const role = rules[id];
  return Object.hasOwn(grants, role) && role !== "ADMIN" ? role as Role : null;
}
