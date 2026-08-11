// import React from "react";
// import { NavLink } from "react-router-dom";

// export default function NavLinks() {
//   return (
//     <div>
//       <nav className="flex gap-6">
//         <NavLink
//           to="/"
//           className={({ isActive }) =>
//             isActive
//               ? "text-lg font-medium border-b-2 border-secondary/30"
//               : "text-lg font-medium"
//           }
//         >
//           HOME
//         </NavLink>
//         <NavLink
//           to="#about"
//           className={({ isActive }) =>
//             isActive
//               ? "text-lg font-medium border-b-2 border-secondary/30"
//               : "text-lg font-medium"
//           }
//         >
//           ABOUT
//         </NavLink>
//         <NavLink
//           to="#projects"
//           className={({ isActive }) =>
//             isActive
//               ? "text-lg font-medium border-b-2 border-secondary/30"
//               : "text-lg font-medium"
//           }
//         >
//           MY WORK
//         </NavLink>
//         <NavLink
//           to="#testimonials"
//           className={({ isActive }) =>
//             isActive
//               ? "text-lg font-medium border-b-2 border-secondary/30"
//               : "text-lg font-medium"
//           }
//         >
//           TESTOMONIALS
//         </NavLink>
//         <NavLink
//           to="#services"
//           className={({ isActive }) =>
//             isActive
//               ? "text-lg font-medium border-b-2 border-secondary/30"
//               : "text-lg font-medium"
//           }
//         >
//           SERVICES
//         </NavLink>
//         <NavLink
//           to="#contact"
//           className={({ isActive }) =>
//             isActive
//               ? "text-lg font-medium border-b-2 border-secondary/30"
//               : "text-lg font-medium"
//           }
//         >
//           CONTACT
//         </NavLink>
//       </nav>
//     </div>
//   );
// }

import { useEffect, useState } from "react";

export default function NavLinks() {
  const [activeSection, setActiveSection] = useState("home");

  const links = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "projects", label: "MY WORK" },
    { id: "slider", label: "TESTIMONIALS" },
    { id: "services", label: "SERVICES" },
    { id: "contact", label: "CONTACT" },
  ];

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <nav className="lg:flex hidden gap-6">
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={`text-lg font-medium transition-all ${
            activeSection === link.id ? "border-b-2 border-secondary/30" : ""
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
