import React from 'react';
import { IMAGES } from '../../data/images';

const ACCREDITATIONS = [
  { src: IMAGES.ugc, alt: 'UGC Entitled', title: 'UGC Entitled', desc: 'University Grants Commission' },
  { src: IMAGES.naac, alt: 'NAAC Accredited', title: 'NAAC A+ / A++', desc: 'National Assessment Council' },
  { src: IMAGES.nba, alt: 'NBA Accredited', title: 'NBA Accredited', desc: 'Technical Quality Standards' },
  { src: IMAGES.wes, alt: 'WES Recognized', title: 'WES Recognized', desc: 'Global Credential Evaluation' },
  { src: IMAGES.qs, alt: 'QS World Rankings', title: 'QS Ranked', desc: 'International University Ratings' },
  { src: IMAGES.nirf, alt: 'NIRF Rankings', title: 'NIRF Ranked', desc: 'Ministry of Education India' },
];

export function TrustBar() {
  return (
    <section aria-label="University Accreditations" className="bg-slate-50 border-b border-slate-200 py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="lg:max-w-[210px] shrink-0">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Recognized Standards
            </p>
            <p className="text-sm font-medium text-slate-900 mt-0.5">
              Regulatory &amp; ranking bodies across partner institutions
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 flex-1">
            {ACCREDITATIONS.map((acc) => (
              <div
                key={acc.alt}
                className="bg-white border border-slate-200/90 rounded-xl px-3.5 py-3 flex flex-col items-center justify-center text-center gap-2"
              >
                <img
                  src={acc.src}
                  alt={acc.alt}
                  width="56"
                  height="40"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
                <span className="text-[11px] font-medium text-slate-600 leading-tight">
                  {acc.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
