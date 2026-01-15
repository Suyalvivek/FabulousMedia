import React from "react";
import HeroSection from "../components/HeroSection/HeroSection";
import AboutSection from "../components/AboutSection/AboutSection";
import PortfolioSection from "../components/PortfolioSection/PortfolioSection";
import ServicesSection from "../components/ServicesSection/ServicesSection";
import WhyChooseUsSection from "../components/WhyChooseUsSection/WhyChooseUsSection";
import ProcessSection from "../components/ProcessSection/ProcessSection";
import TestimonialsSection from "../components/TestimonialsSection/TestimonialsSection";
import CTASection from "../components/CTASection/CTASection";
import FooterSection from "../components/FooterSection/FooterSection";
import FluidCursor from "../components/FluidCursor/FluidCursor";
import TrustedBrands from "../components/TrustedBrands/TrustedBrands";
import Header from "../components/Header/Header";

export default function Home() {
  return (
    <div className="min-h-screen">
      <FluidCursor />
      <Header />

      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TrustedBrands />

      <TestimonialsSection />
      <CTASection />
      <FooterSection />
    </div>
  );
}
