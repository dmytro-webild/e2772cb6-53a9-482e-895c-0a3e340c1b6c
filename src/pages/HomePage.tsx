import HeroSplitHorizon from "@/components/sections/hero/HeroSplitHorizon";
import AboutSurveyNote from "@/components/sections/about/AboutSurveyNote";
import ServicesStackedChannels from "@/components/sections/features/ServicesStackedChannels";
import GallerySurveyStack from "@/components/sections/gallery/GallerySurveyStack";
import PricingSpecSheet from "@/components/sections/pricing/PricingSpecSheet";
import TeamTiltSpecimens from "@/components/sections/team/TeamTiltSpecimens";
import CtaHorizonSplit from "@/components/sections/statement/CtaHorizonSplit";
import TerrainDotStage from "@/components/kit/TerrainDotStage";
import LoaderCrosshairLock from "@/components/loaders/LoaderCrosshairLock";
import { FEMALE_AVATAR_SILHOUETTE, MALE_AVATAR_SILHOUETTE } from "@/utils/teamAvatars";

export default function HomePage() {
  return (
    <>
      <TerrainDotStage

      />

      <LoaderCrosshairLock
        brand="ELMAN Technologies"
        coordinates="S 06.79 / E 39.21"
      />

      <div id="hero" data-webild-section="HeroSplitHorizon" data-webild-section-id="HeroSplitHorizon-1" data-section="hero" className="relative z-10" data-terrain="rise" data-scene>
        <HeroSplitHorizon
          titleTop="Elite Systems"
          titleBottom="Integration"
          description="Deploying AI, cyber security, robotics, and drone fleets for enterprise industrial systems in East Africa."
          readout={{
            value: "Tanzania",
            label: "Mission-critical systems and robotics"
          }}
          beacon={{
            label: "Tanzanite Park",
            coordinates: "S 6.792 / E 39.270",
            elevation: 24
          }}
          primaryButton={{
            text: "Our services",
            href: "#services"
          }}
          secondaryButton={{
            text: "Meet leadership",
            href: "#about"
          }}
          scrollLabel="Scroll to explore"
          introDelay={1.6}
        />
      </div>

      <div id="about" data-webild-section="AboutSurveyNote" data-webild-section-id="AboutSurveyNote-1" data-section="about" className="relative z-10" data-terrain="valley">
        <AboutSurveyNote
          label="Our Mission"
          title="Architecting the 4IR blueprint across East Africa"
          description="We serve as the technical layer for corporations and state agencies building safer, automated, and hyper-connected networks across Tanzania and East Africa."
          imageSrc="https://img.b2bpic.net/free-photo/shareholders-meet-with-solar-panels-plant-managers-ask-technical-questions_482257-119331.jpg"
          imageAlt="Shareholders meet with solar panels plant managers to ask technical questions"
          meta="TZ / 4IR Grid / 2026"
          items={[
            {
              value: "4IR",
              label: "Industrial Systems"
            },
            {
              value: "UAV",
              label: "Drone Technology"
            },
            {
              value: "AI",
              label: "Cyber Security"
            },
            {
              value: "2026",
              label: "Operational Matrix"
            }
          ]}
          primaryButton={{
            text: "Our Services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesStackedChannels" data-webild-section-id="ServicesStackedChannels-1" data-section="services" className="relative z-10" data-terrain="valley">
        <ServicesStackedChannels
          label="Capabilities"
          title="Engineered for mission critical operations"
          items={[
            {
              title: "Cyber Security",
              description: "Hardening enterprise networks with partner Vehere.",
              channel: "CH 01"
            },
            {
              title: "AI Systems",
              description: "Building custom backend AI for operational decisions.",
              channel: "CH 02"
            },
            {
              title: "Drone Systems",
              description: "Deploying heavy-endurance UAVs from ideaForge.",
              channel: "CH 03"
            },
            {
              title: "Custom Software",
              description: "Custom gRPC web and cloud software architectures.",
              channel: "CH 04"
            }
          ]}
          note="Elite 4IR integration across East Africa."
          linkButton={{
            text: "Get in touch",
            href: "#cta"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySurveyStack" data-webild-section-id="GallerySurveyStack-1" data-section="gallery" className="relative z-10" data-terrain="valley" data-scene>
        <GallerySurveyStack
          label="Field Deployments"
          title="Selected Mission Integrations"
          linkButton={{
            text: "Contact Engineers",
            href: "#cta"
          }}
          items={[
            {
              title: "UAV Power Grid Thermal Inspection",
              category: "Drone UAV",
              meta: "S 6.7924 / E 39.2083",
              imageSrc: "https://img.b2bpic.net/free-photo/close-view-flying-drone_1268-20573.jpg",
              imageAlt: "Close view of a flying drone"
            },
            {
              title: "Enterprise Cyber Threat Radar Node",
              category: "Cyber Security",
              meta: "Dar es Salaam Hub",
              imageSrc: "https://img.b2bpic.net/free-vector/big-data-blue-wave-visualization-futuristic-infographic-information-aesthetic-design-visual-data-complexity-complex-business-chart-analytics-social-network-representation-abstract-data-graph_1217-6234.jpg",
              imageAlt: "Big data blue wave visualization Futuristic infographic Information aesthetic design Visual data complexity Complex busi"
            },
            {
              title: "Autonomous Port Container Tracking",
              category: "AI Robotics",
              meta: "S 6.8241 / E 39.2885",
              imageSrc: "https://img.b2bpic.net/free-photo/technological-futuristic-holograms-logistics-means-transport_23-2151663054.jpg",
              imageAlt: "Technological and futuristic holograms for logistics means of transport"
            },
            {
              title: "Industrial Plant Robotics Telemetry",
              category: "Automation",
              meta: "Mtwara Facility",
              imageSrc: "https://img.b2bpic.net/free-photo/managers-running-code-data-center_482257-89088.jpg",
              imageAlt: "Managers running code in data center"
            },
            {
              title: "Agriculture Aerial Survey Matrix",
              category: "Aerial Survey",
              meta: "Arusha Sector",
              imageSrc: "https://img.b2bpic.net/free-photo/drone-quad-copter-with-high-resolution-digital-camera-green-corn-field_146671-19056.jpg",
              imageAlt: "Drone quad copter with high resolution digital camera on green corn field"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingSpecSheet" data-webild-section-id="PricingSpecSheet-1" data-section="pricing" className="relative z-10" data-terrain="valley">
        <PricingSpecSheet
          label="Engagement Models"
          title="Enterprise deployment and system integration plans"
          items={[
            {
              title: "Pilot Integration",
              price: "Custom",
              period: "per facility",
              description: "Targeted systems proof of concept engineered for critical local infrastructure.",
              features: [
                {
                  label: "Scope",
                  value: "Single Facility"
                },
                {
                  label: "UAV Platform",
                  value: "ideaForge Ready"
                },
                {
                  label: "Cyber Defense",
                  value: "Vehere Shield"
                },
                {
                  label: "Support Tier",
                  value: "Standard Core"
                }
              ],
              button: {
                text: "Start pilot",
                href: "#cta"
              }
            },
            {
              title: "Enterprise Matrix",
              price: "Custom",
              period: "annual retainer",
              description: "Full scale multi-layered transformation with integrated security and autonomous fleet operations.",
              features: [
                {
                  label: "Scope",
                  value: "Full Network"
                },
                {
                  label: "UAV Platform",
                  value: "ideaForge Fleet"
                },
                {
                  label: "Cyber Defense",
                  value: "Vehere Suite"
                },
                {
                  label: "Support Tier",
                  value: "Dedicated Core"
                }
              ],
              button: {
                text: "Consult engineers",
                href: "#cta"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamTiltSpecimens" data-webild-section-id="TeamTiltSpecimens-1" data-section="team" className="relative z-10" data-terrain="valley">
        <TeamTiltSpecimens
          label="Leadership"
          title="The executive steering matrix"
          button={{
            text: "Contact leadership",
            href: "#cta"
          }}
          items={[
            {
              name: "Elisha Thomas Mwakalambile",
              role: "CEO & Founder",
              meta: "Tanzania",
              imageSrc: MALE_AVATAR_SILHOUETTE
            },
            {
              name: "Markson Fanuel",
              role: "Co-Founder & CTO",
              meta: "Tanzania",
              imageSrc: MALE_AVATAR_SILHOUETTE
            },
            {
              name: "Miss Pristine Fulgence",
              role: "Chief Operating Officer",
              meta: "Tanzania",
              imageSrc: FEMALE_AVATAR_SILHOUETTE
            },
            {
              name: "Leah Price",
              role: "Head of Cyber Security",
              meta: "Tanzania",
              imageSrc: FEMALE_AVATAR_SILHOUETTE
            },
            {
              name: "Ethan Murphy",
              role: "Robotics Integration Lead",
              meta: "Tanzania",
              imageSrc: MALE_AVATAR_SILHOUETTE
            },
            {
              name: "Natalie Kelly",
              role: "UAV Systems Specialist",
              meta: "Tanzania",
              imageSrc: FEMALE_AVATAR_SILHOUETTE
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaHorizonSplit" data-webild-section-id="CtaHorizonSplit-1" data-section="cta" className="relative z-10" data-terrain="calm">
        <CtaHorizonSplit
          label="Connect"
          title="Upgrade Your 4IR Matrix"
          primaryButton={{
            text: "Email ELMAN Team",
            href: "mailto:info@elmantechnologies.com"
          }}
          secondaryButton={{
            text: "Call Direct Line",
            href: "tel:+255795324150"
          }}
        />
      </div>
    </>
  );
}
