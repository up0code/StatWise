"use client";

import { toolsAndTechniques } from "@/lib/data";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";

export default function Tools() {
  const { t } = useLanguage();

  return (
    <section id="tools" className="bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('toolsTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {toolsAndTechniques.map((tool, index) => (
            <Link 
              key={index} 
              href={tool.href} 
              className="group flex flex-col items-center p-6 bg-card rounded-lg shadow-sm transition-all duration-300 hover:bg-secondary hover:text-secondary-foreground hover:-translate-y-2 no-underline text-card-foreground"
            >
              <tool.icon className="h-10 w-10 mb-4 text-secondary transition-colors group-hover:text-secondary-foreground" />
              <h4 className="font-semibold">{t(tool.nameKey)}</h4>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
