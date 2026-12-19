import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="The Dean Consulting Group"
          navItems={[
            {
              name: "Overview",
              href: "/#home"
            },
            {
              name: "Ecosystem",
              href: "/#model"
            },
            {
              name: "Capabilities",
              href: "/#services"
            },
            {
              name: "Philosophy",
              href: "/#about"
            },
            {
              name: "Plans & Pricing",
              href: "/pricing"
            },
            {
              name: "Let's Talk",
              href: "/contact"
            },
            {
              name: "FAQ",
              href: "/#faq"
            }
          ]}
          primaryButton={{
            text: "Private Consultation",
            href: "/contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="The Dean Consulting Group"
          note="Strategy | Operations | Growth. We Don't Just Advise. We Execute."
          columns={[
            {
              title: "Capabilities",
              links: [
                {
                  text: "Executive & Admin Support",
                  href: "/#services"
                },
                {
                  text: "Operations & Systems",
                  href: "/#services"
                },
                {
                  text: "Project & Team Management",
                  href: "/#services"
                },
                {
                  text: "Marketing & Advertising",
                  href: "/#services"
                },
                {
                  text: "Social Media & Content",
                  href: "/#services"
                },
                {
                  text: "AI, Automation & Tech",
                  href: "/#services"
                },
                {
                  text: "Business Consulting",
                  href: "/#services"
                },
                {
                  text: "Specialized Support",
                  href: "/#services"
                }
              ]
            },
            {
              title: "Organization",
              links: [
                {
                  text: "About DCG",
                  href: "/#about"
                },
                {
                  text: "Plans & Pricing",
                  href: "/pricing"
                },
                {
                  text: "Brand Pillars",
                  href: "/#about"
                },
                {
                  text: "Execution Methodology",
                  href: "/contact#what-to-expect"
                },
                {
                  text: "Key Questions",
                  href: "/#faq"
                }
              ]
            },
            {
              title: "Consultation",
              links: [
                {
                  text: "Schedule Consultation",
                  href: "/contact"
                },
                {
                  text: "Client Inquiry Form",
                  href: "/contact"
                }
              ]
            }
          ]}
          copyright="© 2026 The Dean Consulting Group. All rights reserved."
        />
      </footer>
    </div>
  );
}
