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
import { createExperience, updateExperience } from "@/actions/portfolio";
import { useState } from "react";
import { useLanguage } from "@/lib/language-context";

const experienceSchema = z.object({
  company: z.string().min(1, "Company is required"),
  position: z.string().min(1, "Position is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  description: z.string().min(1, "Description is required"),
  logoUrl: z.string().optional(),
});

type ExperienceFormData = z.infer<typeof experienceSchema>;

interface ExperienceFormProps {
  initialData?: any; // strict type would be better but keeping flexible for now
}

export function ExperienceForm({ initialData }: ExperienceFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { dict } = useLanguage();
  
  const formatDate = (date: Date | string | null) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  };

  const { register, handleSubmit, formState: { errors } } = useForm<ExperienceFormData>({
    resolver: zodResolver(experienceSchema),
    defaultValues: {
      company: initialData?.company || '',
      position: initialData?.position || '',
      startDate: formatDate(initialData?.startDate),
      endDate: formatDate(initialData?.endDate),
      description: initialData?.description || '',
      logoUrl: initialData?.logoUrl || '',
    },
  });

  const onSubmit = async (data: ExperienceFormData) => {
    setIsSubmitting(true);
    try {
      if (initialData?.id) {
        await updateExperience(initialData.id, data);
      } else {
        await createExperience(data);
      }
      router.push('/admin/experience');
      router.refresh();
    } catch (error) {
      console.error("Failed to save experience", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">
            {initialData ? "Edit Experience" : dict.admin.addExperience}
        </h1>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>{dict.admin.experience}</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="company">{dict.admin.forms.company}</Label>
                        <Input id="company" {...register("company")} />
                        {errors.company && <p className="text-sm text-destructive">{errors.company.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="position">{dict.admin.forms.position}</Label>
                        <Input id="position" {...register("position")} />
                        {errors.position && <p className="text-sm text-destructive">{errors.position.message}</p>}
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="startDate">{dict.admin.forms.startDate}</Label>
                        <Input type="date" id="startDate" {...register("startDate")} />
                        {errors.startDate && <p className="text-sm text-destructive">{errors.startDate.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="endDate">{dict.admin.forms.endDate}</Label>
                        <Input type="date" id="endDate" {...register("endDate")} />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">{dict.admin.forms.description}</Label>
                    <Textarea id="description" className="min-h-[150px]" {...register("description")} />
                    {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="logoUrl">{dict.admin.forms.logoUrl}</Label>
                    <Input id="logoUrl" {...register("logoUrl")} />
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
