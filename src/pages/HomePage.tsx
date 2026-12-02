import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import StatementHighlightQuote from "@/components/sections/statement/StatementHighlightQuote";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Keeping Air-Cooled Alive"
          description="Sydney's classic VW workshop specialising in Type 3, Beetle, and Kombi restoration, service, and custom mechanical work."
          stats={[
            {
              value: "2014",
              label: "Established"
            },
            {
              value: "100%",
              label: "Air-Cooled"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-car-engine_1170-1511.jpg"
          imageAlt="close up of car engine"
          primaryButton={{
            text: "Book a service",
            href: "#cta-checker-flag-1"
          }}
        />
      </div>

      <div id="statement-highlight-quote-1" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="statement-highlight-quote-1">
        <StatementHighlightQuote
          parts={[
            {
              text: "Wrenching on classic Volkswagens in Sydney since 2014, we treat every flat-four engine with genuine precision."
            },
            {
              text: "We keep air-cooled history alive",
              highlight: true
            },
            {
              text: "with an enduring passion for rare Type 3 Fastbacks, Notchbacks, Beetles, and Kombis."
            }
          ]}
          author={{
            name: "Liam Hayes",
            role: "Founder & Master Mechanic"
          }}
          photos={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-hipster-girl-jeans-jacket-head-scarf-tire-fitting-zone_627829-9503.jpg",
              imageAlt: "Young hipster girl in jeans jacket and head scarf at tire fitting zone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/two-bearded-brutal-mechanics-repair-car-lift-garage-repairing-car-suspension-service-station_613910-6641.jpg",
              imageAlt: "two mechanics working on car suspension"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Proper workshop service"
          items={[
            {
              title: "Engine Rebuilds",
              description: "Full teardowns, machining, and precision assemblies for all air-cooled flat-fours.",
              meta: "Custom quote",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/headlight-lamp-car_1203-2274.jpg",
              imageAlt: "close up of classic car headlight"
            },
            {
              title: "Carb Tuning",
              description: "Single and dual-carburettor jetting, linkage setup, and synchronization.",
              meta: "From $280",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-pilot-mechanic-uniform-flying-helmet-repairing-dismantled-airplane-turbine-open-air-museum_613910-5359.jpg",
              imageAlt: "Portrait of a pilot-mechanic in uniform and flying helmet, repairing the dismantled airplane turbine in an open-air museum."
            },
            {
              title: "Suspension & Brakes",
              description: "Beam drop, beam narrowing, disc brake upgrades, and complete system overhauls.",
              meta: "From $450",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-closeup-shot-white-retro-car-with-beautiful-steering-wheel_181624-26910.jpg",
              imageAlt: "High angle closeup shot of a white retro car with a beautiful steering wheel"
            },
            {
              title: "Electrical Conversions",
              description: "Complete rewiring and clean 6V to 12V conversions for modern reliability.",
              meta: "From $650",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/selective-focus-point-headlight-lamp-car_1339-6303.jpg",
              imageAlt: "Selective focus point on Headlight lamp car"
            },
            {
              title: "Rust Repair",
              description: "Hand-crafted metalwork, floor pan replacements, and structural body restoration.",
              meta: "Custom quote",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-middle-age-man-videographer-studio_613910-11063.jpg",
              imageAlt: "Portrait of middle age man videographer in a studio."
            },
            {
              title: "Roadworthy Prep",
              description: "Comprehensive safety checks and pink slip inspections for NSW registration.",
              meta: "From $120",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-servicing-car-engine_1170-1261.jpg",
              imageAlt: "Mechanic servicing a car engine"
            },
            {
              title: "Parts Sourcing",
              description: "Hunting down rare NOS and hard-to-find components for Type 3, Beetle, and Kombi.",
              meta: "Custom search",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-headlights-bumper-old-rusty-black-automobile_181624-6360.jpg",
              imageAlt: "Vertical of the headlights and the bumper of an old rusty black automobile"
            }
          ]}
          viewText="Details"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Projects"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-shot-interior-car-including-steering-wheel_181624-14989.jpg",
              imageAlt: "interior view of classic car dashboard"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/headlight-lamp-car_74190-1953.jpg",
              imageAlt: "close up of classic car headlight"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/headlight-lamp-car_74190-5331.jpg",
              imageAlt: "rear tail lights of classic car"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/interior-red-saloon-black-luxury-sedan-car_114579-5077.jpg",
              imageAlt: "Interior, red saloon of a black luxury sedan car."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/two-metal-drain-strainers-marble_58702-25750.jpg",
              imageAlt: "Two metal drain strainers on marble"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-examining-car-with-lamp_1170-1291.jpg",
              imageAlt: "Mechanic examining a car with lamp"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-polishing-shoe_23-2149007466.jpg",
              imageAlt: "Close up man polishing shoe"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-engaged-household-tasks-scenery_23-2151741295.jpg",
              imageAlt: "Man engaged in household tasks scenery"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="Word from the driveways"
          ariaLabel="Customer testimonials for South City Customs"
          items={[
            {
              name: "Liam Hayes",
              role: "1968 Type 3 Fastback owner",
              quote: "Finally found a garage that knows the twin-carb setup on a Type 3 inside out. *Runs like a dream.*",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-man-close-up-hard-light_1321-497.jpg",
              imageAlt: "portrait of a man"
            },
            {
              name: "Katie Graham",
              role: "1974 VW Beetle owner",
              quote: "Honest advice, fair pricing, and they *converted my 6V electricals* so it starts every single morning.",
              imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580535.jpg",
              imageAlt: "female mechanic inspecting a car"
            },
            {
              name: "Tyler Carter",
              role: "1966 Split-Screen Kombi owner",
              quote: "They sourced *genuine NOS trim pieces* I thought were impossible to find anywhere in Australia.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-sunglasses-cabriolet_1321-1413.jpg",
              imageAlt: "man sitting in a cabriolet"
            },
            {
              name: "Imogen Okafor",
              role: "1971 Type 3 Notchback owner",
              quote: "The only workshop in Sydney I trust with my Notchback. *True old-school mechanics* who care.",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-examining-car-wheel-brake-disc_1170-1332.jpg",
              imageAlt: "mechanic working on car suspension"
            },
            {
              name: "Owen Price",
              role: "1969 Squareback owner",
              quote: "Sorted out my floor pan rust and *dialled in twin carbs* perfectly. Outstanding workshop craft.",
              imageSrc: "https://img.b2bpic.net/free-photo/retro-car-parked-grass_158595-1894.jpg",
              imageAlt: "mechanic working on greasy engine"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Before you visit"
          ariaLabel="Frequently asked questions"
          items={[
            {
              title: "Do you work on modern water-cooled Volkswagens?",
              description: "No. Our Alexandria workshop is strictly equipped for classic air-cooled engines and vintage chassis, including Beetle, Kombi, and Type 3 models."
            },
            {
              title: "Can you source original parts for Type 3 models?",
              description: "Yes. We maintain a trusted international and local network to hunt down hard-to-find rare components for Type 3 Fastbacks, Squarebacks, Notchbacks, Beetles, and Kombis."
            },
            {
              title: "Do you perform NSW pink slip safety inspections?",
              description: "Yes. We conduct official roadworthy pink slip inspections tailored for classic vehicles, ensuring your air-cooled VW is safe and road ready."
            },
            {
              title: "Can you convert vintage 6V electrical systems to 12V?",
              description: "We perform complete 6V to 12V electrical conversions including upgraded alternators, starters, relays, and wiper motors while keeping the interior looking period correct."
            },
            {
              title: "How long does a typical air-cooled engine rebuild take?",
              description: "Turnaround times depend on parts availability and machining requirements. Contact our workshop directly to discuss your build specifications and timeline."
            }
          ]}
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to get your classic air-cooled VW running right?"
          primaryCta={{
            text: "Email the shop",
            href: "mailto:hello@southcitycustoms.com.au"
          }}
        />
      </div>
    </>
  );
}
