import ContentSection from "@/components/Home/Body/ContentSection";
import Hero from "@/components/Home/Hero/HeroSection";
import HybridSection from "@/components/Home/Hybrid/HybridSection";
import Pricing from "@/components/Home/pricing/Pricing";
import LatestListings from "@/components/Home/Products/LatestListings";
import SharedSpace from "@/components/Home/SharedSpace/SharedSpace";
import HowItWorks from "@/components/Home/works/HowItWorks";


export default function Home() {
  return (
    <div className="">
      <Hero />

      <ContentSection/>

      <LatestListings/>


      <SharedSpace/>

      <HowItWorks/>

      <HybridSection/>


      {/* <Pricing/> */}
    </div>
  );
}
