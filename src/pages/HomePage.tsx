import HeroDrift from "@/components/sections/hero/HeroDrift";
import ScrollStorytellingSection from "@/components/sections/story/ScrollStorytellingSection";
import CapabilitiesSection from "@/components/sections/capabilities/CapabilitiesSection";
import ImpactStatsSection from "@/components/sections/stats/ImpactStatsSection";
import PricingSection from "@/components/sections/pricing/PricingSection";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage variant="drift" />

      <LoaderParticleCount
        brand="The Dean Consulting Group"
        label="Initializing Strategic Intelligence"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Your Business. Elevated."
          subtitle="Strategic intelligence. Exceptional execution. Sustainable growth."
          description="The Dean Consulting Group empowers businesses through strategic consulting, marketing intelligence, professional administrative support, operational optimization and innovative technology solutions."
          tags={["STRATEGY", "OPERATIONS", "TECHNOLOGY", "GROWTH"]}
          primaryButton={{
            text: "Schedule a Private Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Discover Our Capabilities",
            href: "#capabilities"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="story" data-webild-section="ScrollStorytellingSection" data-webild-section-id="ScrollStorytellingSection-1" data-section="story">
        <ScrollStorytellingSection />
      </div>

      <div id="capabilities" data-webild-section="CapabilitiesSection" data-webild-section-id="CapabilitiesSection-1" data-section="capabilities">
        <CapabilitiesSection />
      </div>

      <div id="impact" data-webild-section="ImpactStatsSection" data-webild-section-id="ImpactStatsSection-1" data-section="impact">
        <ImpactStatsSection />
      </div>

      <div id="pricing" data-webild-section="PricingSection" data-webild-section-id="PricingSection-1" data-section="pricing">
        <PricingSection />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="ABOUT THE DEAN CONSULTING GROUP"
          title="Built to Help Businesses Run Better."
          items={[
            {
              title: "Strategy + Hands-On Execution",
              description: "The Dean Consulting Group was built around a simple idea: growing businesses need more than advice—they need experienced people who can execute."
            },
            {
              title: "Operational Structure & Systems",
              description: "We bring strategy, operational support, and hands-on implementation together to create structure, solve problems, and keep businesses moving forward."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/silhouette-two-business-people-leaning-against-each-other_23-2147626359.jpg"
          imageAlt="Silhouette of DCG executive leaders"
          imageCaption="dcg strategy hub"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="CLIENT PARTNERSHIPS"
          title="Executive Client Testimonials"
          items={[
            {
              quote: "The Dean Consulting Group provided us with immediate operational structure. Their U.S.-based executive assistant integration gave our executive leadership team back valuable time every week.",
              name: "Marcus Vance",
              role: "Chief Executive Officer, Enterprise Tech"
            },
            {
              quote: "DCG transformed our disjointed customer workflows into a seamless, automated CRM and lead pipeline. Our conversion speeds increased substantially across channels.",
              name: "Helena Ross",
              role: "VP of Operations, Global Logistics"
            },
            {
              quote: "Strategy advice is easy to come by, but DCG actually rolls up their sleeves and executes. They built our SOPs, managed complex projects, and kept our entire team accountable.",
              name: "David Chen",
              role: "Managing Director, Advisory Ventures"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Strategic Advisory & Operations FAQ"
          items={[
            {
              title: "What makes The Dean Consulting Group different from traditional consulting firms?",
              description: "We don't stop at delivering strategic decks or advice. DCG provides hands-on operational implementation, dedicated U.S.-based executive assistance, systems engineering, and ongoing project management to ensure real growth."
            },
            {
              title: "How do executive assistant support packages work?",
              description: "We provide dedicated U.S.-based executive assistant support tailored to your workload. Your assistant handles inbox priority, calendar control, meeting agendas, travel, and day-to-day administrative priorities."
            },
            {
              title: "What is the onboarding process for a new engagement?",
              description: "Every partnership begins with a private executive consultation and an operational audit. We identify your core bottlenecks, design a customized strategy, and seamlessly integrate our team."
            },
            {
              title: "Can DCG assist with custom technology and CRM automation?",
              description: "Yes. Our technology team builds custom workflow automations, CRM architectures (HubSpot, Salesforce, etc.), AI phone/lead response engines, and digital infrastructure to streamline operations."
            },
            {
              title: "Are your executive support professionals U.S.-based?",
              description: "Yes, 100% of our executive assistants, project managers, and operational specialists are U.S.-based professionals with deep corporate experience."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField />
      </div>
    </>
  );
}
