import abdImage from '../assets/abd-desktop-mba.jpg';

export interface HiringPartner {
  name: string;
  logo: string;
}

export const HIRING_PARTNERS: HiringPartner[] = [
  { name: "HDFC Bank", logo: "/images/hiring-partners/hdfc-bank.svg" },
  { name: "Tata Group", logo: "/images/hiring-partners/tata.svg" },
  { name: "Infosys", logo: "/images/hiring-partners/infosys.svg" },
  { name: "Flipkart", logo: "/images/hiring-partners/flipkart.svg" },
  { name: "Airtel", logo: "/images/hiring-partners/airtel.svg" },
  { name: "EY (Ernst & Young)", logo: "/images/hiring-partners/ernst.svg" },
  { name: "Hindustan Unilever", logo: "/images/hiring-partners/hindustan-unilever.svg" },
  { name: "Bajaj Finserv", logo: "/images/hiring-partners/bajaj-finserv.svg" },
  { name: "Hero MotoCorp", logo: "/images/hiring-partners/hero.svg" },
  { name: "Myntra", logo: "/images/hiring-partners/myntra.svg" },
  { name: "PhonePe", logo: "/images/hiring-partners/phonepe.svg" },
];

export const IMAGES = {
  smuLogo: "/images/smu-logo.svg",
  mbaHeroBg: "/images/mba-marketing-hero-bg.jpg",
  abd: abdImage,
  ugc: "/images/UGC.svg",
  aicte: "/images/aicte-logo.png",
  naac: "/images/naac-icon.svg",
  nba: "/images/NBA.jpg.webp",
  wes: "/images/WES-2.svg",
  qs: "/images/QS-2.svg",
  nirf: "/images/NIRF-1.svg",
  mujBuilding: "/images/manipal-campus.png",
  amityBuilding: "/images/amity-campus.webp",
  arkaJainBuilding: "/images/arkajain-campus.webp",
  lpuBuilding: "/images/lovely-campus.webp",
  smuBuilding: "/images/smu-mba.svg",
  amityOnlineLogo: "/images/amity-university-logo.svg",
  arkaJainLogoNew: "/images/arka-jain-logo.png",
  lpuLogoNew: "/images/lpu-logo.svg",
  onlineManipalLogoNew: "/images/muj_jaipur_logo.svg",
  mujLogo: "/images/muj_jaipur_logo.svg",
  amityLogo: "/images/amity-university-logo.svg",
  arkaJainLogo: "/images/arka-jain-logo.png",
  lpuLogo: "/images/lpu-logo.svg",
  glaLogo: "/images/gla-online-logo.webp",
  glaOnlineLogo: "/images/gla-online-logo.webp",
  onlineManipalLogo: "https://marvelleducation.com/wp-content/uploads/SMU-online-MBA-logo-2.webp",
  navbarLogo: "https://marvelleducation.com/wp-content/uploads/LOGO_29-3cI8tf-1-scaled.webp",
  certificate: "https://marvelleducation.com/wp-content/uploads/SMU1sample-certificate-1.png",
  brochure: "https://marvelleducation.com/wp-content/uploads/Sikkim-Manipal-University-Online-MBA-Brochure-1.pdf",
  hiringPartners: HIRING_PARTNERS.map(p => p.logo)
};
