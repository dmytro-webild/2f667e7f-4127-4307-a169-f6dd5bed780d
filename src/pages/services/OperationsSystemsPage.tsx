import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function OperationsSystemsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Operations & Systems Architecture",
    "serviceType": "Business Operations & Systems Optimization",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "Architecture and refinement of core business workflows, CRM infrastructure, standard operating procedures, and operational reporting.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="Operations & Systems Architecture | Business Workflows & SOPs | The DCG Team"
        description="Streamline business operations, CRM systems, client onboarding, and SOP documentation with The Dean Consulting Group's operational architecture solutions."
        keywords="business operations, operations systems, SOP development, CRM management, process optimization, workflow architecture, operational reporting, client onboarding systems"
        canonicalPath="/services/operations-systems"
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
            Operations & Systems Architecture
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Refining the operational infrastructure of enterprise organizations through clear workflow engineering, CRM architecture, SOP playbooks, and automated administrative systems.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=Systems & Automation: Foundation (Custom Pricing)" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Request Systems Assessment
            </a>
            <a href="/pricing#systems-automation" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              View Systems Plans
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              OPERATIONAL SOLUTIONS
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Systematic Efficiency & Scalability
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              We design, build, and maintain the operational systems that eliminate friction and allow team members to perform at full capacity.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Business Process Audit",
                desc: "Full evaluation of existing workflows to identify bottlenecks, redundancies, and automation opportunities.",
              },
              {
                title: "SOP Development",
                desc: "Creating standardized operating procedures and training documentation for consistent quality control.",
              },
              {
                title: "CRM Architecture",
                desc: "Custom configuration and optimization of HighLevel, HubSpot, Salesforce, and custom CRM systems.",
              },
              {
                title: "Client Onboarding Systems",
                desc: "Automated onboarding sequences, intake forms, contract execution, and initial client portal setup.",
              },
              {
                title: "Operational Reporting",
                desc: "KPI dashboards, departmental metrics, team productivity reports, and leadership analytics.",
              },
              {
                title: "Digital Filing & Cloud Org",
                desc: "Structuring Google Workspace, OneDrive, Notion, or ClickUp file hierarchies for seamless security.",
              },
              {
                title: "Process Optimization",
                desc: "Eliminating redundant manual steps to accelerate turnaround times across client deliverables.",
              },
              {
                title: "Vendor Management",
                desc: "Consolidating software licenses, vendor contracts, and external partner accountability.",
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
          title="Operations & Systems FAQ"
          items={[
            {
              title: "What CRM platforms do you specialize in?",
              description: "We work extensively with HighLevel, HubSpot, Salesforce, ActiveCampaign, and custom database integrations.",
            },
            {
              title: "How long does an operational audit take?",
              description: "Typical business process audits take between 7 to 14 days, culminating in a comprehensive improvement roadmap.",
            },
          ]}
        />
      </section>
    </>
  );
}
