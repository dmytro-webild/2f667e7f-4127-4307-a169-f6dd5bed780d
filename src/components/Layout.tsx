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
              href: "#home"
            },
            {
              name: "Solutions",
              href: "#model"
            },
            {
              name: "Capabilities",
              href: "#services"
            },
            {
              name: "About",
              href: "#about"
            }
          ]}
          primaryButton={{
            text: "Consultation",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="The Dean Consulting Group"
          note="Strategic intelligence, premium marketing, and operational performance for forward-thinking enterprises."
          columns={[
            {
              title: "Capabilities",
              links: [
                {
                  text: "Strategic Consulting",
                  href: "#services"
                },
                {
                  text: "Business Solutions",
                  href: "#model"
                },
                {
                  text: "Data Analytics",
                  href: "#services"
                },
                {
                  text: "Operations Strategy",
                  href: "#model"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About DCG",
                  href: "#about"
                },
                {
                  text: "Client Success",
                  href: "#testimonial"
                },
                {
                  text: "Key Questions",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Private Consultation",
                  href: "#contact"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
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
