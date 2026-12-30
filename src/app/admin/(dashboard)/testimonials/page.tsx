import { requirePage } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  await requirePage("testimonials");
  const testimonials = await prisma.testimonial.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return <TestimonialsManager initialTestimonials={testimonials} />;
}
