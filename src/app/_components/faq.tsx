"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

export default function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('faqTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-base text-left">{t(item.questionKey)}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {t(item.answerKey)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
