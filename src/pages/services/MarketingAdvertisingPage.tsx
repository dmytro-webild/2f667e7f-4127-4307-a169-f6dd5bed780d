import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function MarketingAdvertisingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Marketing & Digital Advertising Solutions",
    "serviceType": "Digital Marketing & Customer Acquisition",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "Data-driven advertising campaigns, market research, Google Ads, Meta Ads, commercial creative production, and automated lead funnels.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="Marketing & Digital Advertising Solutions | Customer Acquisition | The DCG Team"
        description="Data-driven marketing, Google Ads, Meta Ads management, commercial creative, and high-converting customer acquisition lead funnels."
        keywords="digital marketing services, google ads management, meta ads management, business advertising, lead funnels, customer acquisition, commercial creative production"
        canonicalPath="/services/marketing-advertising"
        schemaData={serviceSchema}
      />

      <ParticleDriftStage variant="drift" />

      {/* Hero */}
      <section className="relative py-[calc(var(--section-space)*1.1)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-4">
            DEDICATED SERVICE OFFERING
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            Marketing & Digital Advertising
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Engineered customer acquisition campaigns designed to generate high-intent leads, build brand equity, and deliver measurable revenue return.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=Marketing & Advertising (Custom Engagement)" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Request Marketing Proposal
            </a>
            <a href="/pricing#marketing-advertising" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              View Marketing Pricing
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              ACQUISITION ENGINE
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Multi-Channel Growth Solutions
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              We connect high-impact creative strategy with granular data analysis across paid, owned, and earned media channels.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Google & Search Ads",
                desc: "High-intent keyword campaigns, Google Local Services, Retargeting, and Performance Max management.",
              },
              {
                title: "Meta & Social Advertising",
                desc: "Targeted Facebook and Instagram ad funnels, lookalike audiences, and creative testing.",
              },
              {
                title: "Market Intelligence",
                desc: "Competitor positioning analysis, audience demographic studies, and search demand mapping.",
              },
              {
                title: "Lead Funnel Architecture",
                desc: "Designing high-converting landing pages, lead magnet funnels, and automated CRM lead distribution.",
              },
              {
                title: "Commercial Video Creative",
                desc: "High-production video ads, direct response video scripts, and visual brand assets.",
              },
              {
                title: "Copywriting & Messaging",
                desc: "Value proposition refinement, compelling offer creation, and multi-channel ad copy.",
              },
              {
                title: "Conversion Optimization",
                desc: "A/B testing, landing page speed enhancements, form friction reduction, and UI/UX refinements.",
              },
              {
                title: "Performance Analytics",
                desc: "Transparent multi-attribution reporting, return on ad spend (ROAS) tracking, and KPI reviews.",
              },
            ].map((item, idx) => (
              <BlurReveal key={item.title} delay={0.05 * idx} className="kit-card flex flex-col p-6">
                <span className="font-mono text-accent text-[length:var(--text-small)]">{`[ 0${idx + 1} ]`}</span>
                <h3 className="mt-3 text-[length:var(--text-h3)] font-heading font-light text-foreground">{item.title}</h3>
                <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{item.desc}</p>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-[var(--section-space)]">
        <FaqPaperAccordion
          title="Marketing & Advertising FAQ"
          items={[
            {
              title: "Are advertising ad spend costs included in your management fee?",
              description: "No. Third-party ad spend paid to platforms like Google and Meta is separate and paid directly to the ad network.",
            },
          ]}
        />
      </section>
    </>
  );
}
