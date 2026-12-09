export interface HiringPartner {
  name: string;
  logo: string;
}

export const HIRING_PARTNERS: HiringPartner[] = [
  { name: "Deloitte", logo: "/images/hiring-partners/deloitte.svg" },
  { name: "Accenture", logo: "/images/hiring-partners/accenture.svg" },
  { name: "HDFC Bank", logo: "/images/hiring-partners/hdfc-bank.svg" },
  { name: "ICICI Bank", logo: "/images/hiring-partners/icici-bank.svg" },
  { name: "Amazon", logo: "/images/hiring-partners/amazon.svg" },
  { name: "TCS", logo: "/images/hiring-partners/tcs.svg" },
  { name: "Infosys", logo: "/images/hiring-partners/infosys.svg" },
  { name: "Wipro", logo: "/images/hiring-partners/wipro.svg" },
  { name: "Tata Group", logo: "/images/hiring-partners/tata.svg" },
  { name: "Flipkart", logo: "/images/hiring-partners/flipkart.svg" },
  { name: "Airtel", logo: "/images/hiring-partners/airtel.svg" },
  { name: "EY (Ernst & Young)", logo: "/images/hiring-partners/ernst.svg" },
  { name: "Hindustan Unilever", logo: "/images/hiring-partners/hindustan-unilever.svg" },
  { name: "Bajaj Finserv", logo: "/images/hiring-partners/bajaj-finserv.svg" },
  { name: "Hero MotoCorp", logo: "/images/hiring-partners/hero.svg" },
  { name: "Myntra", logo: "/images/hiring-partners/myntra.svg" },
  { name: "PhonePe", logo: "/images/hiring-partners/phonepe.svg" },
];

export const MCA_HIRING_PARTNERS: HiringPartner[] = [
  { name: "TCS", logo: "/images/hiring-partners/tcs.svg" },
  { name: "Infosys", logo: "/images/hiring-partners/infosys.svg" },
  { name: "Wipro", logo: "/images/hiring-partners/wipro.svg" },
  { name: "HCLTech", logo: "/images/hiring-partners/hcltech.svg" },
  { name: "Accenture", logo: "/images/hiring-partners/accenture.svg" },
  { name: "Cognizant", logo: "/images/hiring-partners/cognizant.svg" },
  { name: "IBM", logo: "/images/hiring-partners/ibm.svg" },
  { name: "Capgemini", logo: "/images/hiring-partners/capgemini.svg" },
];

export const IMAGES = {
  smuLogo: "/images/smu-logo.svg",
  mbaHeroBg: "/images/mba-marketing-hero-bg.webp",
  abd: "/images/manipal-campus.webp",
  ugc: "/images/UGC.svg",
  aicte: "/images/aicte-logo.webp",
  naac: "/images/naac-icon.svg",
  nba: "/images/NBA.jpg.webp",
  wes: "/images/WES-2.svg",
  qs: "/images/QS-2.svg",
  nirf: "/images/NIRF-1.svg",
  mujBuilding: "/images/manipal-campus.webp",
  amityBuilding: "/images/amity-campus.webp",
  arkaJainBuilding: "/images/arkajain-campus.webp",
  lpuBuilding: "/images/lovely-campus.webp",
  glaBuilding: "/images/gla-campus.webp",
  smuCampus: "/images/smu-campus.jpg",
  smuBuilding: "/images/smu-mba.svg",
  amityOnlineLogo: "/images/amity-university-logo.svg",
  arkaJainLogoNew: "/images/arka-jain-logo.webp",
  lpuLogoNew: "/images/lpu-logo.svg",
  onlineManipalLogoNew: "/images/muj_jaipur_logo.svg",
  mujLogo: "/images/muj_jaipur_logo.svg",
  amityLogo: "/images/amity-university-logo.svg",
  arkaJainLogo: "/images/arka-jain-logo.webp",
  lpuLogo: "/images/lpu-logo.svg",
  glaLogo: "/images/gla-online-logo.svg",
  glaOnlineLogo: "/images/gla-online-logo.svg",
  onlineManipalLogo: "/images/muj_jaipur_logo.svg",
  navbarLogo: "/images/muj_jaipur_logo.svg",
  certificate: "/images/smu-certificate.svg",
  brochure: "/brochures/smu-mba.pdf",
  hiringPartners: HIRING_PARTNERS.map(p => p.logo)
};
