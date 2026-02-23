import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Categories from "@/components/Categories";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Properties from "@/components/Properties";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Properties />
      <Categories />
      <About />
      <Services />
      <Testimonials />
      <CTA />
      <Contact />
      <BackToTop />
      <Footer />
    </div>
  );
};

export default page;
