'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

// --- Schema Definitions ---
const ProfileSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  slogan: z.string().optional().or(z.literal('')),
  about: z.string().optional().or(z.literal('')),
  avatarUrl: z.string().optional().or(z.literal('')),
  resumeUrl: z.string().optional().or(z.literal('')),
  githubUrl: z.string().optional().or(z.literal('')),
  linkedinUrl: z.string().optional().or(z.literal('')),
  twitterUrl: z.string().optional().or(z.literal('')),
});

const ExperienceSchema = z.object({
  company: z.string().min(1),
  position: z.string().min(1),
  startDate: z.string().transform((str) => new Date(str)),
  endDate: z.string().optional().transform((str) => str ? new Date(str) : null),
  description: z.string().min(1),
  logoUrl: z.string().optional(),
});

const ProjectSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  thumbnailUrl: z.string().optional(),
  techTags: z.array(z.string()),
  demoUrl: z.string().optional(),
  repoUrl: z.string().optional(),
  weight: z.number().default(0),
});

const ContactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  content: z.string().min(1),
});


// --- Public Actions (Fetch) ---

export async function getProfile() {
  return await prisma.profile.findFirst();
}

export async function getExperiences() {
  return await prisma.experience.findMany({
    orderBy: { startDate: 'desc' },
  });
}

export async function getExperience(id: string) {
  return await prisma.experience.findUnique({
    where: { id },
  });
}

export async function getProjects() {
  return await prisma.project.findMany({
    orderBy: { weight: 'desc' },
  });
}

export async function getProject(id: string) {
  return await prisma.project.findUnique({
    where: { id },
  });
}

// --- Admin Actions (Mutate) ---
// Note: In a real app, you should verify authentication here using next-auth

export async function updateProfile(data: z.infer<typeof ProfileSchema>) {
  const parsed = ProfileSchema.parse(data);
  
  // Check if profile exists
  const existing = await prisma.profile.findFirst();

  if (existing) {
    await prisma.profile.update({
      where: { id: existing.id },
      data: parsed,
    });
  } else {
    await prisma.profile.create({
      data: {
        ...parsed,
        // Ensure non-optional strings have default if empty (though schema handles it, Prisma needs strings)
        slogan: parsed.slogan || '',
        about: parsed.about || '',
        avatarUrl: parsed.avatarUrl || '',
      },
    });
  }
  
  revalidatePath('/');
  return { success: true };
}

export async function createExperience(data: z.infer<typeof ExperienceSchema>) {
  const parsed = ExperienceSchema.parse(data);
  await prisma.experience.create({ data: parsed });
  revalidatePath('/');
  return { success: true };
}

export async function updateExperience(id: string, data: z.infer<typeof ExperienceSchema>) {
  const parsed = ExperienceSchema.parse(data);
  await prisma.experience.update({
    where: { id },
    data: parsed,
  });
  revalidatePath('/');
  return { success: true };
}

export async function deleteExperience(id: string) {
  await prisma.experience.delete({ where: { id } });
  revalidatePath('/');
  return { success: true };
}

export async function createProject(data: z.infer<typeof ProjectSchema>) {
  const parsed = ProjectSchema.parse(data);
  await prisma.project.create({
    data: {
      ...parsed,
      techTags: parsed.techTags as any, // Prisma JSON handling
    },
  });
  revalidatePath('/');
  return { success: true };
}

export async function updateProject(id: string, data: z.infer<typeof ProjectSchema>) {
  const parsed = ProjectSchema.parse(data);
  await prisma.project.update({
    where: { id },
    data: {
      ...parsed,
      techTags: parsed.techTags as any,
    },
  });
  revalidatePath('/');
  return { success: true };
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath('/');
  return { success: true };
}

// --- Public Action (Contact) ---
export async function submitMessage(data: z.infer<typeof ContactSchema>) {
  const parsed = ContactSchema.parse(data);
  await prisma.message.create({ data: parsed });
  return { success: true };
}
