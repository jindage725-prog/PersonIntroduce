'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";

export function ExperienceTimelineClient({ experiences }: { experiences: any[] }) {
  const { dict } = useLanguage();

  return (
    <section id="experience" className="container py-8 md:py-12 lg:py-24">
      <h2 className="text-3xl font-bold tracking-tight mb-8">{dict.experience.title}</h2>
      <div className="relative border-l border-muted ml-4 md:ml-6 space-y-8">
        {experiences.length === 0 ? (
             <div className="ml-6 p-4 text-muted-foreground">{dict.experience.empty}</div>
        ) : (
            experiences.map((exp) => (
            <div key={exp.id} className="ml-6 relative group">
                <span className="absolute -left-[37px] top-2 flex h-5 w-5 items-center justify-center rounded-full bg-background border border-primary ring-4 ring-background" />
                <Card className="transition-all hover:border-primary/50">
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div>
                            <CardTitle className="text-xl">{exp.position}</CardTitle>
                            <p className="text-primary font-medium">{exp.company}</p>
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {new Date(exp.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })} - 
                            {exp.endDate ? new Date(exp.endDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : dict.experience.present}
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground whitespace-pre-wrap">{exp.description}</p>
                </CardContent>
                </Card>
            </div>
            ))
        )}
      </div>
    </section>
  );
}
