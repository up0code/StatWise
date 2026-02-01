"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { applicationAreas } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

export default function Applications() {
  const { t } = useLanguage();

  return (
    <section id="applications" className="bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('applicationsTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {applicationAreas.map((area, index) => (
            <Card key={index} className="text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary text-secondary-foreground mb-4">
                  <area.icon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline">{t(area.titleKey)}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{t(area.descriptionKey)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
