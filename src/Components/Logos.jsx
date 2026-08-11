import React from "react";
import Reactjs from "../assets/JavaScript.svg";
import Nextjs from "../assets/Nextjs.svg";
import HTML from "../assets/HTML5.svg";
import CSS from "../assets/css.png";
import Typscript from "../assets/TypeScript.png";
import Reactlogo from "../assets/reactjs.png";
import Tailwind from "../assets/tailwind.png";
export default function Logos() {
  return (
    <div className="flex gap-3 justify-center items-center">
      <img className="max-w-20 " src={Reactjs} alt="reactjs" />
      <img className="max-w-20" src={Nextjs} alt="Nextjs" />
      <img className="max-w-20 rounded-[100%]" src={HTML} alt="html" />
      <img className="max-w-20 rounded-[100%]" src={CSS} alt="CSS" />
      <img className="max-w-20 rounded-[100%]" src={Typscript} alt="CSS" />
      <img className="max-w-20 rounded-[100%]" src={Reactlogo} alt="CSS" />
      <img className="max-w-20 rounded-[100%]" src={Tailwind} alt="CSS" />
    </div>
  );
}
