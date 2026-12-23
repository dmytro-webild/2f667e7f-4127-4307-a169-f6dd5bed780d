export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/services/executive-support', label: 'Executive Support', pageFile: 'services/ExecutiveSupportPage' },
  { path: '/services/operations-systems', label: 'Operations & Systems', pageFile: 'services/OperationsSystemsPage' },
  { path: '/services/project-management', label: 'Project Management', pageFile: 'services/ProjectManagementPage' },
  { path: '/services/marketing-advertising', label: 'Marketing & Advertising', pageFile: 'services/MarketingAdvertisingPage' },
  { path: '/services/social-media-content', label: 'Social Media & Content', pageFile: 'services/SocialMediaContentPage' },
  { path: '/services/ai-automation-technology', label: 'AI & Automation Tech', pageFile: 'services/AiAutomationTechnologyPage' },
  { path: '/services/business-consulting', label: 'Business Consulting', pageFile: 'services/BusinessConsultingPage' },
  { path: '/services/specialized-support', label: 'Specialized Support', pageFile: 'services/SpecializedSupportPage' },
  { path: '/pricing', label: 'Plans & Pricing', pageFile: 'PricingPage' },
  { path: '/full-scale', label: 'Full Scale', pageFile: 'FullScalePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/contact', label: "Let's Talk", pageFile: 'ContactPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPage' },
  { path: '/terms', label: 'Terms of Use', pageFile: 'TermsPage' },
];
