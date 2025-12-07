import { getExperiences } from "@/actions/portfolio";
import { ExperienceAdminClient } from "@/components/admin/ExperienceAdminClient";

export default async function ExperienceAdminPage() {
  const experiences = await getExperiences();
  return <ExperienceAdminClient experiences={experiences} />;
}
