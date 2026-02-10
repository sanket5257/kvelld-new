import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SelectedWorks from "@/components/SelectedWorks";
import ProjectGallery from "@/components/ProjectGallery";
import Services from "@/components/Services";
import ProcessOutcomes from "@/components/ProcessOutcomes";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import GetInTouch from "@/components/GetInTouch";
import BottomDock from "@/components/BottomDock";

export default function Home() {
  return (
    <div className="relative w-full bg-white">
      <Navbar />
      <Hero />

      {/* Hero BG SVG — spans across hero/works boundary */}
      <div
        className="absolute left-0 right-0 top-[120vh] -translate-y-1/2 h-[120vw] lg:h-[150vw] z-20 pointer-events-none"
        
      >
        <Image
          src="/img/hero.svg"
          alt=""
          fill
          className="object-cover md:object-contain lg:object-cover w-full"
          priority
        />
      </div>

      <SelectedWorks />
      <ProjectGallery />
      <Services />
      <ProcessOutcomes />
      <About />
      <Testimonials />
      <GetInTouch />
      <BottomDock />
    </div>
  );
}
