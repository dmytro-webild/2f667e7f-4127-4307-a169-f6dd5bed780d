export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/pricing', label: 'Plans & Pricing', pageFile: 'PricingPage' },
  { path: '/full-scale', label: 'Full Scale', pageFile: 'FullScalePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/contact', label: "Let's Talk", pageFile: 'ContactPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPage' },
  { path: '/terms', label: 'Terms of Use', pageFile: 'TermsPage' },
];
