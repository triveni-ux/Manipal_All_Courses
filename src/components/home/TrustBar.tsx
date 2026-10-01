import React from 'react';
import { IMAGES } from '../../data/images';

export function TrustBar() {
  const accreditations = [
    { src: IMAGES.ugc, alt: "UGC Entitled", desc: "Recognized by University Grants Commission" },
    { src: IMAGES.naac, alt: "NAAC A+", desc: "Accredited with A+ Grade by NAAC" },
    { src: IMAGES.nba, alt: "NBA Accredited", desc: "Programs Accredited by NBA" },
    { src: IMAGES.wes, alt: "WES Recognized", desc: "Recognized by World Education Services" },
    { src: IMAGES.qs, alt: "QS World Rankings", desc: "Ranked among top universities globally" },
    { src: IMAGES.nirf, alt: "NIRF Rankings", desc: "Top ranked by Ministry of Education" },
  ];

  return (
    <div className="bg-white border-b border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {accreditations.map((acc, index) => (
            <div key={index} className="flex flex-col items-center justify-center gap-3">
              <img src={acc.src} alt={acc.alt} width="56" height="56" loading="lazy" decoding="async" className="h-14 w-auto object-contain" referrerPolicy="no-referrer" />
              <p className="text-xs text-[#666666] font-medium leading-tight max-w-[140px]">{acc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
