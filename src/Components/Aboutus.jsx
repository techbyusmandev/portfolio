import React from "react";
import ButtonPrimary from "./ButtonPrimary";
import { FaArrowRight } from "react-icons/fa6";
import ProfilePhoto from "../assets/hacker.png";
import { BiSolidMapPin } from "react-icons/bi";
import JavaScript from "../assets/JavaScript.svg";
import Nextjs from "../assets/Nextjs.svg";
import HTML from "../assets/HTML5.svg";
import CSS from "../assets/css.png";
import Typscript from "../assets/TypeScript.png";
import Reactlogo from "../assets/reactjs.png";
import Tailwind from "../assets/tailwind.png";
import SkillsComp from "./SkillsComp";
import RestAPI from "../assets/restapi.svg";
import Github from "../assets/github.png";
import { easeInOut, motion } from "motion/react";
import ButtonPrimaryCall from "./CallToActionBtn";
export default function Aboutus() {
  return (
    <section
      id="about"
      className="md:p-10 p-6 sm:p-8 grid md:grid-cols-2 sm:grid-cols-1 grid-cols-1 gap-4 max-w-7xl mx-auto"
    >
      <div className="flex flex-col gap-4 items-start">
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="font-semibold text-xl"
          >
            ABOUT ME
          </motion.h3>
          <div className="border-b-2 w-23 mt-2 border-secondary/30"></div>
        </div>
        <div className="flex flex-col gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="md:text-5xl text-4xl font-bold"
          >
            I turn ideas into <br /> modern digital <br /> experiences.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
          >
            I’m a front end developer based in Pakistan, specializing in
            building fast, responsive and user-friendly websites and web
            applications. I enjoy transforming ideas and designs into clean,
            functional interfaces that provide a great user experience.
          </motion.p>
          <p>
            My goal is simple: write clean code, build high-performance websites
            and deliver real value to clients.
          </p>
        </div>
        <ButtonPrimaryCall to="#contact">
          <p className="flex items-center gap-3">
            <span className="tracking-wider">LET'S WORK TOGETHER</span>{" "}
            <FaArrowRight className="inline" />
          </p>
        </ButtonPrimaryCall>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: easeInOut }}
        className="bg-white rounded-md shadow-secondary p-8"
      >
        <div className="flex gap-4 items-center">
          <div>
            <img
              className="w-30 h-30 rounded-[50%] border border-gray-200"
              src={ProfilePhoto}
            />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-3xl font-semibold">FRONT END DEVELOPER</h3>
            <div className="flex items-center gap-4">
              <BiSolidMapPin className="inline text-2xl" />
              <span>Based in Pakistan</span>
            </div>
          </div>
        </div>
        <div className="h-[0.8px] w-full bg-secondary/30 mt-4 mb-4"></div>
        <p className="text-lg font-semibold">TECHNOLOGIES I WORK WITH</p>
        <div className="grid md:grid-cols-4 gap-3 grid-cols-1 sm:grid-cols-2 mt-4">
          <SkillsComp image={Reactlogo} Title="React.js" />
          <SkillsComp image={Nextjs} Title="Next.js" />
          <SkillsComp image={Typscript} Title="TypeScript" />
          <SkillsComp image={Tailwind} Title="Tailwind" />
          <SkillsComp image={HTML} Title="HTML" />
          <SkillsComp image={CSS} Title="CSS" />
          <SkillsComp image={JavaScript} Title="JavaScript" />
          <SkillsComp image={RestAPI} Title="RESTAPI" />
          <SkillsComp image={Github} Title="GITHUB" />
        </div>
      </motion.div>
    </section>
  );
}
