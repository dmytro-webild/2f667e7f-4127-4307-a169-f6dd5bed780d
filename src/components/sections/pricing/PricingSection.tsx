import BlurReveal from "@/components/kit/BlurReveal";

type Package = {
  title: string;
  badge: string;
  hours: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const PACKAGES: Package[] = [
  {
    title: "Executive Assistant Packages",
    badge: "RECOMMENDED FOR LEADERSHIP",
    hours: "Flexible Monthly Support",
    description: "Dedicated U.S.-based executive assistant support for inbox management, calendar control, travel planning, and administrative workflow.",
    features: [
      "Dedicated U.S.-based executive assistant",
      "Inbox, calendar & scheduling priority",
      "Meeting agendas, notes & follow-up",
      "Travel itineraries & logistics",
      "Task & deadline tracking",
      "Flexible monthly hours tier"
    ],
    cta: "Inquire About EA Packages",
    featured: true
  },
  {
    title: "Social Media Management",
    badge: "DIGITAL PRESENCE",
    hours: "Monthly Engagement",
    description: "Multi-channel content strategy, brand asset creation, post scheduling, audience engagement, and digital presence amplification.",
    features: [
      "Multi-platform content strategy",
      "Custom graphic & copy creation",
      "Publishing & scheduling automation",
      "Community & engagement monitoring",
      "Performance analytics & reporting",
      "Brand voice alignment"
    ],
    cta: "Explore Social Management"
  },
  {
    title: "Systems & Automation",
    badge: "OPERATIONAL SCALING",
    hours: "Project or Retainer",
    description: "Custom workflow architecture, CRM setup, SOP documentation, and automated lead response engines to eliminate manual friction.",
    features: [
      "Custom CRM architecture & cleanup",
      "Standard Operating Procedure (SOP) library",
      "Lead response & booking automation",
      "Internal communication workflows",
      "Digital asset & filing structure",
      "Tool & platform integrations"
    ],
    cta: "Schedule Systems Audit"
  },
  {
    title: "Custom Enterprise Projects",
    badge: "BESPOKE ADVISORY",
    hours: "Scoped Per Project",
    description: "Targeted strategic audits, special initiatives, launch management, and temporary executive operational leadership.",
    features: [
      "Custom scope & timeline definition",
      "Cross-functional team coordination",
      "Vendor selection & oversight",
      "Operational bottleneck resolution",
      "Executive research & reporting",
      "Dedicated strategic team"
    ],
    cta: "Scope a Custom Project"
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" data-drift="hero" aria-label="Plans & Pricing" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-10 lg:gap-12">
        <div className="kit-card border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-col gap-3">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              SUPPORT BUILT AROUND YOUR BUSINESS
            </BlurReveal>
            <BlurReveal as="h2" words="Flexible Executive Packages & Pricing" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light text-foreground" />
            <BlurReveal as="p" delay={0.12} className="max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
              Whether you require dedicated executive assistant bandwidth, operational systems restructuring, or strategic growth advisory, DCG tailors engagements to your exact scale.
            </BlurReveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((pkg, idx) => (
            <div
              key={idx}
              className={`kit-card flex flex-col justify-between border p-6 backdrop-blur-[14px] transition-all duration-300 ${
                pkg.featured
                  ? "border-primary bg-[color-mix(in_srgb,var(--card)_95%,transparent)] shadow-[0_0_30px_color-mix(in_srgb,var(--primary)_20%,transparent)]"
                  : "border-border bg-[color-mix(in_srgb,var(--card)_80%,transparent)] hover:border-primary/60 hover:bg-card"
              }`}
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary block mb-2">
                  {pkg.badge}
                </span>
                <h3 className="text-[length:var(--text-h3)] font-light text-foreground mb-1">
                  {pkg.title}
                </h3>
                <p className="font-mono text-xs text-primary mb-4">
                  {pkg.hours}
                </p>
                <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground mb-6 border-b border-border pb-4">
                  {pkg.description}
                </p>

                <ul className="flex flex-col gap-2.5 mb-8">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-foreground/90">
                      <span className="text-primary font-mono mt-0.5">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#contact" className={`w-full text-center ${pkg.featured ? "btn-primary" : "btn-secondary"}`}>
                <span>{pkg.cta}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
