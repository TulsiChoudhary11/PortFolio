import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaDownload } from "react-icons/fa";
import {
  IoReorderThreeOutline,
  IoCloseOutline,
} from "react-icons/io5";

const navItems = [
  { name: "Home", to: "home" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Experience", to: "experience" },
  { name: "Education", to: "education" },
  { name: "Contact", to: "contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 z-[100] w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-gray-800 bg-[#080d14]/95 shadow-lg shadow-black/20 backdrop-blur-md"
          : "border-transparent bg-[#080d14]"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex h-[64px] items-center justify-between">

          {/* LOGO */}
          <Link
            to="home"
            smooth={true}
            duration={500}
            offset={-60}
            className="cursor-pointer"
          >
            <div className="relative">
              <h1 className="text-[15px] font-extrabold tracking-wide">
                <span className="text-orange-500">TULSI</span>
                <span className="ml-1 text-gray-100">CHOUDHARY</span>
              </h1>

              {/* Orange underline like image */}
              <div className="mt-1 h-[2px] w-8 bg-orange-500" />
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-70}
                activeClass="!text-orange-500"
                className="
                  cursor-pointer
                  text-[11px]
                  font-medium
                  text-gray-300
                  transition-colors
                  duration-200
                  hover:text-orange-400
                "
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* DOWNLOAD RESUME */}
          <a
            href="/assets/Tulsi_Choudhary_Resume.pdf"
            download
            className="
              hidden
              items-center
              gap-2
              rounded-lg
              bg-orange-500
              px-4
              py-2
              text-[11px]
              font-semibold
              text-white
              shadow-md
              transition-all
              duration-200
              hover:bg-orange-600
              lg:flex
            "
          >
            Download Resume
            <FaDownload className="text-[10px]" />
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-lg
              border
              border-gray-700
              bg-[#101720]
              text-2xl
              text-orange-500
              lg:hidden
            "
          >
            {isOpen ? (
              <IoCloseOutline />
            ) : (
              <IoReorderThreeOutline />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="absolute top-[64px] left-0 w-full border-t border-gray-800 bg-[#080d14] lg:hidden">
          <div className="flex flex-col px-6 py-6">

            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-70}
                activeClass="!text-orange-500"
                onClick={() => setIsOpen(false)}
                className="
                  cursor-pointer
                  border-b
                  border-gray-800
                  py-4
                  text-sm
                  font-medium
                  text-gray-300
                  transition-colors
                  hover:text-orange-500
                "
              >
                {item.name}
              </Link>
            ))}

            {/* MOBILE RESUME BUTTON */}
            <a
              href="/assets/Tulsi_Choudhary_Resume.pdf"
              download
              className="
                mt-6
                flex
                items-center
                justify-center
                gap-2
                rounded-lg
                bg-orange-500
                px-5
                py-3
                text-sm
                font-semibold
                text-white
                transition-colors
                hover:bg-orange-600
              "
            >
              Download Resume
              <FaDownload className="text-xs" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;