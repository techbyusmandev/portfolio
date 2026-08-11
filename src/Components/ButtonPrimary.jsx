import React from "react";
import { Link } from "react-router-dom";

export default function ButtonPrimary({
  type = "primary",
  children,
  disabled,
  to,
}) {
  if (type === "primary")
    return (
      <Link to={to}>
        <button
          disabled={disabled}
          className="p-3 rounded-lg border hover:bg-white transform duration-800 ease-in-out hover:text-secondary bg-secondary text-white font-semibold  border-gray-200 flex justify-center items-center"
        >
          {children}
        </button>
      </Link>
    );

  if (type === "secondary")
    return (
      <Link to={to}>
        <button className="p-3 rounded-lg border hover:bg-secondary hover:text-white duration-700 transform ease-in-out bg-white text-secondary font-semibold  border-gray-200 flex justify-center items-center">
          {children}
        </button>
      </Link>
    );
}
