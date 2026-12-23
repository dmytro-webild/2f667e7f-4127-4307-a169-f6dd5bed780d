import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import UnifiedDepartmentSculpture from "@/components/sections/pricing/UnifiedDepartmentSculpture";
import ConsultationForm from "@/components/sections/contact/ConsultationForm";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function FullScalePage() {
  return (
    <>
      <SEO
        title="Full Scale Partnership | Turnkey Business Operations & Growth | The DCG Team"
        description="Full Scale combines executive assistance, operations, project management, marketing, social media, CRM, AI, automation, and digital infrastructure into one integrated partnership."
        keywords="full scale partnership, business operations, turnkey business solutions, executive assistance, CRM automation, digital marketing, business growth partner"
        canonicalPath="/full-scale"
      />

      <ParticleDriftStage variant="drift" />

      {/* Hero Section */}
      <section id="full-scale-hero" data-drift="hero" className="relative py-[calc(var(--section-space)*1.2)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-3">
                FLAGSHIP PARTNERSHIP — FULL SCALE
              </BlurReveal>

              <BlurReveal as="h1" delay={0.05} className="text-[length:var(--text-h1)] font-heading font-light leading-[var(--heading-leading)] text-foreground">
                You Lead the Business. We Power Everything Behind It.
              </BlurReveal>

              <BlurReveal as="div" delay={0.15} className="mt-6 space-y-4 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                <p>
                  Full Scale combines executive assistance, administration, operations, project management, marketing, advertising, social media, creative production, consulting, CRM, AI, automation and digital infrastructure into one integrated partnership.
                </p>
                <p className="text-foreground font-medium">
                  We become the machine behind your business, allowing leadership to focus entirely on vision, strategy, and market growth.
                </p>
              </BlurReveal>

              <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#contact" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
                  Schedule a Private Consultation
                </a>
                <a href="/pricing" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
                  Compare All Pricing Plans
                </a>
              </BlurReveal>
            </div>

            <div className="lg:col-span-5 relative">
              <BlurReveal delay={0.2} className="kit-card relative p-4">
                <div className="absolute top-4 left-4 z-10">
                  <span className="font-mono text-[11px] uppercase text-accent tracking-wider bg-background/90 px-2.5 py-1 border border-border">
                    UNIFIED BUSINESS ECOSYSTEM
                  </span>
                </div>
                <UnifiedDepartmentSculpture />
                <p className="text-center font-mono text-[11px] text-muted-foreground mt-2">
                  Interconnected gold particle sculpture representing multiple business departments operating as one unified ecosystem.
                </p>
              </BlurReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Components of Full Scale */}
      <section id="full-scale-components" data-drift="galaxy" className="relative py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[42rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              INTEGRATED DEPARTMENTS
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Everything Your Business Needs Under One Roof
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              Full Scale provides complete cross-functional support across every operational layer.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Executive & Administrative Operations",
                desc: "High-touch executive assistance, calendar governance, travel logistics, document preparation, and daily organizational leadership.",
              },
              {
                title: "Systems, CRM & Automation",
                desc: "Turnkey CRM setup, custom workflow automations, digital filing architecture, and standard operating procedures (SOPs).",
              },
              {
                title: "Project & Team Coordination",
                desc: "End-to-end management of projects, cross-functional team accountability, vendor governance, and event logistics.",
              },
              {
                title: "Marketing & Customer Acquisition",
                desc: "Strategic brand positioning, multi-channel ad management (Google & Meta), lead funnel architecture, and growth analytics.",
              },
              {
                title: "Social Media & Creative Production",
                desc: "Turnkey social management, commercial video reels, professional photography, graphic design, and community engagement.",
              },
              {
                title: "AI, Tech & Digital Infrastructure",
                desc: "Website maintenance & development, web application design, AI phone solutions, and continuous tech stack optimization.",
              },
            ].map((dept, idx) => (
              <BlurReveal key={dept.title} delay={0.08 * idx} className="kit-card flex flex-col p-6 lg:p-8">
                <span className="font-mono text-accent text-[length:var(--text-small)]">{`[ DEPT 0${idx + 1} ]`}</span>
                <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">{dept.title}</h3>
                <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{dept.desc}</p>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section id="contact" data-drift="hero" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
          <ConsultationForm
            initialPlan="FULL SCALE — Flagship Partnership"
            title="Discuss a Full Scale Partnership"
            description="Tell us about your business goals and current operational scope. We'll evaluate how Full Scale can power your operations."
            showHighLevelEmbed={true}
          />
        </div>
      </section>

      {/* Full Scale FAQ */}
      <section id="full-scale-faq" data-drift="stars" className="relative py-[var(--section-space)] border-t border-border/40">
        <FaqPaperAccordion
          title="Full Scale Partnership FAQ"
          items={[
            {
              title: "What makes Full Scale different from hiring multiple individual agencies?",
              description: "Full Scale operates as one cohesive operational team. Instead of managing separate administrative, marketing, and IT vendors, you have a unified partner executing every function seamlessly.",
            },
            {
              title: "How is Full Scale scoped and priced?",
              description: "Full Scale is tailored specifically to your organization's scale, team size, and operational requirements under a custom monthly engagement structure.",
            },
            {
              title: "What is the typical onboarding timeline for Full Scale?",
              description: "Full Scale onboarding begins with a comprehensive Discovery and Operational Assessment phase (7–14 days), after which integrated execution commences.",
            },
          ]}
        />
      </section>
    </>
  );
}
