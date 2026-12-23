import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function AiAutomationTechnologyPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI, Automation & Technology Infrastructure",
    "serviceType": "Business Automation & Custom Software Engineering",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "Cutting-edge digital infrastructure, custom web & app development, CRM automations, AI assistants, and AI phone solutions.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="AI Solutions, Automation & Web Tech | Business Growth | The DCG Team"
        description="Transform operations with custom AI phone agents, workflow automation, website development, web applications, and CRM software integrations."
        keywords="business automation, AI phone solutions, AI assistants, CRM automation, website development, web app development, tech infrastructure, digital automation"
        canonicalPath="/services/ai-automation-technology"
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
            AI, Automation & Technology
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Modernizing enterprise infrastructure with artificial intelligence, intelligent workflow automations, custom web platforms, and automated voice agents.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=Systems & Automation: Advanced (Custom Pricing)" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Schedule Automation Demo
            </a>
            <a href="/pricing#systems-automation" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              View Technology Tiers
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              TECH STACK CAPABILITIES
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Next-Generation Digital Infrastructure
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              Deploying intelligent tech stacks that replace tedious manual labor with bulletproof digital software engines.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Custom Website Development",
                desc: "High-performance, mobile-optimized React and Vite web architecture with 3D elements and conversion-focused UX.",
              },
              {
                title: "Web & Mobile Applications",
                desc: "Custom customer portals, internal management dashboards, and SaaS application prototypes.",
              },
              {
                title: "AI Voice & Phone Agents",
                desc: "24/7 automated conversational voice receptionists that qualify inbound callers and book calendar appointments.",
              },
              {
                title: "Automated Lead Workflows",
                desc: "Instant SMS response triggers, email drip automation, and lead assignment rules via Zapier and Make.",
              },
              {
                title: "CRM System Integration",
                desc: "Bi-directional database sync between marketing funnels, payment processors, and HighLevel CRM software.",
              },
              {
                title: "AI Business Assistants",
                desc: "Custom trained AI chat assistants for internal employee knowledge search and customer service automated answers.",
              },
            ].map((item, idx) => (
              <BlurReveal key={item.title} delay={0.08 * idx} className="kit-card flex flex-col p-6">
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
          title="AI & Tech FAQ"
          items={[
            {
              title: "How do AI phone and voice solutions work?",
              description: "AI voice agents act as intelligent virtual receptionists that answer incoming phone calls, answer complex questions using your knowledge base, and book appointments directly in your calendar.",
            },
            {
              title: "Can AI automations integrate with our existing software tools?",
              description: "Yes! We build webhooks and custom API integrations connecting tools like HighLevel, Google Workspace, Slack, Stripe, QuickBooks, and custom databases.",
            },
          ]}
        />
      </section>
    </>
  );
}
