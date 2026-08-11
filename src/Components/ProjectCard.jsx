import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ image, title, description, tags, path }) {
  return (
    <div className="rounded-md p-4 shadow-sm flex flex-col gap-2 hover:scale-105 transform duration-200 ease-in ">
      <img src={image} />
      <h3 className="font-bold text-xl">{title}</h3>
      <p>{description}</p>
      <Link className="text-blue-500 font-bold" to={path}>
        Live Demo
      </Link>
      {tags?.map((tag) => (
        <div className="rounded-sm p-1 bg-gray-200">
          <span className="font-semibold">{tag}</span>
        </div>
      ))}
    </div>
  );
}
