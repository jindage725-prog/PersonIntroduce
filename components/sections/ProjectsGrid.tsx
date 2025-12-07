import { getProjects } from "@/actions/portfolio";
import { ProjectsGridClient } from "./ProjectsGridClient";

export async function ProjectsGrid() {
  const projects = await getProjects();
  return <ProjectsGridClient projects={projects} />;
}
