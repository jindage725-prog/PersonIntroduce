'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2, Pencil } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { deleteExperience } from "@/actions/portfolio";

export function ExperienceAdminClient({ experiences }: { experiences: any[] }) {
  const { dict } = useLanguage();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">{dict.admin.experience}</h1>
        <Button asChild>
          <Link href="/admin/experience/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            {dict.admin.addExperience}
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{dict.admin.workHistory}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {experiences.length === 0 ? (
                    <p className="text-muted-foreground text-sm">{dict.admin.noMessages}</p>
                ) : (
                    experiences.map((exp) => (
                        <div key={exp.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                            <div className="space-y-1">
                                <h3 className="font-medium">{exp.position} @ {exp.company}</h3>
                                <p className="text-sm text-muted-foreground">
                                    {new Date(exp.startDate).toLocaleDateString()} - 
                                    {exp.endDate ? new Date(exp.endDate).toLocaleDateString() : dict.experience.present}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" asChild>
                                    <Link href={`/admin/experience/${exp.id}`}>
                                        <Pencil className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <form action={async () => {
                                    await deleteExperience(exp.id);
                                }}>
                                    <Button size="icon" variant="destructive" type="submit">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </form>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
