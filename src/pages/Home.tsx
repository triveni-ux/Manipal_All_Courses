import React from 'react';
import { Hero } from '../components/home/Hero';
import { TrustBar } from '../components/home/TrustBar';
import { CourseTabs } from '../components/home/CourseTabs';
import { Impact } from '../components/home/Impact';
import { Placement } from '../components/home/Placement';
import { Features } from '../components/home/Features';
import { HiringPartners } from '../components/home/HiringPartners';
import { Universities } from '../components/home/Universities';
import { FaqSection } from '../components/home/FaqSection';
import { CtaBanner } from '../components/home/CtaBanner';

export function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustBar />
      <CourseTabs />
      <Impact />
      <Placement />
      <Features />
      <HiringPartners />
      <Universities />
      <FaqSection />
      <CtaBanner />
    </div>
  );
}
