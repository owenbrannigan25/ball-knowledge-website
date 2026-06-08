import AddToHomeScreen from "@/components/AddToHomeScreen";
import ChallengeStrip from "@/components/ChallengeStrip";
import ExtraTimePromo from "@/components/ExtraTimePromo";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import ModeCards from "@/components/ModeCards";
import ScreenshotShowcase from "@/components/ScreenshotShowcase";
import SocialContact from "@/components/SocialContact";
import TryAppCTA from "@/components/TryAppCTA";
import WhatItDoes from "@/components/WhatItDoes";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ChallengeStrip />
        <WhatItDoes />
        <ModeCards />
        <HowItWorks />
        <AddToHomeScreen />
        <ScreenshotShowcase />
        <TryAppCTA />
        <ExtraTimePromo />
        <SocialContact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
