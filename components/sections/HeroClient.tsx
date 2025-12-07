'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function HeroClient({ profile }: { profile: any }) {
  const { dict } = useLanguage();

  return (
    <section className="container pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        
        {/* Left: Text Content */}
        <div className="flex flex-col items-start gap-6 max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl">
            {profile?.name ? `Hi, I'm ${profile.name}.` : dict.hero.greeting}
          </h1>
          
          <p className="text-xl text-muted-foreground font-medium leading-relaxed">
            {profile?.slogan || dict.hero.role}
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
             <Button size="lg" className="rounded-full px-8" asChild>
              <Link href="#about">
                More About Me <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            
            <div className="flex items-center gap-2">
                {profile?.email && (
                    <Button variant="ghost" size="icon" asChild className="rounded-full">
                        <Link href={`mailto:${profile.email}`}>
                            <Mail className="h-5 w-5" />
                        </Link>
                    </Button>
                )}
            </div>
          </div>
        </div>

        {/* Right: Avatar */}
        <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-20 blur-2xl" />
            <Avatar className="h-40 w-40 md:h-64 md:w-64 border-4 border-background shadow-xl">
                <AvatarImage src={profile?.avatarUrl} alt={profile?.name} className="object-cover" />
                <AvatarFallback className="text-4xl">{profile?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
        </div>

      </div>
    </section>
  );
}
