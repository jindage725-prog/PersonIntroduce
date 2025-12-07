import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { ContactForm } from "@/components/sections/ContactForm";
import { getProfile } from "@/actions/portfolio";

export default async function Home() {
  const profile = await getProfile();

  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <AboutSection profile={profile} />
      <ExperienceTimeline />
      <ProjectsGrid />
      <ContactForm />
    </div>
  );
}
