import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TheProblem from "@/components/TheProblem";
import HowItWorks from "@/components/HowItWorks";
import ClinicalGovernance from "@/components/ClinicalGovernance";
import WhyWhatsApp from "@/components/WhyWhatsApp";
import Outcomes from "@/components/Outcomes";
import CommissioningModel from "@/components/CommissioningModel";
import WhoWeAre from "@/components/WhoWeAre";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TheProblem />
        <HowItWorks />
        <ClinicalGovernance />
        <WhyWhatsApp />
        <Outcomes />
        <CommissioningModel />
        <WhoWeAre />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
