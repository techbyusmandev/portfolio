import React from "react";
import { FaXmark } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function MobileNav({ setOpen }) {
  return (
    <div className="bg-white translatex-[-100%]  p-6 fixed z-10000 w-full h-full">
      <div className="flex justify-end">
        <FaXmark onClick={setOpen} size={30} />
      </div>
      <div className="flex flex-col gap-6 justify-center items-center">
        <a
          href="#home"
          onClick={setOpen}
          to="/"
          className="font-medium text-xl"
        >
          HOME
        </a>
        <a onClick={setOpen} className="font-medium text-xl" href="#about">
          ABOUT
        </a>
        <a onClick={setOpen} className="font-medium text-xl" href="#projects">
          PROJECTS
        </a>
        <a onClick={setOpen} className="font-medium text-xl" href="#services">
          SERVICES
        </a>
        <a onClick={setOpen} className="font-medium text-xl" href="#slider">
          TESTIMONIALS
        </a>
        <a onClick={setOpen} className="font-medium text-xl" href="#contact">
          CONTACT
        </a>
      </div>
    </div>
  );
}
