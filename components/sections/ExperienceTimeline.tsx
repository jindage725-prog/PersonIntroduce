import { getExperiences } from "@/actions/portfolio";
import { ExperienceTimelineClient } from "./ExperienceTimelineClient";

export async function ExperienceTimeline() {
  const experiences = await getExperiences();
  return <ExperienceTimelineClient experiences={experiences} />;
}
