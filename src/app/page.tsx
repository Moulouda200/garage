import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { OpeningHours } from "@/components/OpeningHours";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <OpeningHours />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}