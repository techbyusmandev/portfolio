import React from "react";
import ServiceCard from "./ServiceCard";
import { CgCode, CgWebsite } from "react-icons/cg";
import { BiBrush, BiMeteor, BiMobile, BiSupport } from "react-icons/bi";
import CallToAction from "./CallToAction";
import { easeInOut, motion } from "motion/react";
export default function Services() {
  return (
    <section id="services" className="md:p-10 p-6 sm:p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-4 justify-center items-center">
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="font-semibold text-xl"
          >
            SERVICES
          </motion.h3>
          <div className="border-b-2 w-23 mt-2 border-secondary/30"></div>
        </div>
        <div className="text-center flex flex-col gap-4 ">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="md:text-6xl sm:text-5xl text-4xl  font-bold"
          >
            WHAT I CAN HELP YOU WITH
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
          >
            I provide front end development services to help businesses and
            individuals <br /> build modern, fast and user-friendly websites and
            web applications.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeInOut }}
          className="grid md:grid-cols-3 sm:grid-col-2 grid-cols-1 gap-4"
        >
          <ServiceCard
            icon={<CgWebsite />}
            title="Custom Website Development"
            description="Build modern, responsive and high-performance websites using React, Next.js and modern web technologies."
          />
          <ServiceCard
            icon={<CgCode />}
            title="React & Next.js Development"
            description="Create dynamic, scalable and maintainable web applications using React and Next.js with clean, modern code."
          />
          <ServiceCard
            icon={<BiMobile />}
            title="Responsive Web Design"
            description="Design and develop fully responsive interfaces that look great on all devices, from mobile to desktop."
          />
          <ServiceCard
            icon={<BiBrush />}
            title="UI Implementation"
            description="Turn your Figma, XD or design files into pixel-perfect, clean and interactive websites."
          />
          <ServiceCard
            icon={<BiMeteor />}
            title="Performance Optimization"
            description="Improve your website's speed, SEO and overall performance for a better user experience."
          />
          <ServiceCard
            icon={<BiSupport />}
            title="Maintenance & Support"
            description="Ongoing support, bug fixes and updates to keep your website running smoothly and secure."
          />
        </motion.div>
      </div>
      <CallToAction />
    </section>
  );
}
