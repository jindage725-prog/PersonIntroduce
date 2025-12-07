import { getProjects } from "@/actions/portfolio";
import { ProjectsAdminClient } from "@/components/admin/ProjectsAdminClient";

export default async function ProjectsAdminPage() {
  const projects = await getProjects();
  return <ProjectsAdminClient projects={projects} />;
}
