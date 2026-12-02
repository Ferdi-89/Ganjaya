/**
 * Single source of truth for the Politeknik Negeri Padang × GANJAYA
 * International Internship Program Cambodia 2027 landing page.
 *
 * HOW TO CONFIGURE THE REGISTRATION LINK:
 * Option A (Recommended for Vercel / deployment):
 *   Set `VITE_REGISTRATION_URL` in `.env.local` or Vercel Environment Variables
 *   (e.g., `VITE_REGISTRATION_URL=https://forms.gle/your-form-id`).
 *
 * Option B (Direct edit in code):
 *   Paste the official Google Form URL inside `DEFAULT_REGISTRATION_URL` below.
 *   When left empty, clicking "REGISTER HERE" opens an accessible application
 *   readiness & direct WhatsApp registration dialog instead of a broken `#` link.
 */
export const DEFAULT_REGISTRATION_URL = 'https://forms.gle/JZfeKGYF1fQf1PcA8';

const envRegistrationUrl = import.meta.env.VITE_REGISTRATION_URL?.trim() ?? '';
const resolvedRegistrationUrl = envRegistrationUrl || DEFAULT_REGISTRATION_URL.trim();

export interface OverviewItem {
  id: string;
  label: string;
  value: string;
  icon: 'building' | 'pin' | 'users' | 'clock' | 'calendar';
}

export interface BenefitItem {
  id: string;
  number: string;
  title: string;
  detail: string;
  icon: 'plane' | 'bed' | 'utensils' | 'shirt' | 'heartPulse' | 'globe';
}

export interface DateMilestone {
  id: string;
  step: string;
  label: string;
  value: string;
  note: string;
}

export const programConfig = {
  registrationUrl: resolvedRegistrationUrl,
  isRegistrationUrlConfigured: /^https?:\/\//i.test(resolvedRegistrationUrl),

  institution: 'POLITEKNIK NEGERI PADANG',
  hostCompany: 'GANJAYA',
  partnershipShort: 'POLITEKNIK NEGERI PADANG × GANJAYA',
  partnershipFull: 'POLITEKNIK NEGERI PADANG × GANJAYA CAMBODIA',

  programTitle: 'International Internship Program',
  programHighlight: 'CAMBODIA 2027',
  badgeLabel: 'FULLY FUNDED INTERNSHIP',
  tagline: '“YOUR CAREER, YOUR GLOBAL JOURNEY!”',

  quota: 67,
  quickFacts: [
    { id: 'participants', value: '67', label: 'Participants' },
    { id: 'departure', value: 'Jan 2027', label: 'Departure' },
    { id: 'duration', value: '~1 Semester', label: 'Duration' },
  ],

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Overview', href: '#overview' },
    { label: 'Requirements', href: '#requirements' },
    { label: 'Benefits', href: '#benefits' },
    { label: 'Dates', href: '#dates' },
  ],

  aboutHeading: 'About the program',
  aboutDescription:
    'An exciting opportunity for Politeknik Negeri Padang students to gain international work experience, develop professional skills, and explore a new working environment through an internship program with GANJAYA in Cambodia.',

  overviewHeading: 'Program overview',
  quotaLabel: 'AVAILABLE QUOTA',
  quotaUnit: 'PARTICIPANTS',
  overviewItems: [
    {
      id: 'host-company',
      label: 'HOST COMPANY',
      value: 'GANJAYA',
      icon: 'building',
    },
    {
      id: 'destination',
      label: 'DESTINATION',
      value: 'Cambodia',
      icon: 'pin',
    },
    {
      id: 'participants',
      label: 'PARTICIPANTS',
      value: 'Students from All Majors',
      icon: 'users',
    },
    {
      id: 'duration',
      label: 'DURATION',
      value: 'Approximately 1 Semester',
      icon: 'clock',
    },
    {
      id: 'departure',
      label: 'DEPARTURE',
      value: 'January 2027',
      icon: 'calendar',
    },
  ] satisfies OverviewItem[],

  requirementsHeading: 'Eligibility & requirements',
  requirements: [
    'Active student of Politeknik Negeri Padang.',
    'Minimum GPA: 3.00.',
    'Open to all academic majors.',
    'Basic English communication skills.',
    'Responsible, disciplined, and motivated.',
    'Willing to adapt to an international working environment.',
  ],

  benefitsHeading: 'Fully funded benefits',
  benefitsSubtitle: 'ALL MAJOR PROGRAM EXPENSES ARE COVERED.',
  benefits: [
    {
      id: 'flights',
      number: '01',
      title: 'International Flight Tickets',
      detail: 'Round-trip air travel between Indonesia and Cambodia.',
      icon: 'plane',
    },
    {
      id: 'accommodation',
      number: '02',
      title: 'Accommodation',
      detail: 'Arranged student housing throughout the placement.',
      icon: 'bed',
    },
    {
      id: 'meals',
      number: '03',
      title: 'Meals',
      detail: 'Daily meal support covered during the internship term.',
      icon: 'utensils',
    },
    {
      id: 'clothing',
      number: '04',
      title: 'Clothing',
      detail: 'Program attire and workplace clothing provisions.',
      icon: 'shirt',
    },
    {
      id: 'healthcare',
      number: '05',
      title: 'Healthcare',
      detail: 'Medical coverage and health support overseas.',
      icon: 'heartPulse',
    },
    {
      id: 'visa',
      number: '06',
      title: 'Visa and Travel Expenses',
      detail: 'Official visa processing and essential travel arrangements.',
      icon: 'globe',
    },
  ] satisfies BenefitItem[],

  datesHeading: 'Important dates',
  dates: [
    {
      id: 'deadline',
      step: '01',
      label: 'REGISTRATION DEADLINE',
      value: 'DECEMBER 2026',
      note: 'Final submission window for prospective applicants.',
    },
    {
      id: 'departure',
      step: '02',
      label: 'DEPARTURE',
      value: 'JANUARY 2027',
      note: 'Scheduled cohort departure from Padang to Cambodia.',
    },
    {
      id: 'duration',
      step: '03',
      label: 'DURATION',
      value: 'APPROXIMATELY 1 SEMESTER',
      note: 'Full international placement term with GANJAYA.',
    },
  ] satisfies DateMilestone[],

  applyEyebrow: 'Your doubt is your loss. Register now !',
  applyHeading: 'APPLY NOW!',
  registerButtonLabel: 'REGISTER HERE',
  contactPerson: 'Leoman Twijaya',
  contactPhoneDisplay: '083152157643',
  whatsappUrl: 'https://wa.me/6283152157643',

  footerSlogan: '“EXPAND YOUR SKILLS. EXPERIENCE THE WORLD. SHAPE YOUR FUTURE.”',
} as const;
