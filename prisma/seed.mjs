import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const existingUsers = await prisma.user.count();
  const forceReseed = process.env.FORCE_SEED === "true";

  if (existingUsers > 0 && !forceReseed) {
    console.log("Database already seeded (users exist). Skipping seed.");
    return;
  }

  console.log("Seeding database...");

  // 1. Admin User
  const adminEmail = (process.env.ADMIN_SEED_EMAIL || "admin@northstarstudio.example").toLowerCase().trim();
  const adminName = process.env.ADMIN_SEED_NAME || "Admin";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMeNow#2026!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: "ADMIN",
    },
  });

  // 2. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      agencyName: "Northstar Studio",
      cafeName: "Northstar Cyber Hub",
      tagline: "Web & Mobile Engineering · Security · SEO · Production",
      heroBadge: "Web & Mobile Agency · Built for Production",
      heroHeadline: "Web & mobile systems built to launch, rank, and stay secure.",
      heroSubcopy:
        "From initial product architecture to AWS deployment, security hardening, and technical SEO — we ship resilient software end to end. Alongside the studio, our neighborhood cyber cafe keeps students, gamers, and creators connected.",
      aboutSummary:
        "Every build leaves our studio Dockerized, security-audited, Core-Web-Vitals tuned, and ready for real traffic — whether you are launching a startup MVP, an enterprise web platform, or a native mobile app.",
      email: "hello@northstarstudio.example",
      phone: "+91 98765 43210",
      whatsapp: "919876543210",
      address: "Main Market Road, Near City Square, New Delhi 110001",
      city: "New Delhi",
      mapUrl: "https://maps.google.com/?q=New+Delhi",
      currencySymbol: "₹",
      cafeTagline:
        "300 Mbps fiber workstations, 144Hz gaming rigs, crisp color printing & online form assistance, plus cold drinks and quick snacks.",
      cafeHoursOpen: "09:00",
      cafeHoursClose: "22:00",
      cafeHoursLabel: "Mon – Sun · 9:00 AM – 10:00 PM",
      cafeStatusOverride: "AUTO",
      cafeSpecs: [
        "300 Mbps Dual-WAN Fiber",
        "144Hz Gaming & Editing PCs",
        "Color Laser Print & Scan",
        "Online Govt/Exam Forms",
        "AC Seating & UPS Backup",
        "Cold Drinks & Snacks · UPI",
      ],
      githubUrl: "https://github.com/amitsingh17051/myagencysite",
      linkedinUrl: "",
      instagramUrl: "",
      twitterUrl: "",
      seoTitle: "Northstar Studio — Web & Mobile Development Agency & Cyber Cafe",
      seoDescription:
        "Full-stack web and mobile app development from idea to AWS production, security hardening, and technical SEO. Plus high-speed cyber cafe, gaming, printing, and snacks.",
      seoKeywords:
        "web development agency, mobile app development, AWS Lightsail Docker, security hardening, technical SEO, Next.js agency, cyber cafe",
      ogImageUrl: "",
    },
  });

  // 3. Services (Agency + Cafe)
  const services = [
    {
      title: "Web Application Development",
      slug: "web-application-development",
      scope: "AGENCY",
      shortDesc: "Fast, scalable marketing sites, SaaS dashboards, e-commerce platforms, and custom admin portals.",
      fullDesc:
        "We build maintainable TypeScript and Next.js web applications designed for speed, accessibility, and effortless content updates through tailored backend dashboards.",
      highlights: [
        "Next.js App Router, React, TypeScript & Tailwind CSS",
        "Custom CMS / Admin dashboards with role-based access",
        "PostgreSQL database design, REST APIs & third-party integrations",
        "Mobile-first responsive design & Core Web Vitals optimization",
      ],
      icon: "Globe",
      sortOrder: 1,
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      scope: "AGENCY",
      shortDesc: "Cross-platform iOS & Android apps engineered with smooth UX, offline readiness, and secure APIs.",
      fullDesc:
        "Ship to both Google Play and the Apple App Store from a shared, well-structured codebase — complete with push notifications, analytics, authentication, and store release support.",
      highlights: [
        "React Native & Expo / Flutter cross-platform builds",
        "Secure JWT/session auth, payments & push notifications",
        "Backend API engineering & real-time syncing",
        "Play Store & App Store build, review & launch handling",
      ],
      icon: "Smartphone",
      sortOrder: 2,
    },
    {
      title: "Production & AWS Deployment",
      slug: "production-aws-deployment",
      scope: "AGENCY",
      shortDesc: "Dockerized deployments, CI/CD pipelines, SSL automation, backups, and uptime monitoring on AWS.",
      fullDesc:
        "Stop fighting fragile manual server setups. We containerize your stack with Docker Compose or ECS, automate SSL and zero-downtime deploys, and configure nightly off-server backups.",
      highlights: [
        "Multi-stage Docker builds & Compose / ECS architectures",
        "AWS Lightsail, EC2, RDS, S3 & CloudFront setup",
        "Certbot / Caddy SSL, Nginx reverse proxy & firewall rules",
        "Automated PostgreSQL backups & GitHub Actions CI/CD",
      ],
      icon: "Server",
      sortOrder: 3,
    },
    {
      title: "Security Hardening & Audits",
      slug: "security-hardening",
      scope: "AGENCY",
      shortDesc: "OWASP-aligned hardening, auth security, strict headers, input validation, and vulnerability fixes.",
      fullDesc:
        "Security isn't bolted on after launch. Every project receives defense-in-depth reviews covering authentication, authorization, uploads, headers, database isolation, and server posture.",
      highlights: [
        "Argon2/bcrypt auth, HttpOnly cookies, CSRF & rate limiting",
        "Strict CSP, HSTS, X-Frame-Options & API validation",
        "SQLi/XSS/SSRF review & safe file upload pipelines",
        "Linux firewall, non-root containers & secrets hygiene",
      ],
      icon: "ShieldCheck",
      sortOrder: 4,
    },
    {
      title: "Technical SEO & Growth",
      slug: "technical-seo",
      scope: "AGENCY",
      shortDesc: "Search-engine architecture, structured data, dynamic sitemaps, and blazing Core Web Vitals.",
      fullDesc:
        "Great products deserve to be discovered. We combine clean SSR HTML, JSON-LD rich schemas, metadata workflows, and local SEO foundations so search engines index you cleanly.",
      highlights: [
        "SSR/ISR rendering, clean URL structure & canonical tags",
        "Dynamic XML sitemaps, robots.txt & Open Graph previews",
        "JSON-LD schemas (Organization, LocalBusiness, FAQ, Product)",
        "Performance tuning for LCP, INP & CLS scores",
      ],
      icon: "SearchCheck",
      sortOrder: 5,
    },
    {
      title: "High-Speed Browsing & Gaming",
      slug: "cafe-browsing-gaming",
      scope: "CAFE",
      shortDesc: "AC workstations on 300 Mbps fiber with 144Hz monitors for gaming, study, and video calls.",
      fullDesc: "Comfortable desks, UPS power backup, and reliable dual-WAN fiber internet for uninterrupted work or play.",
      highlights: ["300 Mbps fiber line", "Gaming headsets & mechanical keyboards", "Full UPS backup"],
      icon: "Monitor",
      sortOrder: 1,
    },
    {
      title: "Printing, Scanning & Online Forms",
      slug: "cafe-printing-forms",
      scope: "CAFE",
      shortDesc: "B&W and color laser printing, document scanning, lamination, and exam/government form filing.",
      fullDesc: "Quick walk-in assistance for resumes, college assignments, Aadhaar/PAN updates, passport slots, and online applications.",
      highlights: ["Sharp laser prints", "PDF scanning & email", "Guided online form submission"],
      icon: "Printer",
      sortOrder: 2,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
  }

  // 4. Placeholder Projects (clearly editable/deletable in /admin)
  const projects = [
    {
      title: "KisanMart — Direct Farm Commerce",
      slug: "kisanmart-direct-farm-commerce",
      category: "FULLSTACK",
      clientName: "KisanMart Foods (Demo)",
      summary:
        "A fast mobile-first marketplace connecting regional growers with urban households, complete with vendor dashboards, UPI checkout, and automated delivery slots.",
      challenge:
        "Local sellers relied on manual WhatsApp messages and spreadsheets, causing missed orders, stock mismatches, and poor search visibility on Google.",
      solution:
        "Built a Next.js storefront with SSR product pages, PostgreSQL inventory ledger, webhook-verified payment flow, and a Dockerized AWS deployment with daily S3 backups.",
      results:
        "98 Lighthouse SEO score, sub-second product page loads on 4G, and 3.1× faster order dispatch after replacing spreadsheet workflows.",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker", "AWS EC2"],
      coverImage: "",
      liveUrl: "https://example.com/kisanmart",
      repoUrl: "",
      year: "2026",
      featured: true,
      status: "PUBLISHED",
      sortOrder: 1,
      seoTitle: "KisanMart Case Study — Full-Stack Farm Commerce Platform",
      seoDescription: "How we engineered a secure, SEO-first farm-to-home commerce platform with Next.js, PostgreSQL, and Docker on AWS.",
    },
    {
      title: "PulseFit — Member Coaching App",
      slug: "pulsefit-member-coaching-app",
      category: "MOBILE",
      clientName: "PulseFit Athletics (Demo)",
      summary:
        "Cross-platform iOS and Android app for workout tracking, trainer check-ins, nutrition logs, and automated subscription renewals.",
      challenge:
        "Coaches managed 400+ members across scattered PDFs and chat groups, struggling with retention and inconsistent progress reporting.",
      solution:
        "Delivered a React Native app backed by a hardened REST API with short-lived sessions, role-based coach dashboards, and scheduled push reminders.",
      results:
        "42% increase in 90-day member retention and zero unplanned downtime during peak morning check-in traffic.",
      techStack: ["React Native", "Node.js", "PostgreSQL", "Redis", "Docker", "AWS S3"],
      coverImage: "",
      liveUrl: "https://example.com/pulsefit",
      repoUrl: "",
      year: "2026",
      featured: true,
      status: "PUBLISHED",
      sortOrder: 2,
      seoTitle: "PulseFit Case Study — Cross-Platform Mobile Fitness App",
      seoDescription: "Case study of a cross-platform mobile coaching app built with React Native and a hardened Node.js backend.",
    },
    {
      title: "LedgerFlow — B2B Billing Portal",
      slug: "ledgerflow-b2b-billing-portal",
      category: "WEB",
      clientName: "LedgerFlow Systems (Demo)",
      summary:
        "GST-ready invoicing, recurring client retainers, PDF receipt generation, and audit logs wrapped inside a clean multi-tenant SaaS portal.",
      challenge:
        "An outdated PHP tool lacked audit trails, security headers, and multi-user permissions, posing risks during financial audits.",
      solution:
        "Re-architected the portal with strict Zod validation, Argon2 auth, tenant-isolated PostgreSQL queries, CSP/HSTS headers, and role-based permissions.",
      results:
        "Passed external penetration testing with zero critical or high findings and cut monthly billing prep time by 65%.",
      techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod", "Nginx"],
      coverImage: "",
      liveUrl: "https://example.com/ledgerflow",
      repoUrl: "",
      year: "2025",
      featured: true,
      status: "PUBLISHED",
      sortOrder: 3,
      seoTitle: "LedgerFlow Case Study — Secure B2B Invoicing SaaS",
      seoDescription: "Security-first B2B billing portal with GST invoicing, RBAC, and strict OWASP hardening.",
    },
    {
      title: "ApexCloud — Automated AWS Migration",
      slug: "apexcloud-aws-migration",
      category: "DEVOPS",
      clientName: "Apex Logistics (Demo)",
      summary:
        "Zero-downtime containerization and migration of four legacy web services onto AWS with automated SSL, monitoring, and disaster recovery.",
      challenge:
        "Manual SSH deployments regularly caused broken production builds, expired SSL certificates, and unpredictable downtime.",
      solution:
        "Standardized all workloads into multi-stage non-root Docker images, added GitHub Actions CI/CD, Certbot renewal alerts, firewall lockdown, and nightly pg_dump backups to S3.",
      results:
        "Deployment time dropped from 45 minutes to under 3 minutes, monthly hosting costs fell 38%, and uptime hit 99.98%.",
      techStack: ["Docker", "AWS Lightsail", "GitHub Actions", "Nginx", "Certbot", "PostgreSQL"],
      coverImage: "",
      liveUrl: "",
      repoUrl: "",
      year: "2025",
      featured: true,
      status: "PUBLISHED",
      sortOrder: 4,
      seoTitle: "ApexCloud Case Study — Docker & AWS Migration",
      seoDescription: "Zero-downtime migration to Dockerized AWS infrastructure with CI/CD, automated SSL, and S3 backups.",
    },
    {
      title: "MedNest — Clinic Booking & Records",
      slug: "mednest-clinic-booking",
      category: "FULLSTACK",
      clientName: "MedNest Care (Demo)",
      summary:
        "Patient appointment scheduling, doctor availability calendars, WhatsApp reminders, and local-SEO landing pages for multi-branch clinics.",
      challenge:
        "Patients had trouble finding branch timings on Google and reception desks were overwhelmed by repetitive phone calls.",
      solution:
        "Implemented LocalBusiness JSON-LD schemas per branch, instant slot booking, encrypted contact records, and an easy staff admin interface.",
      results:
        "Organic local search calls grew 2.4× in four months while front-desk call volume dropped by nearly half.",
      techStack: ["Next.js", "Tailwind CSS", "PostgreSQL", "JSON-LD SEO", "Docker"],
      coverImage: "",
      liveUrl: "",
      repoUrl: "",
      year: "2026",
      featured: false,
      status: "PUBLISHED",
      sortOrder: 5,
      seoTitle: "MedNest Case Study — Clinic Booking & Local SEO",
      seoDescription: "Appointment booking and local SEO platform built for multi-branch healthcare clinics.",
    },
    {
      title: "EduTrack — Coaching Center Companion",
      slug: "edutrack-coaching-app",
      category: "MOBILE",
      clientName: "EduTrack Academy (Demo)",
      summary:
        "Attendance tracking, mock test scores, fee reminders, and parent notifications for local coaching institutes.",
      challenge:
        "Parents lacked visibility into attendance and test performance until end-of-term meetings.",
      solution:
        "Shipped a lightweight Android-first app with fast offline caching, simple admin import tools, and automated score summaries.",
      results:
        "Adopted by 1,200+ students and parents within the first semester with 4.7/5 average feedback.",
      techStack: ["React Native", "TypeScript", "Express", "PostgreSQL", "AWS"],
      coverImage: "",
      liveUrl: "",
      repoUrl: "",
      year: "2025",
      featured: false,
      status: "PUBLISHED",
      sortOrder: 6,
      seoTitle: "EduTrack Case Study — Student & Parent Mobile App",
      seoDescription: "Attendance, test scoring, and parent communication mobile app for coaching centers.",
    },
  ];

  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // 5. Cyber Cafe Menu Categories & Items
  const categoriesData = [
    {
      name: "Browsing & Gaming PCs",
      slug: "browsing-gaming",
      description: "High-speed fiber desks, 144Hz gaming stations, and quiet study booths.",
      sortOrder: 1,
      items: [
        { name: "Standard Browsing PC", description: "300 Mbps fiber, Chrome/Office, headphones included", price: 30, unit: "per hr", badge: "Popular", sortOrder: 1 },
        { name: "Gaming Rig (144Hz)", description: "Dedicated GPU, mechanical keyboard & gaming mouse", price: 60, unit: "per hr", badge: "Best Value", sortOrder: 2 },
        { name: "Gaming 3-Hour Pass", description: "Uninterrupted 3-hour gaming session on 144Hz PCs", price: 150, unit: "pass", badge: "Save ₹30", sortOrder: 3 },
        { name: "High-Speed Wi-Fi Pass", description: "Connect your own laptop or phone in our AC zone", price: 25, unit: "per hr", badge: "", sortOrder: 4 },
      ],
    },
    {
      name: "Printing & Online Services",
      slug: "printing-services",
      description: "Fast laser printing, scanning, lamination, and government/exam form help.",
      sortOrder: 2,
      items: [
        { name: "B&W Laser Print", description: "Crisp A4 single-side print", price: 10, unit: "per page", badge: "", sortOrder: 1 },
        { name: "Color Laser Print", description: "Vibrant A4 presentation & project prints", price: 15, unit: "per page", badge: "", sortOrder: 2 },
        { name: "Document Scanning", description: "High-res PDF scan sent to email or WhatsApp", price: 10, unit: "per page", badge: "", sortOrder: 3 },
        { name: "A4 Lamination", description: "Protective matte or glossy pouch lamination", price: 30, unit: "per sheet", badge: "", sortOrder: 4 },
        { name: "Online Form Assistance", description: "Exam, job, PAN, passport & govt portal submissions", price: 80, unit: "per form", badge: "Popular", sortOrder: 5 },
      ],
    },
    {
      name: "Drinks & Snacks",
      slug: "drinks-snacks",
      description: "Chilled refreshments and quick bites while you work, game, or wait for prints.",
      sortOrder: 3,
      items: [
        { name: "Cold Coffee", description: "Thick cafe-style chilled blended coffee", price: 60, unit: "cup", badge: "Favorite", sortOrder: 1 },
        { name: "Masala Chai / Hot Coffee", description: "Freshly brewed cup served hot", price: 20, unit: "cup", badge: "", sortOrder: 2 },
        { name: "Grilled Veg Sandwich", description: "Toasted cheese & herb sandwich with dip", price: 70, unit: "plate", badge: "", sortOrder: 3 },
        { name: "Classic Maggi Bowl", description: "Hot masala noodles prepared fresh", price: 45, unit: "bowl", badge: "Popular", sortOrder: 4 },
        { name: "Chilled Soft Drink / Water", description: "Cold beverages and sealed mineral water", price: 20, unit: "bottle", badge: "", sortOrder: 5 },
      ],
    },
  ];

  for (const cat of categoriesData) {
    const category = await prisma.menuCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        sortOrder: cat.sortOrder,
      },
    });

    const existingItems = await prisma.menuItem.count({
      where: { categoryId: category.id },
    });

    if (existingItems === 0) {
      for (const item of cat.items) {
        await prisma.menuItem.create({
          data: {
            categoryId: category.id,
            ...item,
          },
        });
      }
    }
  }

  // 6. Testimonials
  const existingTestimonials = await prisma.testimonial.count();
  if (existingTestimonials === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          clientName: "Rohan Verma",
          role: "Founder",
          company: "KisanMart Foods (Demo)",
          quote:
            "They didn't just hand over code — they Dockerized everything on AWS, locked down our checkout, tuned our SEO, and gave us an admin panel our team actually enjoys using.",
          sortOrder: 1,
        },
        {
          clientName: "Neha Kapoor",
          role: "Director of Operations",
          company: "LedgerFlow Systems (Demo)",
          quote:
            "Passing our security audit on the first round saved us weeks. Clean communication, fast shipping, and zero surprises after going live.",
          sortOrder: 2,
        },
        {
          clientName: "Vikram Nair",
          role: "Head Coach",
          company: "PulseFit Athletics (Demo)",
          quote:
            "Our mobile app launched smoothly on both stores and feels rock solid every morning when hundreds of members log in together.",
          sortOrder: 3,
        },
      ],
    });
  }

  // 7. FAQs
  const existingFaqs = await prisma.faq.count();
  if (existingFaqs === 0) {
    await prisma.faq.createMany({
      data: [
        {
          question: "Do you handle everything from development to live AWS deployment?",
          answer:
            "Yes. We architect, design, develop, Dockerize, configure SSL/reverse proxy, harden security, set up automated database backups, and launch your web or mobile app into production.",
          scope: "AGENCY",
          sortOrder: 1,
        },
        {
          question: "Will I be able to update projects, text, and prices myself?",
          answer:
            "Yes. Every build can include a clean password-protected admin dashboard so you can manage portfolio items, pages, contact details, menus, and leads without touching code.",
          scope: "AGENCY",
          sortOrder: 2,
        },
        {
          question: "How do you approach security and SEO on every project?",
          answer:
            "Security headers (CSP, HSTS), parameterized database queries, validated API inputs, hashed sessions, and isolated Docker networks come standard — alongside SSR/ISR HTML, dynamic sitemaps, clean URLs, Open Graph tags, and JSON-LD structured data.",
          scope: "AGENCY",
          sortOrder: 3,
        },
        {
          question: "Can you deploy onto my existing AWS Lightsail or EC2 server?",
          answer:
            "Absolutely. Our Docker Compose workflow is tuned to run efficiently even on compact 2 GB RAM AWS Lightsail instances and integrates cleanly with existing Certbot SSL setups.",
          scope: "AGENCY",
          sortOrder: 4,
        },
        {
          question: "Do I need to book a PC in advance at the cyber cafe?",
          answer:
            "Walk-ins are welcome all day. For weekend gaming groups or urgent bulk printing, message us on WhatsApp so we can hold seats or prepare your files.",
          scope: "CAFE",
          sortOrder: 1,
        },
        {
          question: "What payment methods are accepted at the cafe?",
          answer: "We accept UPI (Google Pay, PhonePe, Paytm), cash, and major debit cards at the counter.",
          scope: "CAFE",
          sortOrder: 2,
        },
      ],
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
