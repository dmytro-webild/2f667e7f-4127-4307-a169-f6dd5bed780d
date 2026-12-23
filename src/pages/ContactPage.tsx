import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import ConsultationForm from "@/components/sections/contact/ConsultationForm";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Schedule a Private Consultation | The Dean Consulting Group"
        description="Schedule a private strategy and operational consultation with The Dean Consulting Group. High-touch discovery for executive support, systems automation, and business growth."
        keywords="schedule business consultation, contact the dcg team, executive support inquiry, business operations discovery call"
        canonicalPath="/contact"
      />

      <ParticleDriftStage variant="drift" />

      {/* Hero Section */}
      <section id="contact-hero" data-drift="hero" className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
            LET'S TALK
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            Let's Talk About Your Business.
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Tell us a little about your business and what you're looking to accomplish. We'll review your inquiry and follow up within one business day.
          </BlurReveal>
        </div>
      </section>

      {/* Main Consultation & HighLevel Form Section */}
      <section id="contact-form" data-drift="hero" className="relative py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)] flex flex-col items-center">
          <ConsultationForm showHighLevelEmbed={true} />
        </div>
      </section>

      {/* What to Expect Section */}
      <section id="what-to-expect" data-drift="galaxy" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[36rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              THE METHODOLOGY
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              What to Expect
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              A transparent, high-touch process designed to move from initial conversation to seamless execution.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BlurReveal delay={0.1} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-h3)] font-light">01</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Discovery Call
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                A focused conversation to understand your business, your goals, current operational bottlenecks, and where you need support.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.2} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-h3)] font-light">02</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Tailored Solution
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We'll recommend the right services, scope, capacity, and engagement structure based on your specific operational needs.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.3} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-h3)] font-light">03</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Seamless Onboarding
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Once aligned, we'll get your systems, communication channels, and priorities organized so we can get right to work.
              </p>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* Consultation FAQ */}
      <section id="contact-faq" data-drift="stars" className="relative py-[var(--section-space)] border-t border-border/40">
        <FaqPaperAccordion
          title="Consultation FAQ"
          items={[
            {
              title: "How quickly will someone reach out after I submit my inquiry?",
              description: "Our executive team reviews every incoming inquiry promptly. You can expect a response within one business day to schedule your private discovery call.",
            },
            {
              title: "How are consultation inquiries processed?",
              description: "All consultation inquiries and scheduling requests are centralized through our secure HighLevel CRM integration, ensuring immediate routing to your dedicated team.",
            },
            {
              title: "Can I pre-select a specific package or custom scope?",
              description: "Yes. Use the 'Selected Plan / Service' dropdown in the form above to select any support tier, social media plan, systems package, or custom project.",
            },
            {
              title: "What if I'm not sure which service tier fits my needs?",
              description: "Select 'Not Sure Yet' or 'Custom Projects Consultation' in the dropdown. During our initial discovery call, we will conduct an operational assessment and recommend the ideal package.",
            },
          ]}
        />
      </section>
    </>
  );
}
