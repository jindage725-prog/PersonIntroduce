'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createProject, updateProject } from "@/actions/portfolio";
import { useState } from "react";
import { useLanguage } from "@/lib/language-context";

const projectSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  techTags: z.string(), // Input as comma separated string, convert to array later
  demoUrl: z.string().optional(),
  repoUrl: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  weight: z.string().transform((val) => parseInt(val, 10) || 0), // Input as string
});

type ProjectFormData = z.infer<typeof projectSchema>;

interface ProjectFormProps {
    initialData?: any;
}

export function ProjectForm({ initialData }: ProjectFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { dict } = useLanguage();
  
  const { register, handleSubmit, formState: { errors } } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
        name: initialData?.name || '',
        description: initialData?.description || '',
        techTags: initialData?.techTags ? (Array.isArray(initialData.techTags) ? initialData.techTags.join(', ') : initialData.techTags) : '',
        demoUrl: initialData?.demoUrl || '',
        repoUrl: initialData?.repoUrl || '',
        thumbnailUrl: initialData?.thumbnailUrl || '',
        weight: (initialData?.weight || 0).toString() as any,
    }
  });

  const onSubmit = async (data: ProjectFormData) => {
    setIsSubmitting(true);
    try {
      // Clean up tech tags: remove brackets [], quotes "" '', and split by comma
      const rawTags = data.techTags as string;
      const cleanTagsString = rawTags.replace(/[\[\]"']/g, '');
      const techTagsArray = cleanTagsString.split(',').map(t => t.trim()).filter(t => t);
      
      if (initialData?.id) {
        await updateProject(initialData.id, {
            ...data,
            techTags: techTagsArray,
            weight: Number(data.weight),
        });
      } else {
        await createProject({
            ...data,
            techTags: techTagsArray,
            weight: Number(data.weight),
        });
      }
      
      router.push('/admin/projects');
      router.refresh();
    } catch (error) {
      console.error("Failed to save project", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">
            {initialData ? "Edit Project" : dict.admin.addProject}
        </h1>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>{dict.admin.projects}</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">{dict.admin.forms.projectName}</Label>
                    <Input id="name" {...register("name")} />
                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                </div>
                
                <div className="space-y-2">
                    <Label htmlFor="description">{dict.admin.forms.description}</Label>
                    <Textarea id="description" className="min-h-[150px]" {...register("description")} />
                    {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="techTags">{dict.admin.forms.techStack}</Label>
                    <Input id="techTags" placeholder="React, Next.js, TypeScript" {...register("techTags")} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="demoUrl">{dict.admin.forms.demoUrl}</Label>
                        <Input id="demoUrl" {...register("demoUrl")} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="repoUrl">{dict.admin.forms.repoUrl}</Label>
                        <Input id="repoUrl" {...register("repoUrl")} />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="thumbnailUrl">{dict.admin.forms.thumbnailUrl}</Label>
                    <Input id="thumbnailUrl" {...register("thumbnailUrl")} />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="weight">{dict.admin.forms.weight}</Label>
                    <Input type="number" id="weight" {...register("weight")} />
                </div>

                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? dict.admin.actions.saving : (initialData ? "Update" : dict.admin.actions.create)}
                </Button>
            </form>
        </CardContent>
      </Card>
    </div>
  );
}
