import Nav from "./(marketing)/Nav";
import Hero from "./(marketing)/Hero";
import ShiftSection from "./(marketing)/ShiftSection";
import PillarsSection from "./(marketing)/PillarsSection";
import AutosecureSection from "./(marketing)/AutosecureSection";
import CtaSection from "./(marketing)/CtaSection";
import Footer from "./(marketing)/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <ShiftSection />
      <PillarsSection />
      <AutosecureSection />
      <CtaSection />
      <Footer />
    </>
  );
}
