import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function ProjectManagementPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Project & Team Management",
    "serviceType": "Project Management & Operational Governance",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "End-to-end project oversight, vendor governance, cross-functional team coordination, and organizational accountability.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="Project & Team Management Services | Operational Governance | The DCG Team"
        description="End-to-end project oversight, cross-functional team coordination, vendor management, and event execution from The Dean Consulting Group."
        keywords="project management services, team management, vendor management, team coordination, project oversight, event management, project milestone tracking"
        canonicalPath="/services/project-management"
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
            Project & Team Management
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Ensuring high-priority enterprise initiatives are executed on time, on budget, and to exact quality standards with dedicated project oversight.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=Custom Project: Team Buildout" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Discuss Project Oversight
            </a>
            <a href="/pricing#custom-projects" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              Explore Project Scopes
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Core Solutions */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              PROJECT SCOPE
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Hands-On Organizational Governance
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              From product launches to complex multi-department rollouts, we ensure clear timelines, deliverables, and team accountability.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Project Milestone Oversight",
                desc: "Structuring Gantt charts, sprint cycles, task dependencies, and milestone tracking in Asana, Monday, or ClickUp.",
              },
              {
                title: "Cross-Functional Team Coordination",
                desc: "Facilitating standups, status syncs, and clear communications between internal departments and external partners.",
              },
              {
                title: "Vendor & Partner Governance",
                desc: "Managing external contractors, agencies, freelancers, and software providers to guarantee deliverable alignment.",
              },
              {
                title: "Hiring & Onboarding Logistics",
                desc: "Screening candidates, structuring interviews, preparing contracts, and managing onboarding checklists.",
              },
              {
                title: "Launch & Event Management",
                desc: "Complete operational planning, vendor coordination, venue logistics, and day-of management for major business events.",
              },
              {
                title: "Accountability & Task Tracking",
                desc: "Proactive follow-up across all team members so commitments are met without micro-management by leadership.",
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
          title="Project Management FAQ"
          items={[
            {
              title: "Do you offer single project scoping as well as ongoing project management?",
              description: "Yes. We scope individual project initiatives (e.g. event execution, company rebrands) as well as ongoing monthly management.",
            },
          ]}
        />
      </section>
    </>
  );
}
