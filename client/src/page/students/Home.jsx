import React, { useEffect } from "react";
import Hero from "../../components/students/Hero";
import Companies from "../../components/students/Companies";
import CourseSection from "../../components/students/CourseSection";
import TestimonialSection from "../../components/students/TestimonialSection";
import Footer from "../../components/students/Footer";
import Reveal from "../../components/students/Reveal";
import TopInstructors from "../../components/students/TopInstructors";
import LiveClasses from "../../components/students/LiveClasses";
import OfferBanner from "../../components/students/OfferBanner";
const Home = () => {

  useEffect(() => {
    document.documentElement.classList.add("snap-pages");
    return () => document.documentElement.classList.remove("snap-pages");
  }, []);

  return (
    <div className="flex w-full flex-col items-center bg-brand-50 text-center">
      <section className="snap-section w-full">
        <Hero />
      </section>
    
      <section className="snap-section w-full">
        <Reveal>
          <Companies />
        </Reveal>
      </section>


      
      <Reveal>
        <OfferBanner />

      </Reveal>
      <Reveal>
        <TopInstructors />
      </Reveal>
      <Reveal>
        <LiveClasses />
      </Reveal>
      <section className="snap-section w-full">
        <Reveal>
          <TestimonialSection />
        </Reveal>
      </section>

      <section className="snap-section w-full">
        <Footer />
      </section>
    </div>
  );
};

export default Home;