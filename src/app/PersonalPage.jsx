import { Header } from "../components/personal/Header";
import { Hero } from "../components/personal/Hero";
import { HowItWorks } from "../components/personal/HowItWorks";
import { Scenario } from "../components/personal/Scenario";
import { Timeline } from "../components/personal/Timeline";
import { Rules } from "../components/personal/Rules";
import { Pricing } from "../components/personal/Pricing";
import { Faq } from "../components/personal/Faq";
import { LeadForm } from "../components/personal/LeadForm";
import { CrossLink } from "../components/personal/CrossLink";
import { Footer } from "../components/personal/Footer";
export function PersonalPage() {
  return (
    <div className="page" data-page="1" hidden>
      <Header />
      <div className="screen" tabIndex={-1}>
        <main>
          <Hero />
          <HowItWorks />
          <Scenario />
          <Timeline />
          <Rules />
          <Pricing />
          <Faq />
          <LeadForm />
          <CrossLink />
          <Footer />
        </main>
      </div>
    </div>
  );
}
