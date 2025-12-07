import { getProject } from "@/actions/portfolio";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export default async function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const project = await getProject(params.id);

  if (!project) {
    notFound();
  }

  // Parse tech tags if they are stored as JSON strings (which Prisma might do)
  // or if they come as raw array. Safe handling.
  let techTags: string[] = [];
  if (Array.isArray(project.techTags)) {
      techTags = project.techTags as string[];
  }

  return (
    <div className="container py-12 md:py-20">
      <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all" asChild>
        <Link href="/#projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Link>
      </Button>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Left Column: Image */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border bg-muted shadow-sm">
            {project.thumbnailUrl ? (
                 <Image
                    src={project.thumbnailUrl}
                    alt={project.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                />
            ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                    No Image
                </div>
            )}
        </div>

        {/* Right Column: Info */}
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2">{project.name}</h1>
                <div className="flex flex-wrap gap-2 mt-4">
                    {techTags.map((tag, i) => (
                        <Badge key={i} variant="secondary">{tag}</Badge>
                    ))}
                </div>
            </div>

            <div className="prose dark:prose-invert max-w-none text-muted-foreground">
                <p className="whitespace-pre-wrap leading-relaxed">{project.description}</p>
            </div>

            <div className="flex flex-wrap gap-4 mt-auto pt-4">
                {project.demoUrl && (
                    <Button asChild>
                        <Link href={project.demoUrl} target="_blank">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View Live Demo
                        </Link>
                    </Button>
                )}
                {project.repoUrl && (
                    <Button variant="outline" asChild>
                        <Link href={project.repoUrl} target="_blank">
                            <Github className="mr-2 h-4 w-4" />
                            View Source
                        </Link>
                    </Button>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
