"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";

export default function WhatIs() {
  const whatIsImage = PlaceHolderImages.find(p => p.id === 'what-is');
  const { t } = useLanguage();

  return (
    <section id="what-is" className="bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('whatIsTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-4 text-base text-muted-foreground">
            <p><strong className="text-foreground">{t('whatIsP1Strong')}</strong> {t('whatIsP1')}</p>
            <p>{t('whatIsP2')}</p>
            <p>{t('whatIsP3')}</p>
            <p className="text-foreground font-semibold">{t('whatIsP4')}</p>
          </div>

          {whatIsImage && (
             <Card className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <CardContent className="p-0">
                <Image
                  src={whatIsImage.imageUrl}
                  alt={whatIsImage.description}
                  width={600}
                  height={400}
                  className="object-cover w-full h-auto"
                  data-ai-hint={whatIsImage.imageHint}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
