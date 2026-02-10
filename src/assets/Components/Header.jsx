import { NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../images/logo.png";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="nav flex justify-between items-center bg-gray-50 p-4 
        max-[600px]:px-3 max-[600px]:mx-0">

        {/* Logo */}
        <div>
          <NavLink to="/">
            <div className="w-[90px]">
              <img src={logo} alt="logo" />
            </div>
          </NavLink>
        </div>

        {/* HAMBURGER — SHOW ON EVERYTHING BELOW DESKTOP (lg) */}
        <button
          onClick={() => setOpen(!open)}
          className="block lg:hidden text-gray-700 focus:outline-none"
        >
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
          </div>
        </button>

        {/* DESKTOP NAV — SHOW ONLY ON lg+ */}
        <div className="hidden lg:block">
          <ul className="ul flex gap-40 transform translate-x-8">
            <li>
              <NavLink
                to="/about"
                className="relative text-gray-700 font-medium transition-colors hover:text-blue-600 
                after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 
                after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/skills"
                className="relative text-gray-700 font-medium transition-colors hover:text-blue-600 
                after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 
                after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
              >
                Skills
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/projects"
                className="relative text-gray-700 font-medium transition-colors hover:text-blue-600 
                after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 
                after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
              >
                Projects
              </NavLink>
            </li>
          </ul>
        </div>

        {/* DESKTOP BUTTON — SHOW ONLY ON lg+ */}
        <div className="hidden lg:block">
          <NavLink
            to="/contact"
            className="bg-[#0d6efd] text-white px-5 py-2 rounded-lg font-medium 
            transition-all duration-300 hover:bg-[#0b5ed7] hover:scale-105 shadow-md hover:shadow-lg"
          >
            Contact Me
          </NavLink>
        </div>
      </nav>

      {/* MOBILE/TABLET MENU — SHOW BELOW DESKTOP */}
      {open && (
        <div className="bg-gray-50 w-full px-4 py-4 flex flex-col gap-4 
          max-[600px]:px-3 max-[600px]:mx-0 lg:hidden">

          <NavLink
            to="/about"
            onClick={() => setOpen(false)}
            className="text-gray-700 font-medium text-lg"
          >
            About
          </NavLink>

          <NavLink
            to="/skills"
            onClick={() => setOpen(false)}
            className="text-gray-700 font-medium text-lg"
          >
            Skills
          </NavLink>

          <NavLink
            to="/projects"
            onClick={() => setOpen(false)}
            className="text-gray-700 font-medium text-lg"
          >
            Projects
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="bg-[#0d6efd] text-white px-4 py-2 rounded-lg text-center font-medium"
          >
            Contact Me
          </NavLink>
        </div>
      )}
    </>
  );
};

export default Header;
