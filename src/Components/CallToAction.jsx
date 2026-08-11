import React from "react";
import { BiChat } from "react-icons/bi";
import ButtonPrimary from "./ButtonPrimary";
import { FaArrowRight } from "react-icons/fa6";
import ButtonPrimaryCall from "./CallToActionBtn";

export default function CallToAction() {
  return (
    <div className="p-5 bg-secondary/30 max-w-7xl mx-auto mt-4 rounded-md ">
      <div className="md:flex md:flex-row sm:flex-row  flex-col justify-between">
        <div className="flex gap-10">
          <BiChat size={40} />
          <div className="flex flex-col">
            <h3 className="font-bold text-lg">Have Project in mind?</h3>
            <p>Let's discuss how can I help you bring your ideas to life</p>
          </div>
        </div>
        <div>
          <ButtonPrimaryCall to="#contact" type="secondary">
            <p className="flex items-center gap-3">
              <span className="tracking-wider">CONTACT</span>{" "}
              <FaArrowRight className="inline" />
            </p>
          </ButtonPrimaryCall>
        </div>
      </div>
    </div>
  );
}
