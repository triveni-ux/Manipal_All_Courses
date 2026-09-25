/**
 * Central University & MBA Course Configuration
 * 
 * Maps each partner university to its official source program page on https://marvelleducation.com/,
 * holds verified monthly EMI starting amounts, and dynamically computes upcoming batch start dates.
 * 
 * Easy to update later from this single central configuration object.
 */

export interface UniversityMbaConfig {
  id: string;
  name: string;
  aliases: string[];
  sourceUrl: string;
  emiMonthly: string | null;
  emiDisplay: string;
  notes?: string;
}

/**
 * University-to-source-page and EMI mapping for MBA programmes.
 * Source pages verified on https://marvelleducation.com/
 */
export const MBA_UNIVERSITY_CONFIG: Record<string, UniversityMbaConfig> = {
  'manipal-jaipur': {
    id: 'manipal-jaipur',
    name: 'Manipal University Jaipur',
    aliases: ['Manipal University Jaipur', 'MUJ', 'Manipal Online', 'Manipal Jaipur'],
    sourceUrl: 'https://marvelleducation.com/universities/manipal-university-jaipur/online-mba',
    emiMonthly: '2,500',
    emiDisplay: '₹2,500/month',
    notes: 'Sourced from Marvell Education MUJ Online MBA: Minimum EMI ₹2,500/month (6-36 Months)'
  },
  'amity-online': {
    id: 'amity-online',
    name: 'Amity University Online',
    aliases: ['Amity University Online', 'Amity Online', 'Amity University', 'Amity'],
    sourceUrl: 'https://marvelleducation.com/universities/amity-university-online/online-mba/',
    emiMonthly: '8,906',
    emiDisplay: '₹8,906/month',
    notes: 'Sourced from Marvell Education Amity Online MBA: 24 Months No-Cost EMI ₹8,906/month'
  },
  'arka-jain': {
    id: 'arka-jain',
    name: 'Arka Jain University',
    aliases: ['Arka Jain University', 'Arka Jain', 'AJU'],
    sourceUrl: 'https://marvelleducation.com/universities/arka-jain-university-online/online-mba/',
    emiMonthly: '4,166',
    emiDisplay: '₹4,166/month',
    notes: 'Sourced from Marvell Education Arka Jain Online MBA: EMI Option Starting From ₹4,166/month'
  },
  'lpu-online': {
    id: 'lpu-online',
    name: 'Lovely Professional University',
    aliases: ['Lovely Professional University', 'LPU Online', 'LPU', 'Lovely University Online'],
    sourceUrl: 'https://marvelleducation.com/universities/lovely-university-online/online-mba',
    emiMonthly: '6,733',
    emiDisplay: '₹6,733/month',
    notes: 'Sourced from Marvell Education LPU Online MBA: 24-Month No Cost EMI ₹6,733/month'
  },
  'sikkim-manipal': {
    id: 'sikkim-manipal',
    name: 'Sikkim Manipal University',
    aliases: ['Sikkim Manipal University', 'SMU', 'SMU Online'],
    sourceUrl: 'https://marvelleducation.com/universities/sikkim-manipal-university/online-mba',
    emiMonthly: null,
    emiDisplay: 'Contact for EMI',
    notes: 'Source page unavailable on Marvell Education; fallback to Contact for EMI'
  }
};

/**
 * Calculates the next upcoming Monday relative to the user's current date.
 * If today is Monday, it automatically rolls over to the next Monday (+7 days).
 * Formats as: "Monday, DD MMM YYYY", e.g. "Monday, 28 Sep 2026"
 */
export function getNextUpcomingMonday(from: Date = new Date()): string {
  const date = new Date(from);
  const day = date.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  
  // Calculate days until next Monday (if today is Monday, roll over to the following Monday)
  const daysUntilNextMonday = ((1 - day + 7) % 7) || 7;
  const nextMonday = new Date(date);
  nextMonday.setDate(date.getDate() + daysUntilNextMonday);

  const dayOfMonth = String(nextMonday.getDate()).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[nextMonday.getMonth()];
  const year = nextMonday.getFullYear();

  return `Monday, ${dayOfMonth} ${month} ${year}`;
}

/**
 * Normalizes university name and looks up its configuration.
 */
export function getUniversityMbaConfig(universityName: string): UniversityMbaConfig | undefined {
  if (!universityName) return undefined;
  const clean = universityName.trim().toLowerCase();

  for (const config of Object.values(MBA_UNIVERSITY_CONFIG)) {
    if (config.name.toLowerCase() === clean) return config;
    if (config.aliases.some(alias => alias.toLowerCase() === clean)) return config;
    if (clean.includes(config.name.toLowerCase()) || config.name.toLowerCase().includes(clean)) return config;
  }

  // Fallbacks by keywords
  if (clean.includes('manipal jaipur') || clean.includes('muj')) return MBA_UNIVERSITY_CONFIG['manipal-jaipur'];
  if (clean.includes('amity')) return MBA_UNIVERSITY_CONFIG['amity-online'];
  if (clean.includes('arka jain')) return MBA_UNIVERSITY_CONFIG['arka-jain'];
  if (clean.includes('lovely') || clean.includes('lpu')) return MBA_UNIVERSITY_CONFIG['lpu-online'];
  if (clean.includes('sikkim') || clean.includes('smu')) return MBA_UNIVERSITY_CONFIG['sikkim-manipal'];

  return undefined;
}

/**
 * Returns formatted EMI string for a university:
 * "₹XX/month" if available, or "Contact for EMI" if not available.
 */
export function getUniversityEmi(universityName: string): string {
  const config = getUniversityMbaConfig(universityName);
  if (config && config.emiDisplay) {
    return config.emiDisplay;
  }
  return 'Contact for EMI';
}

/**
 * Returns dynamic Batch Start Date formatted as "Monday, DD MMM YYYY".
 */
export function getDynamicBatchDate(): string {
  return getNextUpcomingMonday();
}
