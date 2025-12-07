'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2, ExternalLink, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/language-context";
import { deleteProject } from "@/actions/portfolio";

export function ProjectsAdminClient({ projects }: { projects: any[] }) {
  const { dict } = useLanguage();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">{dict.admin.projects}</h1>
        <Button asChild>
          <Link href="/admin/projects/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            {dict.admin.addProject}
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{dict.admin.allProjects}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {projects.length === 0 ? (
                    <p className="text-muted-foreground text-sm">{dict.admin.noMessages}</p>
                ) : (
                    projects.map((project) => (
                        <div key={project.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-medium">{project.name}</span>
                                    <Badge variant="secondary">{project.weight}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-1 max-w-md">{project.description}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                {project.demoUrl && (
                                    <Button size="icon" variant="ghost" asChild>
                                        <Link href={project.demoUrl} target="_blank">
                                            <ExternalLink className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                )}
                                <Button size="icon" variant="outline" asChild>
                                    <Link href={`/admin/projects/${project.id}`}>
                                        <Pencil className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <form action={async () => {
                                    await deleteProject(project.id);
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
