import { getExperience } from "@/actions/portfolio";
import { ExperienceForm } from "@/components/admin/ExperienceForm";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    id: string;
  };
}

export default async function EditExperiencePage({ params }: PageProps) {
  const experience = await getExperience(params.id);

  if (!experience) {
    notFound();
  }

  return <ExperienceForm initialData={experience} />;
}
