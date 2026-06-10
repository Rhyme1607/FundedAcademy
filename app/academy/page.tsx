import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import Hero from "../components/academy/Hero";
import IntroSection from "../components/academy/IntroSection";
import LearningHub from "../components/academy/LearningHub";
import ProgramGuidelines from "../components/academy/ProgramGuidelines";
import Payments from "../components/academy/Payments";
import SupportTroubleshoot from "../components/academy/SupportTroubleshoot";
import Community from "../components/academy/Community";

export default async function AcademyPage() {
  "use cache";

  return (
    <main className="min-h-screen bg-white text-[#161616] overflow-x-hidden">
      <Navbar theme="light" />
      <Hero />
      <IntroSection />
      <LearningHub />
      <ProgramGuidelines />
      <Payments />
      <SupportTroubleshoot />
      <Community />
      <Footer theme="light" />
    </main>
  );
}
