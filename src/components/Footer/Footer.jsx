
import React from "react";
import {FaGithub, FaLinkedin, FaArrowUp} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#080D18] border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white">
              TULSI <span className="text-blue-500">CHOUDHARY</span>
            </h3>
            <p className="text-sm text-slate-400 mt-1">Java Full Stack Developer</p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/Tulsi77choudhary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-blue-500 transition-colors"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/tulsi77choudhary/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-blue-500 transition-colors"
            >
              <FaLinkedin size={20} />
            </a>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-6 pt-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center">© {new Date().getFullYear()} Tulsi Choudhary. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-blue-500 transition-colors"
          >
            Back to top
            <FaArrowUp size={12} />
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;