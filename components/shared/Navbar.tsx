'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Languages } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Navbar() {
  const { dict, toggleLanguage, language } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block">
              Jin.Dev
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="#about" className="transition-colors hover:text-foreground/80 text-foreground/60">{dict.nav.about}</Link>
            <Link href="#experience" className="transition-colors hover:text-foreground/80 text-foreground/60">{dict.nav.experience}</Link>
            <Link href="#projects" className="transition-colors hover:text-foreground/80 text-foreground/60">{dict.nav.projects}</Link>
            <Link href="#contact" className="transition-colors hover:text-foreground/80 text-foreground/60">{dict.nav.contact}</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Add search or other items here */}
          </div>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleLanguage} title="Switch Language">
                <Languages className="h-4 w-4" />
                <span className="sr-only">Switch Language</span>
                <span className="ml-1 text-xs font-bold">{language === 'en' ? 'EN' : '中'}</span>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="https://github.com" target="_blank">
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="https://twitter.com" target="_blank">
                <Twitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Link>
            </Button>
             <Button variant="ghost" size="icon" asChild>
              <Link href="https://linkedin.com" target="_blank">
                <Linkedin className="h-4 w-4" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
                <Link href="/admin">{dict.nav.login}</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
