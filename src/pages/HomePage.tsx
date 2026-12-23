import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ConsultationForm from "@/components/sections/contact/ConsultationForm";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";
import SEO from "@/components/SEO";

export default function HomePage() {
  return (
    <>
      <SEO
        title="The Dean Consulting Group | Business Consulting & Operations | Executive Support & Automation"
        description="The Dean Consulting Group is a comprehensive business solutions organization empowering enterprise growth nationwide through Strategy, Operations, and Execution."
        keywords="business consulting, executive administrative support, virtual assistants, business operations, digital marketing, business automation, CRM solutions, business growth services"
        canonicalPath="/"
      />

      <ParticleDriftStage variant="drift" />

      <LoaderParticleCount
        brand="The Dean Consulting Group"
        label="Initializing Strategic Intelligence"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Your Business. Elevated."
          description="Let's Build What's Next Together. The Dean Consulting Group is a comprehensive business solutions organization empowering enterprise growth through Strategy, Operations, and Execution."
          tags={[
            "Strategy",
            "Operations",
            "Growth"
          ]}
          primaryButton={{
            text: "Schedule a Private Consultation",
            href: "/contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Unified Business Ecosystem"
          description="Positioning DCG as a comprehensive business solutions organization. Connecting strategy and execution to deliver clarity and high-impact growth."
          note="Strategy | Operations | Growth"
          hint="Interact to explore"
          touchHint="Drag to inspect"
          primaryButton={{
            text: "Explore Capabilities",
            href: "/services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Capabilities"
          title="Comprehensive Business Solutions"
          description="End-to-end strategy, operations, marketing, content, technology, and administrative execution tailored for enterprise growth."
          items={[
            {
              title: "Executive & Administrative Support",
              description: "Comprehensive executive assistance and administrative solutions engineered to optimize leadership efficiency.",
              subServices: [
                "Executive assistance",
                "Calendar management",
                "Email management",
                "Client communications",
                "Travel planning",
                "Research",
                "Documentation",
                "Task management"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-laptop-sitting-office-suit-waiting-client-preparing-documentation_1258-194476.jpg?_wi=1",
              imageAlt: "Businesswoman working on laptop sitting in office in suit waiting for client preparing documentation",
              href: "/services/executive-support",
              linkText: "Explore Executive Support →"
            },
            {
              title: "Operations & Systems",
              description: "Architecture and refinement of core business workflows, CRM infrastructure, and standard operating procedures.",
              subServices: [
                "Business operations",
                "Workflows",
                "SOPs",
                "CRM management",
                "Client onboarding",
                "Operational reporting",
                "Process optimization"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/businessperson-s-hand-holding-graph-workplace_23-2147838597.jpg?_wi=1",
              imageAlt: "Businesspersons hand holding graph at workplace",
              href: "/services/operations-systems",
              linkText: "Explore Operations & Systems →"
            },
            {
              title: "Project & Team Management",
              description: "End-to-end project oversight, vendor governance, team coordination, and organizational accountability.",
              subServices: [
                "Project oversight",
                "Team coordination",
                "Vendor management",
                "Hiring & onboarding",
                "Events & logistics",
                "Accountability"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/multinational-business-colleagues-working-together_1163-5308.jpg?_wi=1",
              imageAlt: "Multinational business colleagues working together",
              href: "/services/project-management",
              linkText: "Explore Project Management →"
            },
            {
              title: "Marketing & Advertising",
              description: "Data-driven advertising campaigns, market research, Google Ads, Meta Ads, and automated lead funnels.",
              subServices: [
                "Market research",
                "Competitive intelligence",
                "Marketing strategy",
                "Google Ads & Meta Ads",
                "Customer acquisition",
                "Lead funnels",
                "Ad creative & analytics"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-colleagues-working-office_23-2149362922.jpg?_wi=1",
              imageAlt: "Medium shot colleagues working at office",
              href: "/services/marketing-advertising",
              linkText: "Explore Marketing & Ads →"
            },
            {
              title: "Social Media & Content",
              description: "Turnkey social strategy, photography, reels production, graphic design, and brand management.",
              subServices: [
                "Content strategy",
                "Photography & design",
                "Reels & video",
                "Publishing & posting",
                "Community management",
                "Performance reporting"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-woman-with-smartphone-headphones-waving-hand-mobile-phone-camera-live_1258-253566.jpg?_wi=1",
              imageAlt: "Portrait of young woman with smartphone and headphones waving hand at mobile phone camera live",
              href: "/services/social-media-content",
              linkText: "Explore Social Media →"
            },
            {
              title: "AI, Automation & Technology",
              description: "Cutting-edge digital infrastructure, websites, mobile apps, CRM automations, and AI voice/phone solutions.",
              subServices: [
                "Website development",
                "App development",
                "CRM implementation",
                "Workflow automation",
                "AI assistants",
                "AI phone solutions"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/black-technician-home-office-looks-ui-computer-monitor_482257-126283.jpg?_wi=1",
              imageAlt: "Black technician in home office looks at UI on computer monitor",
              href: "/services/ai-automation-technology",
              linkText: "Explore AI & Tech →"
            },
            {
              title: "Business Consulting & Growth",
              description: "Strategic assessments, operational audits, positioning, and high-impact scaling strategies.",
              subServices: [
                "Strategic planning",
                "Operational assessments",
                "Market intelligence",
                "Business development",
                "Scaling strategies"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/group-diverse-people-having-business-meeting_53876-25084.jpg?_wi=1",
              imageAlt: "Group of diverse people having a business meeting",
              href: "/services/business-consulting",
              linkText: "Explore Consulting →"
            },
            {
              title: "Specialized Support",
              description: "Tailored operational support for real estate transactions, SOP playbooks, client intake, and custom projects.",
              subServices: [
                "Real estate operations",
                "Transaction coordination",
                "SOPs & documentation",
                "Client intake & onboarding",
                "Custom initiatives"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/business-meeting-working-room-office-building_105762-1793.jpg?_wi=1",
              imageAlt: "business meeting and working room on office building",
              href: "/services/specialized-support",
              linkText: "Explore Specialized Support →"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Strategy • Operations • Growth"
          title="We Don't Just Advise. We Execute."
          items={[
            {
              title: "Strategic Vision & Execution",
              description: "The Dean Consulting Group solves the fundamental challenge facing growth-minded businesses: bridging the gap between strategic vision and day-to-day operational execution."
            },
            {
              title: "Operational Engines",
              description: "From executive administration and SOP playbooks to multi-channel marketing, CRM automation, and AI-driven tech, we build and run the operational engines that allow leadership to lead."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/3d-rendering-business-meeting-working-room-office-building_105762-1972.jpg?_wi=2"
          imageAlt="3d rendering business meeting and working room on office building"
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Frequently Asked Questions"
          items={[
            {
              title: "What makes DCG a comprehensive business solutions organization?",
              description: "We don't just advise. We execute. DCG integrates high-level strategy with hands-on operational support, marketing, technology, administrative assistance, and business scaling."
            },
            {
              title: "What are DCG's core brand pillars?",
              description: "Our three foundational pillars are Strategy, Operations, and Growth. We align every service category to strengthen your strategic positioning, optimize your operations, and drive scalable growth."
            },
            {
              title: "How are prospective clients onboarded?",
              description: "We direct all prospective clients to our private consultation form. Following your submission, our team conducts a thorough evaluation of your requirements and designs a tailored engagement roadmap."
            },
            {
              title: "Do you offer custom projects and specialized support?",
              description: "Yes. In addition to our core support categories, we provide specialized support for real estate operations, transaction coordination, new business launches, and custom enterprise initiatives."
            },
            {
              title: "How do we schedule an initial strategy session?",
              description: "Complete the consultation form below with your full name and work email. Our team will get back to you within 24 hours to schedule your private consultation."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ConsultationForm" data-webild-section-id="ConsultationForm-1" data-section="contact">
        <section className="relative py-[var(--section-space)]">
          <div className="mx-auto flex w-[var(--container)] flex-col items-center">
            <ConsultationForm showHighLevelEmbed={true} />
          </div>
        </section>
      </div>
    </>
  );
}
