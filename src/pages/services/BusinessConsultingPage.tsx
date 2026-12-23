import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function BusinessConsultingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Business Consulting & Growth Strategy",
    "serviceType": "Management Consulting & Strategic Advisory",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "Strategic assessments, operational audits, business development, market intelligence, and high-impact scaling strategies for businesses nationwide.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="Business Consulting & Growth Strategy | Management Advisory | The DCG Team"
        description="High-impact business consulting, operational audits, strategic positioning, market intelligence, and enterprise scaling strategies from The Dean Consulting Group."
        keywords="business consulting, strategic advisory, business growth services, management consulting, operational audit, market intelligence, scaling strategy"
        canonicalPath="/services/business-consulting"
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
            Business Consulting & Growth
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Bridging the gap between executive vision and operational reality through strategic assessments, market positioning, and structured scaling frameworks.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=Custom Project: Business Process Audit" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Schedule Strategic Audit
            </a>
            <a href="/pricing#custom-projects" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              View Consulting Scopes
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              STRATEGIC ADVISORY
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Execution-Driven Strategic Intelligence
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              We don't just deliver static decks — we provide actionable operational blueprints and partner with leadership to execute them.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Strategic Business Assessments",
                desc: "Thorough analysis of business model, market opportunities, margin structure, and growth barriers.",
              },
              {
                title: "Operational Process Audits",
                desc: "In-depth review of existing team workflows, software tools, administrative overhead, and cost inefficiencies.",
              },
              {
                title: "Market Intelligence & Positioning",
                desc: "Competitive benchmarking, customer persona mapping, pricing strategy, and brand repositioning.",
              },
              {
                title: "Business Development Strategy",
                desc: "Structuring strategic partnerships, sales pipeline governance, enterprise client acquisition, and offer packaging.",
              },
              {
                title: "Enterprise Scaling Frameworks",
                desc: "Designing scalable org charts, delegation matrix, reporting structures, and long-term capital allocation plans.",
              },
              {
                title: "Change Management & Transition",
                desc: "Guiding organizations through restructuring, mergers, rebranding, and major operational pivots.",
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
          title="Business Consulting FAQ"
          items={[
            {
              title: "What differentiates DCG business consulting from traditional advisory firms?",
              description: "Traditional firms leave you with a presentation deck and no execution. DCG pairs strategic advisory with dedicated operational teams that implement the roadmap directly.",
            },
          ]}
        />
      </section>
    </>
  );
}
