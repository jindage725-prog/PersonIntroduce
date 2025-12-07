'use client';

import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { dict } = useLanguage();

  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          {dict.footer.builtWith}
          <br />
          © {new Date().getFullYear()} Jin. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
