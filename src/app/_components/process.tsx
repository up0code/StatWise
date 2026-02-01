"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { statisticalProcess } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

export default function Process() {
  const { t } = useLanguage();
  return (
    <section id="process">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('processTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statisticalProcess.map((step, index) => (
            <Card key={index} className="relative pt-8">
              <div className="absolute -top-5 -left-3 flex items-center justify-center h-12 w-12 rounded-full bg-secondary text-secondary-foreground text-xl font-bold">
                {index + 1}
              </div>
              <CardHeader>
                <CardTitle className="font-headline">{t(step.titleKey)}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{t(step.descriptionKey)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
