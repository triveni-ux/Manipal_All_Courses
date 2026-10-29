import React, { lazy, Suspense } from 'react';
import { Hero } from '../components/home/Hero';
import { TrustBar } from '../components/home/TrustBar';
import { CourseTabs } from '../components/home/CourseTabs';

const Impact = lazy(() => import('../components/home/Impact').then(m => ({ default: m.Impact })));
const Placement = lazy(() => import('../components/home/Placement').then(m => ({ default: m.Placement })));
const Features = lazy(() => import('../components/home/Features').then(m => ({ default: m.Features })));
const Universities = lazy(() => import('../components/home/Universities').then(m => ({ default: m.Universities })));
const FaqSection = lazy(() => import('../components/home/FaqSection').then(m => ({ default: m.FaqSection })));
const CtaBanner = lazy(() => import('../components/home/CtaBanner').then(m => ({ default: m.CtaBanner })));

export function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustBar />
      <CourseTabs />
      <Suspense fallback={<div className="h-40" />}>
        <Impact />
        <Placement />
        <Features />
        <Universities />
        <FaqSection />
        <CtaBanner />
      </Suspense>
    </div>
  );
}
