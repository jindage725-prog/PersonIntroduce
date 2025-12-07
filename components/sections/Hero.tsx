import { getProfile } from "@/actions/portfolio";
import { HeroClient } from "./HeroClient";

export async function Hero() {
  const profile = await getProfile();
  return <HeroClient profile={profile} />;
}
