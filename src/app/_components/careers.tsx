"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { careerStats, jobRoles } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

export default function Careers() {
  const { t } = useLanguage();

  return (
    <section id="careers">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('careersTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {careerStats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <CardTitle className="text-3xl text-secondary font-bold">{stat.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{t(stat.labelKey)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('careersJobsTitle')}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            {jobRoles.map((roleKey, index) => (
              <Badge key={index} variant="outline" className="text-sm px-3 py-1 border-secondary text-secondary">{t(roleKey)}</Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
