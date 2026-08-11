import React from "react";
import { BiCode } from "react-icons/bi";
import ButtonPrimary from "./ButtonPrimary";
import { FaArrowRight } from "react-icons/fa6";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Hero from "./TypeWriter";
import Logos from "./Logos";
import { easeInOut, motion } from "motion/react";
import ButtonPrimaryCall from "./CallToActionBtn";
import CompletedProject from "./CompletedProject";
export default function HeroHome() {
  return (
    <section
      id="home"
      className="flex justify-center items-center  p-12 relative"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: easeInOut }}
        className="flex flex-col gap-8 items-center"
      >
        <p>Hi, I am Usman.</p>
        <h1 className="md:text-7xl sm:text-5xl text-4xl font-bold text-center">
          FRONT END DEVELOPER
        </h1>
        <Hero />
        <p className="leading-7">
          I am a front developer based in Pakistan. I specialize in building
          fast <br /> responsive and user-friendly websites and web applications
        </p>
        <div className="flex gap-5">
          <ButtonPrimary to="https://www.linkedin.com/in/techbyusman/">
            <p className="flex items-center gap-3">
              <span className="tracking-wider">LinkedIn</span>{" "}
              <FaArrowRight className="inline" />
            </p>
          </ButtonPrimary>
          <ButtonPrimaryCall to="#contact" type="secondary">
            <p className="flex items-center gap-3">
              <span className="tracking-wider">CONTACT</span>{" "}
              <FaArrowRight className="inline" />
            </p>
          </ButtonPrimaryCall>
        </div>
        {/* <Logos /> */}
      </motion.div>
    </section>
  );
}
