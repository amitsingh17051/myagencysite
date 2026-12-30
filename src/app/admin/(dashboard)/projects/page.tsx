import { requirePage } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ProjectsManager } from "@/components/admin/ProjectsManager";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  await requirePage("projects");
  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return <ProjectsManager initialProjects={projects} />;
}
