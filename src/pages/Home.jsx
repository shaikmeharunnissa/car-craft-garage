import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import HowItWorks from "../components/HowItWorks";
import Statistics from "../components/Statistics";
import Testimonials from "../components/Testimonials";
import ContactUs from "../components/ContactUs";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <Statistics />
      <Testimonials />
      <ContactUs />
    </>
  );
}

export default Home;