import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ProductDetail from "@/components/product/ProductDetail";
import Benefits from "@/components/sections/Benefits";
import Ingredients from "@/components/sections/Ingredients";
import HowToUse from "@/components/sections/HowToUse";
import Reviews from "@/components/sections/Reviews";
import CtaBand from "@/components/sections/CtaBand";
import Order from "@/components/sections/Order";
import Faq from "@/components/sections/Faq";

// Page sirf sections jorta hai. Har section ka apna component aur CSS hai.
export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ProductDetail />
        <Benefits />
        <Ingredients />
        <HowToUse />
        <Reviews />
        <CtaBand />
        <Order />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
