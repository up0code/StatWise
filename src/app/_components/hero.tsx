"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const { t } = useLanguage();

  return (
    <section id="home" className="relative h-[60vh] min-h-[400px] sm:h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-white py-0">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-primary/60" />
      <div className="relative z-10 container">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl font-headline">
          {t('heroTitle')}
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-primary-foreground/90">
          {t('heroSubtitle')}
        </p>
        <div className="mt-10">
          <Button asChild size="lg" variant="secondary">
            <Link href="/#what-is">{t('heroButton')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
