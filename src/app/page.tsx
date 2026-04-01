import Hero from "@/components/home/Hero";
import FocusAreas from "@/components/home/FocusAreas";
import StrategyPreview from "@/components/home/StrategyPreview";
import AboutPreview from "@/components/home/AboutPreview";
import ExperiencePreview from "@/components/home/ExperiencePreview";
import ContactCTA from "@/components/home/ContactCTA";
import { PersonJsonLd } from "@/components/JsonLd";
import { heroContent } from "@/content/hero";
import { contactDetails } from "@/content/contact";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const fullBleedSectionClass =
  "w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-white";

export default function Home() {
  return (
    <>
      <PersonJsonLd
        name={heroContent.name}
        jobTitle="Operations and Strategy Professional"
        description={heroContent.positioningStatement}
        url={siteUrl}
        sameAs={[contactDetails.linkedIn]}
        image={heroContent.photoUrl}
      />
      <Hero />
      <div className={fullBleedSectionClass}>
        <FocusAreas />
      </div>
      <div className={fullBleedSectionClass}>
        <ExperiencePreview />
      </div>
      <div className={fullBleedSectionClass}>
        <AboutPreview />
      </div>
      <StrategyPreview />
      <ContactCTA />
    </>
  );
}
