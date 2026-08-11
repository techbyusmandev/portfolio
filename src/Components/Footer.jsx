import React from "react";
import { GrGithub, GrLinkedin } from "react-icons/gr";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="max-w-7xl md:p-10 sm:p-8 p-6 flex md:flex-row mx-auto justify-between items-center gap-4 flex-col ">
        <p> © {new Date().getFullYear()} All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="https://github.com/techbyusmandev">
            <GrGithub size={30} />
          </Link>
          <Link to="https://www.linkedin.com/in/techbyusman/">
            <GrLinkedin size={30} />
          </Link>
          <Link to="mailto:techbyusmandev@gmail.com">
            <MdEmail size={30} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
