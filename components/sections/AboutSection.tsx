'use client';

import Markdown from 'react-markdown';
import { useLanguage } from "@/lib/language-context";

export function AboutSection({ profile }: { profile: any }) {
  const { dict } = useLanguage();

  if (!profile?.about) return null;

  return (
    <section id="about" className="container py-12 md:py-24 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">{dict.nav.about}</h2>
        <article className="prose prose-slate dark:prose-invert prose-lg mx-auto">
            <Markdown>{profile.about}</Markdown>
        </article>
      </div>
    </section>
  );
}
