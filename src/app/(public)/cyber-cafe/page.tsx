import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone, ArrowUpRight, Sparkles } from "lucide-react";
import { getSiteSettings, getActiveMenuCategories, getServicesByScope, getFaqsByScope } from "@/lib/data";
import { computeCafeOpenStatus, formatPrice, getWhatsappUrl, safeHref } from "@/lib/format";
import { buildCafeJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { CafeStatusBadge } from "@/components/public/CafeStatusBadge";
import { ServiceIcon } from "@/components/public/ServiceIcon";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { JsonLd } from "@/components/public/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `${settings.cafeName} — Menu, Gaming & Printing Rates`,
    description: settings.cafeTagline,
  };
}

export default async function CyberCafePage() {
  const [settings, categories, cafeServices, cafeFaqs] = await Promise.all([
    getSiteSettings(),
    getActiveMenuCategories(),
    getServicesByScope("CAFE"),
    getFaqsByScope("CAFE"),
  ]);

  const status = computeCafeOpenStatus(settings);
  const waUrl = getWhatsappUrl(settings.whatsapp, `Hi ${settings.cafeName}, I have a question about seats/printing/menu.`);

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <JsonLd data={buildCafeJsonLd(settings)} />
      {cafeFaqs.length > 0 && <JsonLd data={buildFaqJsonLd(cafeFaqs)} />}

      <div className="overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-950/35 via-[#0e1312] to-[#0c0d10] p-7 sm:p-11">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/print" className="rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-black">Scan &amp; Print &rarr;</Link>
          <CafeStatusBadge isOpen={status.isOpen} label={status.label} />
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
            <Clock className="h-3.5 w-3.5 text-emerald-400" />
            {settings.cafeHoursLabel}
          </span>
        </div>

        <h1 className="font-display mt-5 text-5xl leading-[1.05] text-[#f4f4f5] sm:text-6xl">
          {settings.cafeName}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
          {settings.cafeTagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {settings.cafeSpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-emerald-400/25 bg-black/35 px-3 py-1 text-xs font-medium text-emerald-200"
            >
              {spec}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {settings.whatsapp && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#071510] transition hover:bg-emerald-300"
            >
              Book / Ask on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <a
            href={safeHref(settings.mapUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.06]"
          >
            <MapPin className="h-4 w-4 text-emerald-400" />
            Get Directions
          </a>
          {settings.phone && (
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.06]"
            >
              <Phone className="h-4 w-4 text-emerald-400" />
              {settings.phone}
            </a>
          )}
        </div>
      </div>

      {/* Cafe Highlights */}
      {cafeServices.length > 0 && (
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {cafeServices.map((s) => (
            <div key={s.id} className="card-surface rounded-2xl p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                <ServiceIcon name={s.icon} className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[#f4f4f5]">{s.title}</h2>
              <p className="mt-2 text-sm text-zinc-400">{s.shortDesc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Full Menu & Pricing */}
      <div className="mt-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">Menu &amp; Pricing</p>
            <h2 className="font-display mt-2 text-4xl text-[#f4f4f5] sm:text-5xl">Live rates &amp; refreshments.</h2>
          </div>
          <p className="text-xs text-zinc-500">All prices editable anytime from the admin panel.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {categories.map((cat) => (
            <div key={cat.id} className="card-surface rounded-3xl p-6 sm:p-7">
              <h3 className="text-xl font-semibold text-[#f4f4f5]">{cat.name}</h3>
              {cat.description && <p className="mt-1 text-xs text-zinc-400">{cat.description}</p>}

              <ul className="mt-5 divide-y divide-white/[0.07]">
                {cat.items.length === 0 ? (
                  <li className="py-4 text-sm text-zinc-500">No items listed yet.</li>
                ) : (
                  cat.items.map((item) => (
                    <li
                      key={item.id}
                      className={`flex items-start justify-between gap-4 py-3.5 ${
                        item.isAvailable ? "" : "opacity-45"
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-[#f4f4f5]">{item.name}</span>
                          {item.badge && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                              <Sparkles className="h-2.5 w-2.5" />
                              {item.badge}
                            </span>
                          )}
                          {!item.isAvailable && (
                            <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-zinc-400">
                              Unavailable
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.description}</p>
                        )}
                      </div>

                      <div className="shrink-0 text-right font-mono">
                        <span className="text-sm font-semibold text-emerald-300">
                          {formatPrice(item.price, settings.currencySymbol)}
                        </span>
                        {item.unit && (
                          <span className="block text-[10px] text-zinc-500">{item.unit}</span>
                        )}
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {cafeFaqs.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display mb-6 text-3xl text-[#f4f4f5]">Cyber Cafe FAQs</h2>
          <FaqAccordion items={cafeFaqs} />
        </div>
      )}

      <div className="mt-14 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-sm text-zinc-300">
        Looking for web or mobile app development instead?{" "}
        <Link href="/" className="font-medium text-[#d4b886] underline underline-offset-4 hover:text-[#e6d2ad]">
          Explore {settings.agencyName} →
        </Link>
      </div>
    </section>
  );
}
