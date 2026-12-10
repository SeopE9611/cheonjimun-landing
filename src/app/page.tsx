import { ApplicationForm } from "./_components/application-form";
import { Event } from "./_components/event";
import { Features } from "./_components/features";
import { Hero } from "./_components/hero";
import { ScrollReveals } from "./_components/scroll-reveals";
import { ServiceIntro } from "./_components/service-intro";
import { Footer, Header } from "./_components/site-shell";

export default function Home() {
  return (
    <>
      <span id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ServiceIntro />
        <Features />
        <Event />
        <ApplicationForm />
      </main>
      <Footer />
      <ScrollReveals />
    </>
  );
}
