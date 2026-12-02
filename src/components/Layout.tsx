import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

const LOGO_BADGE_URL = "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796198969669-q2aqhypo.jpg";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="ink" data-card="ink" data-pattern="rails">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="South City Customs"
          logoSrc={LOGO_BADGE_URL}
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "About",
              href: "#statement-highlight-quote-1"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Gallery",
              href: "#gallery"
            },
            {
              name: "Contact",
              href: "#cta-checker-flag-1"
            }
          ]}
          cta={{
            text: "Book a Service",
            href: "#cta-checker-flag-1"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "Facebook",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="ink" data-card="ink" data-pattern="rails">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="South City Customs"
          logoSrc={LOGO_BADGE_URL}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "About Garage",
                  href: "#statement-highlight-quote-1"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Project Gallery",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Workshop",
              links: [
                {
                  text: "Customer Reviews",
                  href: "#testimonial-highlight-skip"
                },
                {
                  text: "Workshop FAQ",
                  href: "#faq-highlight-rows"
                },
                {
                  text: "Book a Service",
                  href: "#cta-checker-flag-1"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@southcitycustoms.com.au",
                  href: "mailto:hello@southcitycustoms.com.au"
                },
                {
                  text: "14 Botany Road, Alexandria NSW 2015",
                  href: "#cta-checker-flag-1"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 South City Customs. Classic VW Specialists.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Workshop Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
