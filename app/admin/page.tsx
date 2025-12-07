import prisma from "@/lib/prisma";
import { DashboardClient } from "@/components/admin/DashboardClient";

export default async function DashboardPage() {
  // Parallel data fetching
  const [projectCount, experienceCount, messageCount] = await Promise.all([
    prisma.project.count(),
    prisma.experience.count(),
    prisma.message.count(),
  ]);

  return (
    <DashboardClient 
        projectCount={projectCount} 
        experienceCount={experienceCount} 
        messageCount={messageCount} 
    />
  );
}
