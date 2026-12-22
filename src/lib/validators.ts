import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("/")) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Must be a valid http(s) URL or relative path" }
  )
  .default("");

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(200),
  password: z.string().min(1, "Password is required").max(200),
});

export const contactInquirySchema = z.object({
  type: z.enum(["AGENCY", "CAFE", "GENERAL"]).default("AGENCY"),
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().max(40).optional().default(""),
  serviceInterest: z.string().trim().max(120).optional().default(""),
  budgetRange: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(10, "Please share a few details (at least 10 characters)").max(3000),
  // Honeypot anti-spam field — bots fill this in, humans leave it blank
  website: z.string().max(200).optional().default(""),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(["NEW", "READ", "REPLIED", "ARCHIVED"]).optional(),
  notes: z.string().trim().max(2000).optional(),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase letters, numbers, and hyphens"),
  category: z.enum(["WEB", "MOBILE", "FULLSTACK", "DEVOPS"]),
  clientName: z.string().trim().max(160).optional().default(""),
  summary: z.string().trim().min(10).max(500),
  challenge: z.string().trim().max(3000).optional().default(""),
  solution: z.string().trim().max(3000).optional().default(""),
  results: z.string().trim().max(2000).optional().default(""),
  techStack: z.array(z.string().trim().min(1).max(60)).max(25).default([]),
  coverImage: optionalUrl,
  galleryImages: z.array(optionalUrl).max(10).default([]),
  liveUrl: optionalUrl,
  repoUrl: optionalUrl,
  year: z.string().trim().max(10).optional().default("2026"),
  featured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  seoTitle: z.string().trim().max(160).optional().default(""),
  seoDescription: z.string().trim().max(320).optional().default(""),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase letters, numbers, and hyphens"),
  scope: z.enum(["AGENCY", "CAFE"]).default("AGENCY"),
  shortDesc: z.string().trim().min(5).max(400),
  fullDesc: z.string().trim().max(2000).optional().default(""),
  highlights: z.array(z.string().trim().min(1).max(180)).max(12).default([]),
  icon: z.string().trim().max(40).default("Code2"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
});

export const menuCategorySchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase letters, numbers, and hyphens"),
  description: z.string().trim().max(400).optional().default(""),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
});

export const menuItemSchema = z.object({
  categoryId: z.string().trim().min(1),
  name: z.string().trim().min(2).max(140),
  description: z.string().trim().max(400).optional().default(""),
  price: z.coerce.number().int().min(0).max(1000000),
  unit: z.string().trim().max(40).optional().default(""),
  badge: z.string().trim().max(40).optional().default(""),
  isAvailable: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const faqSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(2000),
  scope: z.enum(["AGENCY", "CAFE"]).default("AGENCY"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  clientName: z.string().trim().min(2).max(120),
  role: z.string().trim().max(120).optional().default(""),
  company: z.string().trim().max(140).optional().default(""),
  quote: z.string().trim().min(10).max(1000),
  projectId: z.string().trim().nullable().optional(),
  isFeatured: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const siteSettingsSchema = z.object({
  agencyName: z.string().trim().min(2).max(120),
  cafeName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().max(200),
  heroBadge: z.string().trim().max(140),
  heroHeadline: z.string().trim().min(5).max(240),
  heroSubcopy: z.string().trim().min(5).max(600),
  aboutSummary: z.string().trim().max(800),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40),
  whatsapp: z.string().trim().max(30),
  address: z.string().trim().max(300),
  city: z.string().trim().max(100),
  mapUrl: optionalUrl,
  currencySymbol: z.string().trim().min(1).max(6).default("₹"),
  cafeTagline: z.string().trim().max(400),
  cafeHoursOpen: z.string().trim().regex(/^\d{2}:\d{2}$/, "Use HH:MM format (24h)"),
  cafeHoursClose: z.string().trim().regex(/^\d{2}:\d{2}$/, "Use HH:MM format (24h)"),
  cafeHoursLabel: z.string().trim().max(120),
  cafeStatusOverride: z.enum(["AUTO", "OPEN", "CLOSED"]).default("AUTO"),
  cafeSpecs: z.array(z.string().trim().min(1).max(80)).max(12).default([]),
  githubUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  instagramUrl: optionalUrl,
  twitterUrl: optionalUrl,
  seoTitle: z.string().trim().max(180),
  seoDescription: z.string().trim().max(360),
  seoKeywords: z.string().trim().max(500),
  ogImageUrl: optionalUrl,
});
