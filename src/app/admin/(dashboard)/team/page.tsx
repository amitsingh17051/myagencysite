import { requirePage } from "@/lib/auth";
import { effectiveRole } from "@/lib/assignments";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function TeamAccess() {
  await requirePage("team");
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true },
    orderBy: { name: "asc" },
  });
  return <section className="space-y-6 text-zinc-100">
    <h1 className="text-3xl font-semibold">Team access</h1>
    <p className="text-sm text-zinc-400">Review current access here. Role changes require a server configuration release.</p>
    <ul className="divide-y divide-white/10 rounded-xl border border-white/10 px-5">
      {users.map(u => <li key={u.id} className="flex flex-wrap justify-between gap-3 py-5">
        <div className="min-w-0 break-all">{u.name} · {u.email}<br/><code className="text-xs text-zinc-400">{u.id}</code></div>
        <strong className="text-sm text-sky-300">{effectiveRole(u.id, u.role) ?? "DISABLED"}</strong>
      </li>)}
    </ul>
    <h2 className="text-xl font-semibold">Role permissions</h2>
    <ul className="space-y-3 text-sm text-zinc-300">
      <li>Admin — All sections, settings and inquiry deletion</li>
      <li>Editor — Manage projects, images, services, FAQs and testimonials</li>
      <li>Support — Read inquiries and update their status</li>
      <li>Café manager — Manage menu categories, items and prices</li>
    </ul>
  </section>;
}
