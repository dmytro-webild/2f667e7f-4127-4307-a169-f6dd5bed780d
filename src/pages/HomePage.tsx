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
          subtitle="STRATEGY | OPERATIONS | GROWTH"
          description="The Dean Consulting Group provides businesses with direction, clarity, strategic intelligence and sustainable growth."
          tags={[
            "STRATEGY",
            "OPERATIONS",
            "GROWTH"
          ]}
          primaryButton={{
            text: "Schedule a Private Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Let's Build What's Next Together",
            href: "#about"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Unified Business Ecosystem"
          description="Connecting strategy, operations, and technology to deliver organizational clarity and high-impact enterprise growth."
          note="STRATEGY | OPERATIONS | GROWTH"
          hint="Move cursor to interact with compass sculpture"
          touchHint="Touch & drag to inspect 3D compass rose"
          primaryButton={{
            text: "Explore Advisory Capabilities",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="EXECUTIVE CAPABILITIES"
          title="Strategic Intelligence & Execution"
          description="Empowering enterprise leaders through targeted consulting, workflow architecture, marketing intelligence, and intelligent technology integration."
          items={[
            {
              title: "Strategic Consulting",
              description: "[Custom Executive Strategy & Roadmap Placeholder - Awaiting Verified Client Details]",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-technology-background-concept_1194-617406.jpg",
              imageAlt: "abstract technology background concept",
              href: "#contact",
              linkText: "Request Briefing"
            },
            {
              title: "Operations & Scale",
              description: "[Enterprise Workflow Architecture Placeholder - Awaiting Verified Client Details]",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-adult-male-holding-tablet_23-2148673417.jpg",
              imageAlt: "Close-up adult male holding tablet",
              href: "#contact",
              linkText: "Request Briefing"
            },
            {
              title: "Technology Solutions",
              description: "[Intelligent Digital Infrastructure Placeholder - Awaiting Verified Client Details]",
              imageSrc: "https://img.b2bpic.net/free-photo/silhouette-successful-male-standing-window-overlooking-island-manhattan_181624-2826.jpg",
              imageAlt: "Silhouette of a successful male standing of a window overlooking Manhattan",
              href: "#contact",
              linkText: "Request Briefing"
            }
          ]}
          linkText="Request Briefing"
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="BRAND PHILOSOPHY"
          title="We orchestrate operational intelligence, modern market strategy, and custom technology solutions to accelerate enterprise growth."
          items={[
            {
              title: "[Enterprise Advisory Partner]",
              description: "[Authentic Client Performance Metrics & Achievements Placeholder - Subject to Client Authorization]"
            },
            {
              title: "[Operations Alignment]",
              description: "[Customized Workflow Improvement & Administrative Support Framework Placeholder]"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/silhouette-two-business-people-leaning-against-each-other_23-2147626359.jpg"
          imageAlt="Silhouette of two business executive leaders standing in reflection"
          imageCaption="dcg global strategy room"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="CLIENT PARTNERSHIPS"
          title="Executive Advisory Testimonials"
          items={[
            {
              quote: "[Authentic Executive Testimonial Placeholder - Awaiting Verification]",
              name: "[Executive Partner Placeholder]",
              role: "[Enterprise Advisory Client]",
              imageSrc: "https://img.b2bpic.net/free-photo/manager-very-big-company_329181-10299.jpg",
              imageAlt: "Manager of a company"
            },
            {
              quote: "[Authentic Market Intelligence Testimonial Placeholder - Awaiting Verification]",
              name: "[Founder & CEO Placeholder]",
              role: "[Technology Client Partner]",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-thinking-about-business-while-holding-hand-chin-isolated-dark-background_613910-6615.jpg",
              imageAlt: "Executive leader"
            },
            {
              quote: "[Authentic Workflow Optimization Testimonial Placeholder - Awaiting Verification]",
              name: "[VP of Operations Placeholder]",
              role: "[Global Enterprise Client]",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-picture-pensive-curly-female-manager_171337-16780.jpg",
              imageAlt: "Executive manager"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Strategic Advisory FAQ"
          items={[
            {
              title: "What is The Dean Consulting Group's advisory methodology?",
              description: "We integrate strategic rigor, operational workflow refinement, and modern technology solutions to deliver organizational clarity and sustainable enterprise growth."
            },
            {
              title: "How do client engagements begin?",
              description: "We initiate every client partnership with a private executive consultation to evaluate organizational architecture, market position, and core growth objectives."
            },
            {
              title: "What core industries and organizations do you serve?",
              description: "We serve forward-thinking enterprise leaders, high-growth mid-market organizations, executive teams, and ambitious technology ventures."
            },
            {
              title: "What services fall under Strategy, Operations, and Growth?",
              description: "Our comprehensive capabilities encompass strategic consulting, marketing intelligence, executive administrative support, operational optimization, and bespoke technology integration."
            },
            {
              title: "How are performance statistics and achievements verified?",
              description: "In accordance with DCG corporate standards, all client case studies, performance figures, and operational metrics are verified directly with partner executive teams."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Let's Build What's Next Together."
          namePlaceholder="Full Name"
          emailPlaceholder="Work Email"
          buttonText="Schedule Private Consultation"
          successText="Thank you. A DCG senior advisor will reach out within 24 hours."
          errorText="Please provide a valid work email address."
          sendingText="Initializing..."
          sendErrorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
