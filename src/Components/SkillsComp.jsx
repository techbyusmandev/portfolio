import React from "react";

export default function SkillsComp({ image, Title }) {
  return (
    <div className="border border-gray-200 flex gap-2 justify-center items-center rounded-md flex-col p-4">
      <img src={image} alt="React Js" />
      <p className="font-bold">{Title}</p>
    </div>
  );
}
