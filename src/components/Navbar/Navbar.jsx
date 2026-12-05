import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaDownload, FaCode, FaBars, FaXmark, FaArrowUpRightFromSquare, } from "react-icons/fa6";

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
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const resumeLink = "/assets/Tulsi_Choudhary_Resume.pdf";
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`fixed left-0 top-0 z-[100] w-full border-b transition-all duration-300 ${scrolled
        ? "border-slate-800 bg-[#080D18]/95 shadow-lg shadow-black/20 backdrop-blur-xl"
        : "border-transparent bg-[#080D18]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-[76px] items-center justify-between">
          <Link
            to="home"
            smooth
            duration={500}
            offset={-75}
            onClick={closeMenu}
            className="group flex cursor-pointer items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 transition-all group-hover:bg-blue-600 group-hover:text-white">
              <FaCode size={21} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-wide text-white">
                TULSI<span className="text-blue-500">CHOUDHARY.</span>
              </h1>
              <p className="text-[10px] font-medium uppercase tracking-[2px] text-slate-500">Java Full Stack Developer</p>
            </div>
          </Link>

          <div className="hidden items-center gap-7 xl:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy
                smooth
                duration={500}
                offset={-75}
                onSetActive={() => setActiveSection(item.to)}
                onClick={() => setActiveSection(item.to)}
                activeClass="!text-blue-400"
                className={`relative cursor-pointer py-2 text-[12px] font-semibold transition-colors duration-200 ${activeSection === item.to
                    ? "text-blue-400"
                    : "text-slate-400 hover:text-white"
                  }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-blue-500 transition-all duration-300 ${activeSection === item.to ? "w-full" : "w-0"
                    }`}
                />
              </Link>
            ))}
          </div>

          <a
            href={resumeLink}
            download
            className="hidden items-center gap-2 rounded-lg border border-blue-500/50 bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 xl:flex"
          >
            Download CV
            <FaDownload size={12} />
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl  bg-[#111B2B] text-blue-400 transition hover:border-blue-500 xl:hidden"
          >
            {isOpen ? <FaXmark size={19} /> : <FaBars size={19} />}
          </button>
        </div>
      </div>

      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-slate-800 bg-[#080D18] transition-all duration-300 xl:hidden ${isOpen
            ? "visible max-h-[90vh] opacity-100"
            : "invisible max-h-0 opacity-0"
          }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-6 py-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[3px] text-slate-600">Navigation</p>

          {navItems.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              spy
              smooth
              duration={500}
              offset={-75}
              onSetActive={() => setActiveSection(item.to)}
              onClick={closeMenu}
              className={`flex cursor-pointer items-center justify-between border-b border-slate-800/80 py-4 text-sm font-semibold transition-colors ${activeSection === item.to
                  ? "text-blue-400"
                  : "text-slate-300 hover:text-blue-400"
                }`}
            >
              <span>{item.name}</span>
              <FaArrowUpRightFromSquare
                size={12}
                className="text-slate-600"
              />
            </Link>
          ))}

          <a
            href={resumeLink}
            download
            onClick={closeMenu}
            className="mt-6 flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <FaDownload size={14} />
            Download My Resume
          </a>
          <p className="mt-5 text-center text-xs text-slate-600">Let's build something amazing.</p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
