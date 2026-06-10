import React from "react";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import AboutHero from "../components/about/AboutHero";
import AboutIntro from "../components/about/AboutIntro";
import MissionVision from "../components/about/MissionVision";
import CEOMessage from "../components/about/CEOMessage";
import AboutCTA from "../components/about/AboutCTA";

export default async function AboutPage() {
  "use cache";

  return (
    <main className="w-full relative bg-black min-h-screen">
      <Navbar position="sticky" />

      {/* Main Content */}
      <div className="w-full">
        <AboutHero />
        <AboutIntro />
        <MissionVision />
        <CEOMessage />
        <AboutCTA />
      </div>

      <Footer />
    </main>
  );
}
