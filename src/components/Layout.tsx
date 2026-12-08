import { Outlet } from "react-router-dom";
import NavbarHudCorners from "@/components/navbars/NavbarHudCorners";
import FooterHorizonMark from "@/components/sections/footer/FooterHorizonMark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudCorners
          brand="ELMAN Technologies"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Solutions",
              href: "#services"
            },
            {
              name: "Deployments",
              href: "#gallery"
            },
            {
              name: "Leadership",
              href: "#team"
            },
            {
              name: "Frameworks",
              href: "#pricing"
            },
            {
              name: "Contact",
              href: "#cta"
            }
          ]}
          primaryButton={{
            text: "Consult Engineers",
            href: "#cta"
          }}
          contactLink={{
            text: "info@elmantechnologies.com",
            href: "mailto:info@elmantechnologies.com"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-10" data-terrain="calm">
        <FooterHorizonMark
          brand="ELMAN Technologies"
          coordinates="S 6.7924 / E 39.2711"
          location="Dar es Salaam, Tanzania"
          copyright="© 2026 ELMAN Technologies. All rights reserved."
          backToTop={{
            text: "Back to top",
            href: "#hero"
          }}
          legal={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Compliance",
              href: "#"
            }
          ]}
          columns={[
            {
              title: "Capabilities",
              items: [
                {
                  text: "4IR Integration",
                  href: "#services"
                },
                {
                  text: "Robotics & UAVs",
                  href: "#about"
                },
                {
                  text: "Deployment Gallery",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Organization",
              items: [
                {
                  text: "Leadership Matrix",
                  href: "#team"
                },
                {
                  text: "Integration Tiers",
                  href: "#pricing"
                },
                {
                  text: "Direct Contact",
                  href: "#cta"
                }
              ]
            },
            {
              title: "Alliances",
              items: [
                {
                  text: "ideaForge UAV Systems",
                  href: "#"
                },
                {
                  text: "Vehere Cyber Security",
                  href: "#"
                },
                {
                  text: "Tanzanite Park HQ",
                  href: "#cta"
                }
              ]
            }
          ]}
          positionText="Headquarters"
        />
      </footer>
    </div>
  );
}
