import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/admin");

  return (
    <div className="relative flex min-h-screen items-center justify-center px-5 py-12">
      <div className="bg-aurora pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#d4b886]">
            <span className="h-2 w-2 rounded-full bg-[#d4b886]" />
            <span>Private Admin Portal</span>
          </div>
          <h1 className="font-display mt-3 text-4xl text-[#f4f4f5]">Sign in to manage site</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Update projects, cyber cafe menu &amp; rates, contact details, SEO, and leads.
          </p>
        </div>

        <Suspense fallback={<div className="card-surface h-64 rounded-2xl p-6" />}>
          <AdminLoginForm />
        </Suspense>

        <p className="text-center text-xs text-zinc-500">
          <Link href="/" className="hover:text-[#d4b886]">← Back to public website</Link>
        </p>
      </div>
    </div>
  );
}
