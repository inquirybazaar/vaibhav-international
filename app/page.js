import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import Industries from "@/components/Industries";
import Faq from "@/components/Faq";
import VideoReveal from "@/components/VideoReveal";
import Carousel from "@/components/Carousel";
import FeaturedProduct from "@/components/FeaturedProduct";
import CategoriesP from "@/components/CategoriesP";
import CTA from "@/components/CTA";
import HowWeWork from "@/components/HowWeWork";
import Products from "@/components/Products";
import ContactUs from "@/components/ContatUs";

export default function Home() {
  return (
   <main className="relative overflow-x-clip">
      <Hero />
      <FeaturedProduct/>
      <Carousel/>
      <About />
      <CategoriesP />
      <HowWeWork/>
      <CTA/>
      <WhyChoose />
      <Products/>
      <Industries />
      <VideoReveal />
      <Faq />
      <ContactUs/>
    </main>
  );
}
