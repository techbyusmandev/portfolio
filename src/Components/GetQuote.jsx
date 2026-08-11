import React from "react";
import Form from "./Form";
import { easeInOut, motion } from "motion/react";
export default function GetQuote() {
  return (
    <section id="contact" className="md:p-10 sm:p-8 p-8">
      <div className="max-w-7xl mx-auto flex justify-center items-center flex-col mb-4">
        <div className="text-center flex flex-col gap-4 ">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: easeInOut }}
            className="md:text-6xl sm:text-5xl text-4xl  font-bold"
          >
            GET A QUOTE
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: easeInOut }}
          >
            Get An Estimated Quote for your project.
          </motion.p>
        </div>
      </div>
      <Form />
    </section>
  );
}
