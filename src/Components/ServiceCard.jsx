import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import ButtonPrimary from "./ButtonPrimary";

export default function ServiceCard({ icon, title, description }) {
  return (
    <div className="bg-white p-8 flex flex-col gap-3 rounded-md shadow-sm hover:scale-105 duration-200 ease-in-out">
      <div className="bg-secondary/30 rounded-lg p-3 max-w-fit">
        <span>{icon}</span>
      </div>
      <div>
        <h3 className="font-bold text-xl">{title}</h3>
      </div>
      <div>
        <p>{description}</p>
      </div>
    </div>
  );
}
