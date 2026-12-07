import React, { lazy, Suspense } from 'react';
import { Hero } from '../components/home/Hero';
import { TrustBar } from '../components/home/TrustBar';
import { Universities } from '../components/home/Universities';

const CourseTabs = lazy(() => import('../components/home/CourseTabs').then(m => ({ default: m.CourseTabs })));
const Features = lazy(() => import('../components/home/Features').then(m => ({ default: m.Features })));
const Placement = lazy(() => import('../components/home/Placement').then(m => ({ default: m.Placement })));
const FaqSection = lazy(() => import('../components/home/FaqSection').then(m => ({ default: m.FaqSection })));
const CtaBanner = lazy(() => import('../components/home/CtaBanner').then(m => ({ default: m.CtaBanner })));

export function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustBar />
      <Universities />
      <Suspense fallback={<div className="h-40" />}>
        <CourseTabs />
        <Features />
        <Placement />
        <FaqSection />
        <CtaBanner />
      </Suspense>
    </div>
  );
}
