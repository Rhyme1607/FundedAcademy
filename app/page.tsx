import { Suspense } from "react";
import dynamic from "next/dynamic";
import Hero from "./components/home/Hero";
import Navbar from "./components/shared/Navbar";
import FeaturesSection from "./components/home/FeaturesSection";
import PlatformInfo from "./components/home/PlatformInfo";
import AboutFundedAcademy from "./components/home/AboutFundedAcademy";

// Lazy load below-the-fold components
const ProgramsAndChallenges = dynamic(
  () => import("./components/home/ProgramsAndChallenges"),
);
const ChallengeConfigurator = dynamic(
  () => import("./components/home/ChallengeConfigurator"),
);
const PaymentMethods = dynamic(
  () => import("./components/home/PaymentMethods"),
);
const TrustpilotCarousel = dynamic(
  () => import("./components/home/TrustpilotCarousel"),
);
const HowItWorks = dynamic(() => import("./components/home/HowItWorks"));
const Footer = dynamic(() => import("./components/shared/Footer"));
// VideoSection was imported but not used in the original file, removing it.

export default async function Home() {
  "use cache";

  return (
    <main className="w-full relative bg-[#111]">
      <Navbar />

      {/* Main Container with max-width for content */}
      <div className="w-full">
        <Hero />

        <FeaturesSection />

        <PlatformInfo />

        <AboutFundedAcademy />

        <Suspense fallback={null}>
          <ProgramsAndChallenges />
        </Suspense>

        <Suspense fallback={null}>
          <ChallengeConfigurator />
        </Suspense>

        <Suspense fallback={null}>
          <PaymentMethods />
        </Suspense>

        <Suspense fallback={null}>
          <TrustpilotCarousel />
        </Suspense>

        <Suspense fallback={null}>
          <HowItWorks />
        </Suspense>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </main>
  );
}
