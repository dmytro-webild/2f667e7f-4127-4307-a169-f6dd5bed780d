import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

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
            href: "#contact"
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
            href: "#services"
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
              imageSrc: "photo://executive assistance laptop planner desk office",
              imageAlt: "Executive assistance workspace with laptop and calendar",
              href: "#contact",
              linkText: "Request Consultation"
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
              imageSrc: "photo://business operations workflow optimization process management",
              imageAlt: "Business operations workflow and reporting dashboard",
              href: "#contact",
              linkText: "Request Consultation"
            },
            {
              title: "Project & Team Management",
              description: "End-to-end project oversight, vendor governance, team coordination, and organizational accountability.",
              subServices: [
                "Project oversight",
                "Team coordination",
                "Vendor management",
                "Hiring",
                "Onboarding",
                "Events",
                "Accountability"
              ],
              imageSrc: "photo://corporate team project management boardroom meeting",
              imageAlt: "Team management and project coordination session",
              href: "#contact",
              linkText: "Request Consultation"
            },
            {
              title: "Marketing & Advertising",
              description: "Data-driven marketing strategy, multi-channel digital campaigns, customer acquisition funnels, and creative production.",
              subServices: [
                "Market research",
                "Competitive intelligence",
                "Marketing strategy",
                "Google Ads",
                "Meta Ads",
                "Customer acquisition",
                "Lead generation",
                "Funnels",
                "Commercial production",
                "Advertising creative",
                "Analytics"
              ],
              imageSrc: "photo://digital marketing advertising campaign analytics graph",
              imageAlt: "Marketing advertising analytics graph dashboard",
              href: "#contact",
              linkText: "Request Consultation"
            },
            {
              title: "Social Media & Content",
              description: "Strategic content development, high-end photography, graphic design, video reels, and community management.",
              subServices: [
                "Content strategy",
                "Photography",
                "Graphic design",
                "Reels",
                "Publishing",
                "Community management",
                "Performance reporting"
              ],
              imageSrc: "photo://content strategy photography video studio media",
              imageAlt: "Content creation studio and digital media publishing",
              href: "#contact",
              linkText: "Request Consultation"
            },
            {
              title: "AI, Automation & Technology",
              description: "Cutting-edge web & app development, workflow automation, AI assistants, and enterprise platform integrations.",
              subServices: [
                "Website development",
                "App development",
                "CRM implementation",
                "Workflow automation",
                "AI assistants",
                "AI phone solutions",
                "Platform integrations"
              ],
              imageSrc: "photo://artificial intelligence automation code tech integration",
              imageAlt: "AI automation and web technology system",
              href: "#contact",
              linkText: "Request Consultation"
            },
            {
              title: "Business Consulting & Growth",
              description: "High-level strategic planning, operational assessments, market intelligence, and scalable growth strategies.",
              subServices: [
                "Strategic planning",
                "Operational assessments",
                "Market intelligence",
                "Business development",
                "Scaling strategies"
              ],
              imageSrc: "photo://corporate strategy consulting business scaling discussion",
              imageAlt: "Business strategy consulting session",
              href: "#contact",
              linkText: "Request Consultation"
            },
            {
              title: "Specialized Support",
              description: "Dedicated execution for real estate operations, transaction coordination, new business launches, and custom projects.",
              subServices: [
                "Real estate operations",
                "Transaction coordination",
                "Documentation",
                "Business launches",
                "Custom projects"
              ],
              imageSrc: "photo://modern architectural real estate transaction desk",
              imageAlt: "Real estate operations and specialized business launch",
              href: "#contact",
              linkText: "Request Consultation"
            }
          ]}
          linkText="Request Consultation"
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Brand Pillars & Philosophy"
          title="We Don't Just Advise. We Execute."
          items={[
            {
              title: "Strategy",
              description: "Targeted market intelligence, competitive positioning, and growth strategies engineered for real-world enterprise leadership."
            },
            {
              title: "Operations",
              description: "Optimized business workflows, SOPs, team accountability models, and CRM systems built for scale and seamless execution."
            },
            {
              title: "Growth",
              description: "Full-funnel advertising, AI automation, custom tech development, and content strategy driving client acquisition."
            },
            {
              title: "Execution First",
              description: "Positioning DCG as a comprehensive business solutions organization. We step into your organization to execute alongside your leadership."
            }
          ]}
          imageSrc="photo://business executives collaborating modern conference table"
          imageAlt="DCG executive strategy session"
          imageCaption="strategy | operations | growth"
        />
      </div>

      <div id="process" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="process">
        <TestimonialPaperCarousel
          tag="Methodology"
          title="Our Engagement Model"
          items={[
            {
              quote: "We begin with a deep-dive evaluation of your operational structure, marketing positioning, and growth objectives to design a tailored execution blueprint.",
              name: "Phase 01",
              role: "Strategic Assessment",
              imageSrc: "photo://strategic business audit planning",
              imageAlt: "Strategic Assessment"
            },
            {
              quote: "DCG designs custom executive support, CRM systems, advertising funnels, and automated workflows aligned precisely with your target milestones.",
              name: "Phase 02",
              role: "Solution Architecture",
              imageSrc: "photo://system design business workflow diagram",
              imageAlt: "Solution Architecture"
            },
            {
              quote: "We step directly into your business ecosystem, deploying dedicated support, managing teams, running ad campaigns, and launching technology.",
              name: "Phase 03",
              role: "Turnkey Execution",
              imageSrc: "photo://corporate team execution in office",
              imageAlt: "Turnkey Execution"
            },
            {
              quote: "Ongoing performance tracking, analytics reporting, and workflow refinement ensure sustained operational scaling and measurable growth.",
              name: "Phase 04",
              role: "Continuous Optimization",
              imageSrc: "photo://business growth performance reporting graph",
              imageAlt: "Continuous Optimization"
            }
          ]}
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

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Let's Build What's Next Together."
          namePlaceholder="Full Name"
          emailPlaceholder="Work Email"
          buttonText="Book Private Consultation"
          successText="Thank you. Our consultation team will reach out within 24 hours."
          errorText="Please provide a valid work email address."
          sendingText="Submitting Request..."
          sendErrorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
