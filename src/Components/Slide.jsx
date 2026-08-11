import React from "react";

export default function Slide({ image, title, description }) {
  return (
    <div className="flex flex-col justify-center items-center gap-2 rounded-md p-6 bg-white">
      <img className="max-w-30 rounded-[50%]" src={image} />
      <h3 className="md:text-4xl font-semibold text-3xl">{title}</h3>
      <p className="text-center">{description}</p>
    </div>
  );
}
