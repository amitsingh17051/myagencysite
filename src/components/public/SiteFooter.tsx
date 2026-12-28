import Link from "next/link";
import type { SiteSettings } from "@prisma/client";
import { getWhatsappUrl, safeHref } from "@/lib/format";
import { Mail, MapPin, Phone, ArrowUpRight, Lock } from "lucide-react";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();
  const waUrl = getWhatsappUrl(settings.whatsapp, `Hi ${settings.agencyName}, I would like to discuss a project.`);

  return (
    <footer className="border-t border-white/[0.08] bg-[#0a0b0d]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d4b886]" />
              <span className="text-base font-semibold text-[#f4f4f5]">{settings.agencyName}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              {settings.tagline}. Built from development to AWS production with security and technical SEO baked in.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs">
              {settings.githubUrl && (
                <a
                  href={safeHref(settings.githubUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-zinc-300 transition hover:border-[#d4b886]/40 hover:text-[#f4f4f5]"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={safeHref(settings.linkedinUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-zinc-300 transition hover:border-[#d4b886]/40 hover:text-[#f4f4f5]"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {settings.instagramUrl && (
                <a
                  href={safeHref(settings.instagramUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-zinc-300 transition hover:border-[#d4b886]/40 hover:text-[#f4f4f5]"
                >
                  Instagram <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {settings.whatsapp && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  WhatsApp <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              <li><Link href="/about" className="hover:text-[#d4b886]">About the agency</Link></li>
            <li><Link href="/process" className="hover:text-[#d4b886]">How we work</Link></li>
            <li><Link href="/services" className="hover:text-[#d4b886]">Agency Services</Link></li>
              <li><Link href="/services#work" className="hover:text-[#d4b886]">Portfolio &amp; Case Studies</Link></li>
              <li><Link href="/cyber-cafe" className="hover:text-[#d4b886]">{settings.cafeName} (Menu)</Link></li>
              <li><Link href="/contact" className="hover:text-[#d4b886]">Start a Project</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                <a href={`mailto:${settings.email}`} className="break-all hover:text-[#f4f4f5]">{settings.email}</a>
              </li>
              {settings.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                  <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="hover:text-[#f4f4f5]">{settings.phone}</a>
                </li>
              )}
              {settings.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                  <span className="text-zinc-400">
                    {settings.address}
                    {settings.cafeHoursLabel ? (
                      <span className="mt-1 block text-xs text-zinc-500">Cafe: {settings.cafeHoursLabel}</span>
                    ) : null}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; {year} {settings.agencyName} &amp; {settings.cafeName}. All rights reserved.</p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-zinc-500 transition hover:text-zinc-300"
          >
            <Lock className="h-3 w-3" />
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
