'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, FolderGit2, Briefcase, User, LogOut, Languages, Eye } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export function AdminSidebar({ onSignOut }: { onSignOut: () => Promise<void> }) {
  const pathname = usePathname();
  const { dict, toggleLanguage, language } = useLanguage();

  const links = [
    {
      href: "/admin",
      label: dict.admin.dashboard,
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/admin/profile",
      label: dict.admin.profile,
      icon: User,
    },
    {
      href: "/admin/projects",
      label: dict.admin.projects,
      icon: FolderGit2,
    },
    {
      href: "/admin/experience",
      label: dict.admin.experience,
      icon: Briefcase,
    },
  ];

  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6 justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="">Jin.CMS</span>
        </Link>
        <Button variant="ghost" size="icon" onClick={toggleLanguage} title="Switch Language">
            <Languages className="h-4 w-4" />
            <span className="sr-only">Switch Language</span>
            <span className="ml-1 text-xs font-bold">{language === 'en' ? 'EN' : '中'}</span>
        </Button>
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {links.map((link) => {
            const isActive = link.exact 
                ? pathname === link.href
                : pathname.startsWith(link.href);
            
            return (
                <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                        isActive ? "bg-muted text-primary" : "text-muted-foreground"
                    )}
                >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto p-4 space-y-2">
        <Button variant="outline" className="w-full justify-start gap-2" asChild>
            <Link href="/" target="_blank">
                <Eye className="h-4 w-4" />
                {dict.admin.viewSite}
            </Link>
        </Button>
        <form action={onSignOut}>
            <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive">
                <LogOut className="h-4 w-4" />
                {dict.admin.signOut}
            </Button>
        </form>
      </div>
    </div>
  );
}
