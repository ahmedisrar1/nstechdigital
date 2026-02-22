import Hero from "../sections/Hero.jsx";
import Features from "../sections/Features.jsx";
import Services from "../sections/Services.jsx";
import Pricing from "../sections/Pricing.jsx";
import Testimonials from "../sections/Testimonials.jsx";
import FAQ from "../sections/FAQ.jsx";
import CTA from "../sections/CTA.jsx";
import Solutions from "../sections/Solutions.jsx";
import Showcase from "../sections/Showcase.jsx";
import ServicesShowcase from "../sections/ServicesShowcase.jsx";
import CustomPrompts from "../sections/CustomPrompts.jsx";
import WorkProcess from "../sections/WorkProcess.jsx";
import Newsletter from "../sections/Newsletter.jsx";
import ProjectDiscuss from "../sections/ProjectDiscuss.jsx";

export default function Home(){
  return (
    <>
      <Hero/>
      <Features/>
      <Services/>
      <Solutions/>
       <Showcase />
     
       <ServicesShowcase/>
  <ProjectDiscuss/>
       <CustomPrompts />
       <Newsletter/>
       <WorkProcess />
      <Pricing/>
      <Testimonials/>
      <FAQ/>
      <CTA/>
    </>
  );
}
