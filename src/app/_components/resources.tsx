"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Book, GraduationCap, Laptop } from "lucide-react";
import { resourceLinks } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

export default function Resources() {
  const { t } = useLanguage();

  return (
    <section id="resources">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('resourcesTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Book className="h-6 w-6 text-secondary" />
                {t('resTextbooksTitle')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {resourceLinks.textbooks.map((book, index) => (
                  <li key={index} className="border-b pb-3 last:border-b-0 last:pb-0">
                    <Link href={book.url} className="text-secondary hover:underline">{t(book.titleKey)}</Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <Laptop className="h-6 w-6 text-secondary" />
                  {t('resSoftwareTitle')}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {resourceLinks.software.map((tool, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">{tool}</Badge>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <GraduationCap className="h-6 w-6 text-secondary" />
                  {t('resCoursesTitle')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {resourceLinks.courses.map((course, index) => (
                    <li key={index} className="border-b pb-3 last:border-b-0 last:pb-0">
                       <Link href={course.url} className="text-secondary hover:underline">{t(course.titleKey)}</Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
