import React from "react";
import NavLinks from "./NavLinks";
import ButtonPrimary from "./ButtonPrimary";
import { FaArrowRight, FaMobile } from "react-icons/fa6";
import { Link } from "react-router-dom";
import ButtonPrimaryCall from "./CallToActionBtn";
import { HiMenu } from "react-icons/hi";
export default function Navbar({setOpen}) {
  return (
    <header className=" bg-white border-b border-gray-200 sticky top-0 z-1000  ">
      <div className="flex justify-between items-center p-10 max-w-7xl mx-auto">
        <div>
          <h3 className="md:text-5xl text-3xl sm:text-5xl font-bold">
            M USMAN
          </h3>
        </div>
        <NavLinks />
        <div className="hidden lg:block">
          <a href="#contact">
            <ButtonPrimaryCall to="#contact">
              <p>
                <span className="tracking-wider">CONTACT</span>{" "}
                <FaArrowRight className="inline" />
              </p>
            </ButtonPrimaryCall>
          </a>
        </div>
        <div className="lg:hidden block">
          <HiMenu onClick={setOpen} size={30} />
        </div>
      </div>
    </header>
  );
}
