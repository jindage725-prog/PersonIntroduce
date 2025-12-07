'use client';

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function ProjectsGridClient({ projects }: { projects: any[] }) {
  const { dict } = useLanguage();

  return (
    <section id="projects" className="container py-8 md:py-12 lg:py-24 bg-slate-50 dark:bg-slate-900/50">
      <h2 className="text-3xl font-bold tracking-tight mb-8">{dict.projects.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length === 0 ? (
            <div className="col-span-full text-center text-muted-foreground">{dict.projects.empty}</div>
        ) : (
            projects.map((project) => (
            <Card key={project.id} className="flex flex-col overflow-hidden group hover:shadow-lg transition-all">
                {/* Clickable Image Area */}
                <Link href={`/projects/${project.id}`} className="block cursor-pointer">
                    <div className="relative aspect-video w-full bg-muted flex items-center justify-center text-muted-foreground overflow-hidden">
                        {project.thumbnailUrl ? (
                            <Image 
                                src={project.thumbnailUrl} 
                                alt={project.name} 
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover transition-transform duration-300 group-hover:scale-105" 
                            />
                        ) : (
                            "No Image"
                        )}
                    </div>
                </Link>

                <CardHeader>
                    <Link href={`/projects/${project.id}`} className="hover:underline">
                        <CardTitle>{project.name}</CardTitle>
                    </Link>
                    <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1">
                    <div className="flex flex-wrap gap-2">
                        {/* @ts-ignore */}
                        {Array.isArray(project.techTags) && project.techTags.slice(0, 3).map((tag: string) => (
                        <span key={tag} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-secondary text-secondary-foreground">
                            {tag}
                        </span>
                        ))}
                        {/* @ts-ignore */}
                        {Array.isArray(project.techTags) && project.techTags.length > 3 && (
                            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
                                +{project.techTags.length - 3}
                            </span>
                        )}
                    </div>
                </CardContent>

                <CardFooter className="gap-2 pt-0">
                    <Button variant="default" size="sm" asChild className="w-full">
                        <Link href={`/projects/${project.id}`}>
                             View Details <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
            ))
        )}
      </div>
    </section>
  );
}
