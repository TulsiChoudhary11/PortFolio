import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { IoReorderThreeOutline, IoCloseOutline } from "react-icons/io5";

const navItems = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Courses', to: 'courses' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Contact', to: 'contact' },
];

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/Tulsi77choudhary' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/tulsi77choudhary/' },
  { icon: FaInstagram, href: 'https://www.instagram.com/___tulsiiii___07/' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed left-0 top-0 z-[100] w-full transition-all duration-300 ${scrolled || isOpen
        ? "border-b border-orange-500/10 bg-[#050505]/90 shadow-xl shadow-black/20 backdrop-blur-xl"
        : "bg-transparent"
        }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between">

          {/* LOGO */}

          <Link
            to="home"
            smooth={true}
            className="cursor-pointer"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              {/* Logo Box */}
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-300 bg-orange-500/10 shadow-lg shadow-orange-500">
                <img

                  src="/assets/T.jpg"
                  alt="Tulsi"
                />
              </div>
            </motion.div>
          </Link>


          {/* DESKTOP NAV */}

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                activeClass="!text-orange-500"
                duration={500}
                offset={-70}
                className="relative cursor-pointer text-sm font-medium text-gray-50 transition-colors duration-300 hover:text-orange-400"
              >
                {item.name}
              </Link>
            ))}
          </div>


          {/* ================= RIGHT SIDE ================= */}

          <div className="flex items-center gap-5">

            {/* Social Icons */}
            <div className="hidden items-center gap-5 md:flex">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      y: -3,
                      scale: 1.1,
                    }}
                    className="text-lg text-zinc-500 transition-colors duration-300 hover:text-orange-500"
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>


            {/* Contact Button */}
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-70}
              className="hidden cursor-pointer rounded-lg border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-400 transition-all duration-300 hover:border-orange-500/60 hover:bg-orange-500 hover:text-white md:block"
            >
              Let's Talk
            </Link>


            {/* ================= MOBILE BUTTON ================= */}

            <button
              aria-label="Toggle Menu"
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-[110] flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/80 text-3xl text-orange-500 transition-all hover:border-orange-500/40 md:hidden"
            >
              {isOpen ? (
                <IoCloseOutline />
              ) : (
                <IoReorderThreeOutline />
              )}
            </button>

          </div>
        </div>
      </div>


      {/* ================= MOBILE MENU ================= */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050505]/98 backdrop-blur-2xl md:hidden"
          >

            {/* Background Glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-500/10 blur-[100px]" />

            {/* Mobile Logo */}
            <div className="absolute left-6 top-5">
              <span className="text-2xl font-black bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                TC
              </span>
            </div>


            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-6 top-5 text-4xl text-zinc-400 transition-colors hover:text-orange-500"
            >
              <IoCloseOutline />
            </button>


            {/* Navigation */}
            <div className="relative flex flex-col items-center gap-8">

              {navItems.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.3,
                  }}
                >
                  <Link
                    to={item.to}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    onClick={() => setIsOpen(false)}
                    className="cursor-pointer text-3xl font-bold text-zinc-200 transition-colors duration-300 hover:text-orange-500"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}


              {/* Mobile Contact */}
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-70}
                onClick={() => setIsOpen(false)}
                className="mt-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-8 py-3 font-semibold text-white shadow-lg shadow-orange-500/20"
              >
                Let's Talk →
              </Link>


              {/* Mobile Socials */}
              <div className="mt-6 flex gap-8 border-t border-zinc-800 pt-8">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        y: -4,
                        scale: 1.1,
                      }}
                      className="text-2xl text-zinc-500 transition-colors hover:text-orange-500"
                    >
                      <Icon />
                    </motion.a>
                  );
                })}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;