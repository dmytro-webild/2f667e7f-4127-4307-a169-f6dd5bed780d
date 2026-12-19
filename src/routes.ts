export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/pricing', label: 'Plans & Pricing', pageFile: 'PricingPage' },
  { path: '/contact', label: "Let's Talk", pageFile: 'ContactPage' },
];
