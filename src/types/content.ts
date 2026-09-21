export interface Venture {
  id: string;
  name: string;
  baseline: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  symbol: string;
  metric: string;
  tags: string[];
  logo?: string;
  videoReveal?: string | null;
  status: string;
  pricing?: string;
}

export interface AppProduct {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon?: string;
  glow?: string;
  metrics: string;
  stack: string[];
  status: string;
  linkText?: string;
  linkUrl?: string;
}

export interface CaseStudy {
  id: string;
  ventureId: string;
  ventureName: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  badge: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface LegalContent {
  companyName: string;
  legalStatus: string;
  addressNotice: string;
  urssafNotice: string;
  contactEmail: string;
  complianceEN71: string;
  cookiesPolicy: string;
  privacyPolicy: string;
  refundPolicy: string;
  termsOfService: string;
}

export interface SiteContent {
  general: {
    siteTitle: string;
    holdingName: string;
    tagline: string;
    heroHeadline: string;
    heroDescription: string;
    delayPromise: string;
    statusBadge: string;
    contactEmail: string;
    location: string;
    model3dType: 'procedural' | 'glb';
    customGlbPath?: string;
  };
  ventures: Venture[];
  forge: {
    title: string;
    subtitle: string;
    description: string;
    apps: AppProduct[];
  };
  caseStudies: CaseStudy[];
  faq: FAQItem[];
  legal: LegalContent;
}
