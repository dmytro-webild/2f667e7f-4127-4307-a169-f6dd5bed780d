import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function SpecializedSupportPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Specialized Support & Real Estate Operations",
    "serviceType": "Real Estate Operations & Tailored Enterprise Support",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "Tailored operational support for real estate transactions, SOP playbooks, high-touch client intake, and custom enterprise initiatives.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="Specialized Support & Real Estate Operations | The DCG Team"
        description="Tailored real estate transaction coordination, client intake systems, SOP playbooks, and specialized enterprise support solutions."
        keywords="real estate operations, transaction coordination, client intake systems, specialized support, SOP playbooks, real estate virtual assistant, enterprise initiatives"
        canonicalPath="/services/specialized-support"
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
            Specialized & Real Estate Support
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Custom operational support tailored specifically for real estate teams, transaction management, complex workflow builds, and niche enterprise projects.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=FULL SCALE — Flagship Partnership" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Request Specialized Consultation
            </a>
            <a href="/pricing#custom-projects" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              Explore Custom Projects
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              SPECIALIZED CAPABILITIES
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Niche Operational Expertise
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              High-touch execution designed around specific industry workflows and operational models.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Real Estate Transaction Coordination",
                desc: "Managing contract-to-close timelines, document compliance, title coordination, and escrow tracking for brokerages and agents.",
              },
              {
                title: "Listing Management & Marketing",
                desc: "MLS entry, photo organization, property brochures, open house coordination, and multi-channel listing syndication.",
              },
              {
                title: "Client Intake & Qualification Systems",
                desc: "High-touch buyer and seller intake workflows, automated questionnaire routing, and CRM pipeline updates.",
              },
              {
                title: "SOP Playbooks & Documentation",
                desc: "Creating comprehensive operational manuals, video walkthroughs, and step-by-step guides for specialized business units.",
              },
              {
                title: "Executive Transition Support",
                desc: "Assisting newly appointed executives with rapid organizational setup, file migration, and workflow alignment.",
              },
              {
                title: "Custom Enterprise Initiatives",
                desc: "Bespoke projects tailored to unique organizational requirements that fall outside standard service packages.",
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
          title="Specialized Support FAQ"
          items={[
            {
              title: "Do you support real estate professionals nationwide?",
              description: "Yes. Our transaction coordinators and real estate virtual support teams assist brokerages, investment firms, and agents nationwide.",
            },
          ]}
        />
      </section>
    </>
  );
}
