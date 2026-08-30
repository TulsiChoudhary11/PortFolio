import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10">

      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/* ================= MAIN FOOTER ================= */}

        <div className="py-12 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8">

          {/* ================= BRAND ================= */}

          <div className="text-center md:text-left">

            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
              TULSI{" "}
              <span className="text-orange-500">
                CHOUDHARY
              </span>
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Java Full Stack Developer
            </p>

            <p className="mt-1 text-xs text-gray-600">
              Building clean, scalable & user-focused applications.
            </p>

          </div>

          {/* ================= SOCIAL LINKS ================= */}

          <div className="flex items-center gap-3">

            {/* GitHub */}

            <a
              href="https://github.com/Tulsi77choudhary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="
                w-10
                h-10
                rounded-lg
                border border-white/10
                bg-white/[0.02]
                flex
                items-center
                justify-center
                text-gray-500
                hover:text-orange-500
                hover:border-orange-500/30
                transition-colors duration-300
              "
            >
              <FaGithub size={18} />
            </a>

            {/* LinkedIn */}

            <a
              href="https://linkedin.com/in/tulsi-choudhary-994058263/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="
                w-10
                h-10
                rounded-lg
                border border-white/10
                bg-white/[0.02]
                flex
                items-center
                justify-center
                text-gray-500
                hover:text-orange-500
                hover:border-orange-500/30
                transition-colors duration-300
              "
            >
              <FaLinkedin size={18} />
            </a>

          </div>

        </div>

        {/* ================= DIVIDER ================= */}

        <div className="h-px bg-white/10" />

        {/* ================= BOTTOM ================= */}

        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-gray-600 text-center md:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="text-gray-400">
              Tulsi Choudhary
            </span>
            . All rights reserved.
          </p>

          {/* Back To Top */}

          <button
            onClick={scrollToTop}
            className="
              flex
              items-center
              gap-2
              text-xs
              text-gray-500
              hover:text-orange-500
              transition-colors duration-300
            "
          >
            <span>Back to top</span>

            <span
              className="
                w-7
                h-7
                rounded-md
                border border-white/10
                flex
                items-center
                justify-center
                hover:border-orange-500/30
              "
            >
              <FaArrowUp size={11} />
            </span>

          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;