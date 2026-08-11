import React from "react";
import ProjectCard from "./ProjectCard";
import ReactMovie from "../assets/react-movie.png";
import TravelApp from "../assets/travelapp.png";
import SAAS from "../assets/saas.png";
import PlumberPro from "../assets/plumbepro.png";
import SwimmingPro from "../assets/hydroscope.png";
import JudeX from "../assets/judex.png";
import ButtonPrimary from "./ButtonPrimary";
import { FaArrowRight } from "react-icons/fa6";
import { easeInOut, motion } from "motion/react";
import ButtonPrimaryCall from "./CallToActionBtn";

const projects = [
  {
    image: ReactMovie,
    title: "React Movie App",
    description:
      "A Movie Search App developed using React js and Tailwind. It features Search functionality.",
    path: "https://react-movie-app-by-tech-by-usman.netlify.app/",
  },
  {
    image: TravelApp,
    title: "Travel App",
    description:
      "A Travel App Dashboard that logs your travel journey built using React js.",
    path: "https://travel-log-app-by-tech-by-usman.netlify.app/",
  },
  {
    image: SAAS,
    title: "SAAS Landing Page",
    description:
      "A SaaS Landing Page developed using Pure Vanilla JS and Tailwind.",
    path: "https://travel-log-app-by-tech-by-usman.netlify.app/",
  },
  {
    image: PlumberPro,
    title: "Plumbing Website",
    description: "A Plumber Website created using React JS and Tailwind.",
    path: "https://plumberpro-jet.vercel.app/",
  },
  {
    image: SwimmingPro,
    title: "Swimming Company",
    description: "A Swimming Company Website built using Webflow and JS.",
    path: "https://www.hydroscapesok.com/",
  },
  {
    image: JudeX,
    title: "Architect Company Website",
    description: "An Architect Website built using Webflow and JavaScript.",
    path: "https://judexaya.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pl-10 sm:p-8 p-6">
      <div className='max-w-7xl mx-auto flex flex-col gap-4 justify-center items-center"'>
        <div className="flex justify-center items-center flex-col">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="font-semibold text-xl"
          >
            PROJECTS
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
            SOME OF MY WORK SAMPLES
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeInOut }}
          >
            Here are some project I build. Each Project build with clean,
            modern, performance Optimized and responsive design.
          </motion.p>
        </div>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4 grid-cols-1">
          {/* <ProjectCard
            image={ReactMovie}
            title="React Movie App"
            description="A Movie Search App developed using React js and Tailwind. It features Search funtionality."
            path="https://react-movie-app-by-tech-by-usman.netlify.app/"
          />
          <ProjectCard
            image={TravelApp}
            title="Travel App"
            description="A Travel App Dashboard that logs your travel journey build using React js."
            path="https://travel-log-app-by-tech-by-usman.netlify.app/"
          />
          <ProjectCard
            image={SAAS}
            title="SAAS Landing Page"
            description="A Saas Landing Page Developed using Pure Vanilla JS and Tailwind"
            path="https://travel-log-app-by-tech-by-usman.netlify.app/"
          />
          <ProjectCard
            image={PlumberPro}
            title="Plumbing Website"
            description="I Plumber Website created using React Js and Tailwind"
            path="https://plumberpro-jet.vercel.app/"
          />
          <ProjectCard
            image={SwimmingPro}
            title="Swimming Company"
            description="A Swimming Company Website Build using Webflow and JS."
            path="https://www.hydroscapesok.com/"
          />
          <ProjectCard
            image={JudeX}
            title="Architect Comapny Website"
            description="An Architect Website build using Webflow and JavaScript."
            path="https://judexaya.com/"
          /> */}
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <ProjectCard
                image={project.image}
                title={project.title}
                description={project.description}
                path={project.path}
              />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="flex justify-center items-center mt-6">
        <ButtonPrimaryCall to="#contact">
          <p className="flex items-center gap-3">
            <span className="tracking-wider">Get a Quote Now</span>{" "}
            <FaArrowRight className="inline" />
          </p>
        </ButtonPrimaryCall>
      </div>
    </section>
  );
}
