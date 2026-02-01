"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { caseStudies } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

export default function CaseStudies() {
  const { t } = useLanguage();
  return (
    <section id="case-studies" className="bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('caseStudiesTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <Tabs defaultValue="healthcare" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            <TabsTrigger value="healthcare">{t('csTab1')}</TabsTrigger>
            <TabsTrigger value="business">{t('csTab2')}</TabsTrigger>
            <TabsTrigger value="social">{t('csTab3')}</TabsTrigger>
            <TabsTrigger value="engineering">{t('csTab4')}</TabsTrigger>
          </TabsList>
          
          {Object.entries(caseStudies).map(([key, study]) => (
            <TabsContent key={key} value={key} className="bg-card p-6 rounded-md shadow-sm mt-4">
              <h3 className="text-lg font-bold mb-4 font-headline">{t(study.titleKey)}</h3>
              <div className="space-y-3">
                <p><strong className="text-secondary">{t('csProblem')}:</strong> {t(study.problemKey)}</p>
                <p><strong className="text-secondary">{t('csMethod')}:</strong> {t(study.methodKey)}</p>
                <p><strong className="text-secondary">{t('csOutcome')}:</strong> {t(study.outcomeKey)}</p>
                <p><strong className="text-secondary">{t('csImpact')}:</strong> {t(study.impactKey)}</p>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
