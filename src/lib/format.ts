export function formatPrice(amount: number, currencySymbol = "₹"): string {
  return `${currencySymbol}${amount.toLocaleString("en-IN")}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function safeHref(url: string | null | undefined): string {
  if (!url) return "#";
  if (url.startsWith("/") || url.startsWith("#")) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:" || parsed.protocol === "tel:") {
      return url;
    }
    return "#";
  } catch {
    return "#";
  }
}

export function getWhatsappUrl(whatsapp: string, message?: string): string {
  const digits = whatsapp.replace(/[^\d]/g, "");
  if (!digits) return "#";
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function computeCafeOpenStatus(settings: {
  cafeHoursOpen: string;
  cafeHoursClose: string;
  cafeStatusOverride: "AUTO" | "OPEN" | "CLOSED";
}): { isOpen: boolean; label: string } {
  if (settings.cafeStatusOverride === "OPEN") {
    return { isOpen: true, label: "Open Now" };
  }
  if (settings.cafeStatusOverride === "CLOSED") {
    return { isOpen: false, label: "Closed Now" };
  }

  // Evaluate in Asia/Kolkata timezone (matches India cyber cafe hours)
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
    const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const currentMinutes = h * 60 + m;

    const [openH, openM] = settings.cafeHoursOpen.split(":").map(Number);
    const [closeH, closeM] = settings.cafeHoursClose.split(":").map(Number);
    const openMinutes = (openH || 0) * 60 + (openM || 0);
    const closeMinutes = (closeH || 0) * 60 + (closeM || 0);

    const isOpen =
      closeMinutes > openMinutes
        ? currentMinutes >= openMinutes && currentMinutes < closeMinutes
        : currentMinutes >= openMinutes || currentMinutes < closeMinutes;

    return { isOpen, label: isOpen ? "Open Now" : "Closed Now" };
  } catch {
    return { isOpen: true, label: "Open Daily" };
  }
}

export function categoryLabel(category: string): string {
  const map: Record<string, string> = {
    WEB: "Web App",
    MOBILE: "Mobile App",
    FULLSTACK: "Full-Stack",
    DEVOPS: "DevOps & AWS",
  };
  return map[category] || category;
}
