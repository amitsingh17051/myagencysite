"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export function ContactForm({ defaultType = "AGENCY", defaultService, estimate }: { estimate?: {project:string; range:string; summary:string};  defaultService?: string; defaultType?: "AGENCY" | "CAFE" | "GENERAL" }) {
  const [type, setType] = useState<"AGENCY" | "CAFE" | "GENERAL">(defaultType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceInterest, setServiceInterest] = useState(defaultService || "Web Application Development");
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          email,
          phone,
          serviceInterest: estimate ? estimate.project : type === "AGENCY" ? serviceInterest : type === "CAFE" ? "Cyber Cafe Inquiry" : "General",
          budgetRange: estimate ? estimate.range : type === "AGENCY" ? budgetRange : "",
          message: estimate ? estimate.summary + "\n\n" + message : message,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not submit your inquiry. Please check your entries.");
        return;
      }

      setStatus("success");
      setFeedback("Thank you! Your message has been received and saved to our team inbox.");
      setName("");
      setEmail("");
      setPhone("");
      setBudgetRange("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface space-y-5 rounded-2xl p-6 sm:p-8" noValidate>
      {estimate ? <p className="whitespace-pre-line text-sm text-gold-soft">{estimate.summary}</p> : (
      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400">
          What can we help with?
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { key: "AGENCY", label: "Web / Mobile Project" },
              { key: "CAFE", label: "Cyber Cafe" },
              { key: "GENERAL", label: "General" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setType(opt.key)}
              className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                type === opt.key
                  ? "border-[#d4b886] bg-[#d4b886]/15 text-[#e6d2ad]"
                  : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      )} {/* Honeypot hidden from real visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-hp">Website</label>
        <input
          id="website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
            Full Name *
          </label>
          <input
            id="c-name"
            required
            className="input-dark"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
            Email Address *
          </label>
          <input
            id="c-email"
            type="email"
            required
            className="input-dark"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-xs font-medium text-zinc-300">
            Phone / WhatsApp
          </label>
          <input
            id="c-phone"
            className="input-dark"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {!estimate && type === "AGENCY" && (
          <div>
            <label htmlFor="c-service" className="mb-1.5 block text-xs font-medium text-zinc-300">
              Primary Need
            </label>
            <select
              id="c-service"
              className="input-dark"
              value={serviceInterest}
              onChange={(e) => setServiceInterest(e.target.value)}
            >
              <option value="Web Application Development" className="bg-[#12141a]">Web Application Development</option>
              <option value="AI Solutions" className="bg-[#12141a]">AI Solutions</option>
              <option value="Mobile App Development" className="bg-[#12141a]">Mobile App Development</option>
              <option value="AWS & Docker Production Setup" className="bg-[#12141a]">AWS &amp; Docker Deployment</option>
              <option value="Security Hardening & Audit" className="bg-[#12141a]">Security Hardening &amp; Audit</option>
              <option value="Technical SEO & Performance" className="bg-[#12141a]">Technical SEO &amp; Growth</option>
              <option value="Full End-to-End Build" className="bg-[#12141a]">Full End-to-End Build</option>
            </select>
          </div>
        )}
      </div>

      {!estimate && type === "AGENCY" && (
        <div>
          <label htmlFor="c-budget" className="mb-1.5 block text-xs font-medium text-zinc-300">
            Estimated Budget (optional)
          </label>
          <input
            id="c-budget"
            className="input-dark"
            placeholder="e.g. ₹50,000 – ₹1,50,000 / Flexible"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
          />
        </div>
      )}

      <div>
        <label htmlFor="c-message" className="mb-1.5 block text-xs font-medium text-zinc-300">
          {type === "AGENCY" ? (estimate ? "Additional notes (optional)" : "Project Details *") : "How can we help? *"}
        </label>
        <textarea
          id="c-message"
          rows={4}
          maxLength={estimate ? 2500 : 3000}
          required={!estimate}
          className="input-dark resize-y"
          placeholder={
            type === "AGENCY"
              ? "Tell us about your web/mobile app, timeline, hosting, security, or SEO goals..."
              : "Seat booking, bulk printing, online forms, or cafe questions..."
          }
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {feedback && (
        <div
          className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
            status === "success"
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-200"
              : "border-red-400/25 bg-red-500/10 text-red-200"
          }`}
          role="status"
        >
          {status === "success" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#d4b886] px-6 py-3 text-sm font-semibold text-[#14120e] transition hover:bg-[#e6d2ad] disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
