import { Header } from "../components/friend/Header";
import { Hero } from "../components/friend/Hero";
import { HowItWorks } from "../components/friend/HowItWorks";
import { Principles } from "../components/friend/Principles";
import { Cases } from "../components/friend/Cases";
import { Reviews } from "../components/friend/Reviews";
import { Pricing } from "../components/friend/Pricing";
import { Team } from "../components/friend/Team";
import { Faq } from "../components/friend/Faq";
import { LeadForm } from "../components/friend/LeadForm";
import { CrossLink } from "../components/friend/CrossLink";
import { Footer } from "../components/friend/Footer";
export function FriendPage() {
  return (
    <div className="page" data-page="0">
      <Header />
      <div className="screen" tabIndex={-1}>
        <main>
          <Hero />
          <HowItWorks />
          <Principles />
          <Cases />
          <Reviews />
          <Pricing />
          <Team />
          <Faq />
          <LeadForm />
          <CrossLink />
          <Footer />
        </main>
      </div>
    </div>
  );
}
