import React from "react";
import Hero from "../components/Hero";
import Seo from "../components/Seo";

import Amenities from "../components/Amenities";
import UnitSection from "../components/UnitSection";
import IntroSection from "../components/IntroSection";

function Home({ onOpenModal }) {
  return (
    <>
      {/* SEO: define the homepage metadata for the primary property search intent. */}
      <Seo
        title="Luxury Apartments in Riverside, Nairobi | Riverside Azure"
        description="Explore premium 1, 2 and 3 bedroom apartments in Riverside, Nairobi. Riverside Azure offers contemporary residences and residential living at 25 Riverside Drive."
        canonicalPath="/"
        ogTitle="Luxury Apartments in Riverside, Nairobi | Riverside Azure"
        ogDescription="Discover premium apartments in Riverside, Nairobi with Riverside Azure, including 1, 2 and 3 bedroom residences at 25 Riverside Drive."
      />

      <main style={{ width: "100%", overflowX: "hidden" }}>
        <Hero onCtaClick={onOpenModal} />
        <IntroSection />
        <UnitSection onInquire={onOpenModal} />
        <Amenities />
      </main>
    </>
  );
}

export default Home;
