import React, { useMemo, useEffect, lazy, Suspense } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { COURSES } from '../data/courses';
import { UNIVERSITY_ALIAS_MAP, UNIVERSITY_PROFILES } from '../data/universities';

const UniversityCourses = lazy(() =>
  import('../components/UniversityCourses').then((m) => ({ default: m.UniversityCourses }))
);

export function University() {
  const { code } = useParams<{ code: string }>();

  const normalizedCode = code?.toLowerCase().trim().replace(/\/$/, '') || '';
  const canonicalSlug = UNIVERSITY_ALIAS_MAP[normalizedCode];
  const universityInfo = canonicalSlug ? UNIVERSITY_PROFILES[canonicalSlug] : undefined;

  // Redirect shorthand aliases to canonical slug
  if (canonicalSlug && normalizedCode !== canonicalSlug) {
    return <Navigate to={`/university/${canonicalSlug}`} replace />;
  }

  const universityCourses = useMemo(() => {
    if (!universityInfo) return [];
    if (universityInfo.courses && universityInfo.courses.length > 0) {
      return universityInfo.courses;
    }
    return COURSES.filter((course) => course.universityCode === universityInfo.code);
  }, [universityInfo]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [canonicalSlug]);

  // Dynamic SEO Metadata & JSON-LD Structured Data
  useEffect(() => {
    if (!universityInfo) return;

    const prevTitle = document.title;
    document.title = universityInfo.seoTitle;

    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaTag('name', 'description', universityInfo.seoDescription);
    setMetaTag('name', 'keywords', universityInfo.seoKeywords);
    setMetaTag('property', 'og:title', universityInfo.seoTitle);
    setMetaTag('property', 'og:description', universityInfo.seoDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', universityInfo.canonicalUrl);

    const scriptId = 'university-page-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollegeOrUniversity',
      name: universityInfo.name,
      description: universityInfo.seoDescription,
      url: universityInfo.canonicalUrl,
      sameAs: universityInfo.officialUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: universityInfo.location,
        addressCountry: 'IN',
      },
    });

    return () => {
      document.title = prevTitle;
      document.getElementById(scriptId)?.remove();
    };
  }, [universityInfo]);

  if (!universityInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#1A1A1A] mb-4">University Not Found</h1>
          <p className="text-[#666666] mb-8">The university code "{code}" could not be found.</p>
          <Link to="/courses" className="text-[#F26522] font-bold hover:underline">
            View All Programs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Hero Section */}
      <section
        className={`bg-gradient-to-r ${universityInfo.theme} pt-20 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden`}
      >
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
          <div className="absolute top-1/2 left-10 w-32 h-32 rounded-full border-[20px] border-white/20"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-32 h-32 md:w-48 md:h-48 bg-white rounded-2xl shadow-xl flex items-center justify-center p-4 flex-shrink-0">
              <img
                src={universityInfo.logo}
                alt={`${universityInfo.name} Logo`}
                className="max-w-full max-h-full object-contain"
                loading="lazy"
                width="192"
                height="192"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="text-center md:text-left text-white">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{universityInfo.name}</h1>
              <p className="text-lg md:text-xl opacity-90 max-w-3xl mb-6">
                {universityInfo.description}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {universityInfo.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold border border-white/30"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Programs Offered by {universityInfo.code}
            </h2>
            <p className="text-[#666666] text-lg">
              Explore our comprehensive range of UGC-entitled online degree programs.
            </p>
          </div>

          <Suspense fallback={<div className="h-40 flex items-center justify-center">Loading Programs...</div>}>
            <UniversityCourses courses={universityCourses} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
