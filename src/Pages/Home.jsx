import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import HeroHome from "../Components/HeroHome";
import Aboutus from "../Components/Aboutus";
import Services from "../Components/Services";
import ServiceComp from "../Components/Projects";
import Projects from "../Components/Projects";
import Testomonials from "../Components/Testomonials";
import Slider from "../Components/Slider";
import GetQuote from "../Components/GetQuote";
import Footer from "../Components/Footer";
import MobileNav from "../Components/MobileNav";

export default function Home() {
  const [isOpen, setOpen] = useState(false);

  function ToggleMobileNav() {
    setOpen((s) => !s);
  }

  return (
    <>
      {isOpen && <MobileNav setOpen={ToggleMobileNav} />}
      <Navbar setOpen={ToggleMobileNav} />
      <HeroHome />
      <Aboutus />
      <Services />
      <Projects />
      <Slider />
      <GetQuote />
      <Footer />
    </>
  );
}
