import { pageMetadata } from "@/lib/pageMetadata";
import { industryFor } from "../industries/data";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { getSiteSettings, getFaqsByScope } from "@/lib/data";
import { getWhatsappUrl, safeHref } from "@/lib/format";
import { ContactForm } from "@/components/public/ContactForm";
import { FaqAccordion } from "@/components/public/FaqAccordion";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return pageMetadata("/contact", {
    title: "Request a Website or App Development Quote",
    description: "Contact our Delhi team for a website quote, mobile app estimate, AWS deployment or technical SEO audit. Share your project goals and timeline.",
  });
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; service?: string; industry?: string; scope?: string }>;
}) {
  const [{ type, service, industry, scope }, settings, faqs] = await Promise.all([
    searchParams,
    getSiteSettings(),
    getFaqsByScope(),
  ]);

  const sector = industryFor(industry || "");
  const brief = sector ? `I would like to discuss ${scope === "custom" ? "a custom application" : "a project"} for ${sector.name.toLowerCase()}. I am interested in ${sector.title.toLowerCase()}.` : "";
  const interests = new Map([
    ["web-application-development","Web Application Development"],
    ["mobile-app-development","Mobile App Development"],
    ["production-aws-deployment","AWS & Docker Production Setup"],
    ["security-hardening","Security Hardening & Audit"],
    ["technical-seo","Technical SEO & Performance"],
  ]);
  const defaultType = type === "CAFE" ? "CAFE" : type === "GENERAL" ? "GENERAL" : "AGENCY";
  const waUrl = getWhatsappUrl(settings.whatsapp, `Hi ${settings.agencyName}, I'm reaching out from your website.`);

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Contact</p>
        <h1 className="font-display mt-3 text-5xl leading-[1.06] text-[#f4f4f5] sm:text-6xl">
          Start a build or <em className="text-[#e6d2ad]">say hello.</em>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Share your project scope, hosting/AWS goals, or cyber cafe inquiry. Every submission lands directly in our private admin inbox.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm key={defaultType + service + brief} initialMessage={brief} defaultService={interests.get(service || "")} defaultType={defaultType} />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="card-surface rounded-2xl p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4b886]">Direct Contact</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                <div>
                  <span className="block text-xs text-zinc-500">Email</span>
                  <a href={`mailto:${settings.email}`} className="text-[#f4f4f5] hover:text-[#e6d2ad]">
                    {settings.email}
                  </a>
                </div>
              </li>
              {settings.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                  <div>
                    <span className="block text-xs text-zinc-500">Phone</span>
                    <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="text-[#f4f4f5] hover:text-[#e6d2ad]">
                      {settings.phone}
                    </a>
                  </div>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                <div>
                  <span className="block text-xs text-zinc-500">Location</span>
                  <a
                    href={safeHref(settings.mapUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f4f4f5] hover:text-[#e6d2ad]"
                  >
                    {settings.address}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <span className="block text-xs text-zinc-500">Cyber Cafe Hours</span>
                  <span className="text-zinc-200">{settings.cafeHoursLabel}</span>
                </div>
              </li>
            </ul>

            {settings.whatsapp && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
              >
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {faqs.length > 0 && (
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Quick Answers
              </h2>
              <FaqAccordion items={faqs.slice(0, 3)} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
