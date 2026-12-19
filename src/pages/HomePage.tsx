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
          description="The Dean Consulting Group empowers businesses through strategic consulting, marketing intelligence, professional administrative support, operational optimization and innovative technology solutions."
          tags={[
            "Strategic Intelligence",
            "Operational Scale",
            "Tech Solutions"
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
          description="Connecting the dots between strategy and execution to deliver organizational clarity and high-impact growth."
          note="Structured strategy for sustainable growth."
          hint="Interact to explore"
          touchHint="Drag to inspect"
          primaryButton={{
            text: "Explore Services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Intelligence"
          title="Data-Driven Execution"
          items={[
            {
              title: "Performance Tracking",
              description: "Real-time metrics for actionable insight.",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-technology-background-concept_1194-617406.jpg",
              imageAlt: "abstract technology background concept",
              href: "#model",
              linkText: "Learn more"
            },
            {
              title: "Strategic Security",
              description: "Protecting your growth at every stage.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-adult-male-holding-tablet_23-2148673417.jpg",
              imageAlt: "Close-up adult male holding tablet",
              href: "#model",
              linkText: "Learn more"
            },
            {
              title: "Market Dominance",
              description: "Capturing opportunities ahead of competition.",
              imageSrc: "https://img.b2bpic.net/free-photo/silhouette-successful-male-standing-window-overlooking-island-manhattan_181624-2826.jpg",
              imageAlt: "Silhouette of a successful male standing of a window overlooking the island of Manhattan",
              href: "#model",
              linkText: "Learn more"
            }
          ]}
          linkText="Learn more"
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Strategic Impact"
          title="We orchestrate operational intelligence, modern market strategy, and custom technology solutions to accelerate sustainable enterprise growth."
          items={[
            {
              title: "150+ Enterprises",
              description: "Transforming operations and driving scalable performance across forward-thinking corporate leaders worldwide."
            },
            {
              title: "35% Efficiency Gain",
              description: "Average operational improvement delivered through targeted workflow architecture, strategic alignment, and marketing intelligence."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/silhouette-two-business-people-leaning-against-each-other_23-2147626359.jpg"
          imageAlt="Silhouette of two business people leaning against each other"
          imageCaption="dcg global strategy room"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Partnerships"
          title="Client Success"
          items={[
            {
              quote: "The Dean Consulting Group completely streamlined our operational architecture, allowing us to scale across three continents within a single year.",
              name: "Sarah J.",
              role: "Director, TechStream",
              imageSrc: "https://img.b2bpic.net/free-photo/manager-very-big-company_329181-10299.jpg",
              imageAlt: "Manager of a very big company"
            },
            {
              quote: "DCG provided the strategic market intelligence we needed to secure our enterprise funding and launch our next-generation product roadmap.",
              name: "David Wu",
              role: "Founder, Innovate Lab",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-thinking-about-business-while-holding-hand-chin-isolated-dark-background_613910-6615.jpg",
              imageAlt: "Confident African-American businessman in a black classic jacket, thinking about business while holding hand on chin. Isolated on a dark background."
            },
            {
              quote: "Their administrative and workflow optimization eliminated our internal bottlenecks, improving our overall team output by 35%.",
              name: "Elena R.",
              role: "VP Operations, Global Solutions",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-picture-pensive-curly-female-manager_171337-16780.jpg",
              imageAlt: "Vertical picture of Pensive curly female manager"
            },
            {
              quote: "Working with DCG gave our executive leadership clarity, direction, and precision execution on our key strategic growth initiatives.",
              name: "James M.",
              role: "CEO, Growth Partners",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-brutal-bearded-macho-male-dressed-suit-dark-grey-background_613910-1524.jpg",
              imageAlt: "Portrait of brutal bearded macho male dressed in a suit over dark grey background."
            },
            {
              quote: "DCG transformed our marketing intelligence framework, directly aligning our brand positioning with tier-one enterprise accounts.",
              name: "Sophia L.",
              role: "Head of Marketing, Visionary Brands",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5399.jpg",
              imageAlt: "Portrait of a smiling blonde businesswoman formal dressed. Isolated on a dark textured background."
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Frequently Asked Questions"
          items={[
            {
              title: "What is our approach?",
              description: "We combine strategic rigor with agile execution."
            },
            {
              title: "How do we start?",
              description: "Private consultation to assess your unique needs."
            },
            {
              title: "Who do we serve?",
              description: "Forward-thinking enterprises and ambitious startups."
            },
            {
              title: "What services do you provide?",
              description: "We provide strategic consulting, marketing intelligence, administrative support, operations, and technology solutions."
            },
            {
              title: "How are engagements structured?",
              description: "We design tailored engagements spanning targeted advisory sprints to comprehensive enterprise operations transformations."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Elevate Your Enterprise"
          namePlaceholder="Full Name"
          emailPlaceholder="Work Email"
          buttonText="Book Consultation"
          successText="Thank you. Our advisors will reach out within 24 hours."
          errorText="Please provide a valid work email address."
          sendingText="Sending..."
          sendErrorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
