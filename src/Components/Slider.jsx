import React from "react";
import Testomonials from "./Testomonials";

export default function Slider() {
  return (
    <section
      id="slider"
      className="md:p-10 sm:p-8 p-6  flex justify-center flex-col gap-2 overflow-hidden"
    >
      <div className="text-center flex flex-col gap-4 ">
        <h2 className="md:text-6xl sm:text-5xl text-4xl  font-bold">
          WHAT CLIENT'S SAY ABOUT MY WORK
        </h2>
        <p>Here are my Client's feedback from all over the world.</p>
      </div>
      <div className="max-w-7xl mx-auto mt-4">
        <Testomonials />
      </div>
    </section>
  );
}
