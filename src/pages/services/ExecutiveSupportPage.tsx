import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function ExecutiveSupportPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Executive & Administrative Support",
    "serviceType": "Executive Virtual Assistant & Business Administration",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "High-level executive assistance and administrative solutions engineered to keep leadership organized, prepared, and focused on core priorities nationwide.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="Executive & Administrative Support | Virtual Assistants | The DCG Team"
        description="High-level executive assistance and administrative solutions for CEOs, executives, and business owners across the United States. Inbox, calendar, and task management."
        keywords="executive administrative support, virtual assistants, executive assistant services, business administration, executive calendar management, inbox management, administrative solutions"
        canonicalPath="/services/executive-support"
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
            Executive & Administrative Support
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Dedicated U.S.-based executive assistants engineered to optimize executive time, streamline high-priority communications, and maintain complete operational control for business leaders.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=Dedicated Support: Foundation ($675+/month)" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Schedule Executive Consultation
            </a>
            <a href="/pricing#dedicated-support" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              View Support Packages
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Capabilities Overview */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              CORE CAPABILITIES
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              High-Touch Administrative Governance
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              Our executive assistants seamlessly integrate into your business software and workflows to handle critical daily responsibilities.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Calendar & Scheduling",
                desc: "Complex calendar orchestration, time-blocking, meeting preparation, and timezone coordination for high-stakes leadership.",
              },
              {
                title: "Inbox & Email Management",
                desc: "Email triage, response drafting, priority flagging, and spam filtering to protect executive focus.",
              },
              {
                title: "Client & Stakeholder Comms",
                desc: "Professional client liaison, outreach follow-ups, gatekeeping, and relationship management.",
              },
              {
                title: "Travel & Itinerary Planning",
                desc: "Turnkey travel arrangements, flight bookings, accommodation, Ground transfer, and detailed day-of agendas.",
              },
              {
                title: "Research & Intelligence",
                desc: "Executive summaries, background dossiers, vendor research, and data aggregation for informed decision-making.",
              },
              {
                title: "Meeting Agendas & Notes",
                desc: "Pre-meeting prep materials, real-time minute taking, action item tracking, and task delegation.",
              },
              {
                title: "Document Preparation",
                desc: "Formatting slide decks, compiling reports, preparing board packs, and organizing digital asset filing.",
              },
              {
                title: "Task & Deadline Oversight",
                desc: "Active monitoring of deliverables, cross-team nudges, and milestone tracking across projects.",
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

      {/* Engagement Tiers summary */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] kit-card p-8 lg:p-12">
          <div className="max-w-[42rem] mx-auto text-center">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
              FLEXIBLE ENGAGEMENT TIERS
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h1)] font-heading font-light text-foreground">
              Dedicated Support Plans
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="mt-4 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
              Choose from structured monthly packages designed for your workload. All plans feature dedicated U.S.-based professionals with no full-time hiring overhead.
            </BlurReveal>
            <BlurReveal as="div" delay={0.25} className="mt-8 flex justify-center gap-4">
              <a href="/pricing#dedicated-support" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
                Explore All Support Tiers & Pricing
              </a>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-[var(--section-space)]">
        <FaqPaperAccordion
          title="Executive Support FAQ"
          items={[
            {
              title: "Where are DCG executive assistants based?",
              description: "All DCG executive assistance professionals are based in the United States, providing native English fluency, aligned time zones, and deep business acumen.",
            },
            {
              title: "How do executive assistants integrate into our team?",
              description: "We connect directly into your existing communication platforms (Slack, Teams, Email, Google Workspace, Microsoft Workspace) and project management tools without disruption.",
            },
            {
              title: "What if our operational requirements scale up?",
              description: "You can seamlessly expand your allocated hours or upgrade to higher support tiers as your company grows.",
            },
          ]}
        />
      </section>
    </>
  );
}
