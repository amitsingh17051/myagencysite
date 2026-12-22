import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { getServicesByScope, getFaqsByScope } from "@/lib/data";
import { ServiceIcon } from "@/components/public/ServiceIcon";
import { FaqAccordion } from "@/components/public/FaqAccordion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services — Web, Mobile, AWS, Security & SEO",
  description: "Full-lifecycle web and mobile development, Dockerized AWS deployments, OWASP security hardening, and technical SEO.",
};

export default async function ServicesPage() {
  const [agencyServices, agencyFaqs] = await Promise.all([
    getServicesByScope("AGENCY"),
    getFaqsByScope("AGENCY"),
  ]);

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Agency Services</p>
        <h1 className="font-display mt-3 text-5xl leading-[1.06] text-[#f4f4f5] sm:text-6xl">
          From first commit to <em className="text-[#e6d2ad]">hardened production.</em>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Whether you need a complete web platform, a cross-platform mobile app, Dockerized AWS hosting, security hardening, or technical SEO — we handle the entire lifecycle cleanly.
        </p>
      </div>

      <div className="mt-14 space-y-6">
        {agencyServices.map((service, idx) => (
          <article key={service.id} className="card-surface rounded-3xl p-7 sm:p-9">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4b886]/25 bg-[#d4b886]/10 text-[#d4b886]">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-[#f4f4f5]">{service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {service.fullDesc || service.shortDesc}
                </p>
              </div>

              <div className="flex flex-col justify-between md:col-span-6 md:border-l md:border-white/[0.07] md:pl-8">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    What&apos;s Included
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link
                    href="/contact?type=AGENCY"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4b886] hover:text-[#e6d2ad]"
                  >
                    Discuss this service <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {agencyFaqs.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display mb-6 text-4xl text-[#f4f4f5]">Frequently Asked Questions</h2>
          <FaqAccordion items={agencyFaqs} />
        </div>
      )}
    </section>
  );
}
