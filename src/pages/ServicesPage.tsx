import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Comprehensive Business Solutions & Executive Services | The Dean Consulting Group"
        description="Explore DCG's enterprise service categories: Executive Support, Business Operations, Project Management, Marketing, Social Media, AI & Automation, Consulting, and Specialized Real Estate Support."
        keywords="business consulting services, executive virtual assistant, business operations architecture, digital marketing, AI business automation, CRM solutions, real estate operations"
        canonicalPath="/services"
      />

      <ParticleDriftStage variant="drift" />

      {/* Hero Section */}
      <section id="services-hero" data-drift="hero" className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
            WHAT WE DO
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            Strategic Support. Hands-On Execution.
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            From executive support and business operations to project management, digital solutions, and growth strategy, The Dean Consulting Group helps businesses build the structure, systems, and support they need to operate better and grow stronger.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact" className="btn-primary text-[length:var(--text-small)]">
              Schedule a Private Consultation
            </a>
            <a href="/pricing" className="btn-secondary text-[length:var(--text-small)]">
              View Plans & Pricing
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Services Tilt Cards Grid */}
      <section id="capabilities" data-drift="galaxy" className="relative py-[var(--section-space)]">
        <ServicesTiltCards
          tag="Service Categories"
          title="Comprehensive Business Solutions"
          description="End-to-end strategy, operations, marketing, content, technology, and administrative execution tailored for enterprise growth."
          items={[
            {
              title: "Executive & Administrative Support",
              description: "High-level executive assistance and administrative solutions engineered to keep leadership organized, prepared, and focused on core priorities.",
              subServices: [
                "Executive assistance",
                "Calendar & scheduling management",
                "Inbox & email management",
                "Client communications",
                "Travel planning & itinerary",
                "Research & documentation",
                "Meeting agendas & follow-up",
                "Task & deadline tracking"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-laptop-sitting-office-suit-waiting-client-preparing-documentation_1258-194476.jpg?_wi=2",
              imageAlt: "Businesswoman working on laptop sitting in office in suit waiting for client preparing documentation",
              href: "/services/executive-support",
              linkText: "Learn More & Request Consultation →"
            },
            {
              title: "Operations & Systems",
              description: "Architecture and refinement of core business workflows, CRM infrastructure, digital filing, and standard operating procedures.",
              subServices: [
                "Business operations",
                "Workflows & process design",
                "SOP development",
                "CRM management & setup",
                "Client onboarding systems",
                "Operational reporting",
                "Process optimization",
                "Digital filing & organization"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/businessperson-s-hand-holding-graph-workplace_23-2147838597.jpg?_wi=2",
              imageAlt: "Businesspersons hand holding graph at workplace",
              href: "/services/operations-systems",
              linkText: "Learn More & Request Consultation →"
            },
            {
              title: "Project & Team Management",
              description: "End-to-end project oversight, vendor governance, cross-functional team coordination, and organizational accountability.",
              subServices: [
                "Project oversight & milestones",
                "Team coordination & meetings",
                "Vendor & partner management",
                "Hiring & onboarding coordination",
                "Launch coordination & events",
                "Accountability & follow-up"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/multinational-business-colleagues-working-together_1163-5308.jpg?_wi=2",
              imageAlt: "Multinational business colleagues working together",
              href: "/services/project-management",
              linkText: "Learn More & Request Consultation →"
            },
            {
              title: "Marketing & Advertising",
              description: "Data-driven advertising campaigns, market research, Google Ads, Meta Ads, creative production, and automated lead funnels.",
              subServices: [
                "Market research",
                "Competitive intelligence",
                "Marketing strategy",
                "Google Ads & Meta Ads",
                "Customer acquisition",
                "Lead funnels & pipelines",
                "Commercial ad creative",
                "Performance analytics"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-colleagues-working-office_23-2149362922.jpg?_wi=2",
              imageAlt: "Medium shot colleagues working at office",
              href: "/services/marketing-advertising",
              linkText: "Learn More & Request Consultation →"
            },
            {
              title: "Social Media & Content",
              description: "Turnkey social strategy, photography, reels production, graphic design, publishing, and proactive community management.",
              subServices: [
                "Content strategy",
                "Photography & graphic design",
                "Reels & video production",
                "Publishing & scheduling",
                "Community management",
                "Performance reporting"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-woman-with-smartphone-headphones-waving-hand-mobile-phone-camera-live_1258-253566.jpg?_wi=2",
              imageAlt: "Portrait of young woman with smartphone and headphones waving hand at mobile phone camera live",
              href: "/services/social-media-content",
              linkText: "Learn More & Request Consultation →"
            },
            {
              title: "AI, Automation & Technology",
              description: "Cutting-edge digital infrastructure, custom web & app development, CRM automations, AI assistants, and AI phone solutions.",
              subServices: [
                "Website development",
                "App development",
                "CRM implementation",
                "Workflow automation",
                "AI assistants",
                "AI phone & voice solutions"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/black-technician-home-office-looks-ui-computer-monitor_482257-126283.jpg?_wi=2",
              imageAlt: "Black technician in home office looks at UI on computer monitor",
              href: "/services/ai-automation-technology",
              linkText: "Learn More & Request Consultation →"
            },
            {
              title: "Business Consulting & Growth",
              description: "Strategic assessments, operational audits, business development, market intelligence, and high-impact scaling strategies.",
              subServices: [
                "Strategic planning",
                "Operational assessments",
                "Market intelligence",
                "Business development",
                "Scaling strategies"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/group-diverse-people-having-business-meeting_53876-25084.jpg?_wi=2",
              imageAlt: "Group of diverse people having a business meeting",
              href: "/services/business-consulting",
              linkText: "Learn More & Request Consultation →"
            },
            {
              title: "Specialized Support",
              description: "Tailored operational support for real estate transactions, SOP playbooks, client intake, and custom enterprise initiatives.",
              subServices: [
                "Real estate operations",
                "Transaction coordination",
                "SOPs & documentation",
                "Client intake & onboarding",
                "Custom initiatives"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/business-meeting-working-room-office-building_105762-1793.jpg?_wi=2",
              imageAlt: "business meeting and working room on office building",
              href: "/services/specialized-support",
              linkText: "Learn More & Request Consultation →"
            }
          ]}
        />
      </section>

      {/* Our Process Section */}
      <section id="our-process" data-drift="hero" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[36rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              OUR PROCESS
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              How We Work
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              A disciplined four-step execution methodology engineered to align strategy with daily business operations.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BlurReveal delay={0.1} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">01</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Discovery
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We start by learning about your business, your goals, your current challenges, and where you need support.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.2} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">02</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Scope & Planning
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We identify the right services, priorities, support level, and engagement structure for your specific operational needs.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.3} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">03</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Execution
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We get to work alongside your team, turning priorities into action and keeping projects, systems, and responsibilities moving forward.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.4} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">04</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Review & Optimization
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We review progress, identify opportunities for improvement, and adjust our approach as your business and needs evolve.
              </p>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* Services FAQ */}
      <section id="services-faq" data-drift="stars" className="relative py-[var(--section-space)] border-t border-border/40">
        <FaqPaperAccordion
          title="Capabilities FAQ"
          items={[
            {
              title: "Can we bundle multiple service categories together?",
              description: "Yes. Many DCG client partners combine Executive Support with Operations, Marketing, or AI & Automation. Our flagship Full Scale partnership integrates all capabilities into one unified engagement.",
            },
            {
              title: "How does The DCG Team integrate into our existing workflows?",
              description: "The DCG Team adapts seamlessly to your existing tools (Slack, Teams, Asana, ClickUp, HubSpot, HighLevel, Google Workspace) to take ownership of work without disrupting your operations.",
            },
            {
              title: "Do you offer project-based engagements in addition to monthly plans?",
              description: "Yes. In addition to monthly support packages, we scope and execute custom projects such as SOP playbooks, CRM setup, website builds, and business process audits.",
            },
          ]}
        />
      </section>

      {/* Consultation Banner */}
      <section className="relative py-[calc(var(--section-space)*0.8)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] kit-card p-8 lg:p-12 text-center flex flex-col items-center">
          <BlurReveal as="h2" className="text-[length:var(--text-h1)] font-heading font-light text-foreground max-w-[24ch]">
            Ready to Build a Better-Run Business?
          </BlurReveal>
          <BlurReveal as="p" delay={0.1} className="mt-4 text-[length:var(--text-body)] text-muted-foreground max-w-[36rem]">
            Tell us where your business needs support and what you're trying to accomplish. We'll help determine the right solution and engagement structure.
          </BlurReveal>
          <BlurReveal as="div" delay={0.2} className="mt-8">
            <a href="/contact" className="btn-primary text-[length:var(--text-body)] px-8 py-3.5">
              Schedule a Private Consultation
            </a>
          </BlurReveal>
        </div>
      </section>
    </>
  );
}
