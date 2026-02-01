import Header from '@/app/_components/header';
import Hero from '@/app/_components/hero';
import WhatIs from '@/app/_components/what-is';
import Applications from '@/app/_components/applications';
import Process from '@/app/_components/process';
import Tools from '@/app/_components/tools';
import InteractiveDemo from '@/app/_components/interactive-demo';
import CaseStudies from '@/app/_components/case-studies';
import Resources from '@/app/_components/resources';
import Calculators from '@/app/_components/calculators';
import Careers from '@/app/_components/careers';
import Newsletter from '@/app/_components/newsletter';
import Faq from '@/app/_components/faq';
import Contact from '@/app/_components/contact';
import Footer from '@/app/_components/footer';
import PersonalizedLearning from '@/app/_components/personalized-learning';
import AdminFab from './_components/admin-fab';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <WhatIs />
        <PersonalizedLearning />
        <Applications />
        <Process />
        <Tools />
        <InteractiveDemo />
        <CaseStudies />
        <Resources />
        <Calculators />
        <Careers />
        <Newsletter />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <AdminFab />
    </div>
  );
}
