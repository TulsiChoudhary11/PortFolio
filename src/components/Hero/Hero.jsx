
import React from "react";
import { TypeAnimation } from "react-type-animation";
import {ArrowUpRight,Download, Mail,Code2, ChevronDown,} from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#080D18] text-white">

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-20 pt-28 sm:px-8 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-10">

          <div className="order-2 text-center lg:order-1 lg:text-left">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[62px]">Hi, I'm</h1>
            <div className="mt-5 min-h-[42px] text-4xl font-bold text-slate-300 sm:text-2xl md:text-6xl lg:text-[56px]">
              <span className="text-blue-500">
                <TypeAnimation
                  sequence={[
                    "Tulsi Choudhary",
                    2000,
                    "Java Backend Developer",
                    2000,
                    "Software Developer",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </div>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8 lg:mx-0">
              I develop modern, scalable and user-friendly web applications
              using Java, Spring Boot, React.js and MySQL. I enjoy solving
              real-world problems and building reliable software with
              clean and maintainable code.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
              {["Java", "Spring Boot", "React.js", "MySQL", "REST APIs"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-blue-400"
                  >{skill}</span>
                )
              )}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                View My Projects
                <ArrowUpRight size={17} />
              </a>

              <a
                href="/Tulsi-Choudhary-Resume_Updated.pdf"
                download="Tulsi-Choudhary-Resume_Updated.pdf"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/50 px-6 text-sm font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-400"
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-5 lg:justify-start">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">Connect</span>
              <div className="h-px w-8 bg-slate-700" />

              <a
                href="https://github.com/TulsiChoudhary11"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-slate-400 transition duration-300 hover:-translate-y-1 hover:text-white"
              >
                
              </a>

              <a
                href="https://www.linkedin.com/in/tulsi77choudhary/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-400 transition duration-300 hover:-translate-y-1 hover:text-blue-400"
              >
                
              </a>

              <a
                href="mailto:choudharytulsi421@gmail.com"
                aria-label="Email"
                className="text-slate-400 transition duration-300 hover:-translate-y-1 hover:text-blue-400"
              >
                <Mail size={21} />
              </a>
            </div>
          </div>

          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="relative flex h-[340px] w-[280px] items-center justify-center sm:h-[470px] sm:w-[400px] lg:h-[540px] lg:w-full">

              <div className="absolute h-[250px] w-[250px] rounded-full border border-blue-500/20 sm:h-[340px] sm:w-[340px]" />
              <div className="absolute h-[210px] w-[210px] rounded-full bg-blue-600/10 blur-3xl sm:h-[300px] sm:w-[300px]" />

              <div className="relative z-10 h-[280px] w-[230px] overflow-hidden rounded-[120px] border border-blue-400/30 bg-slate-900 shadow-2xl shadow-blue-950/50 sm:h-[390px] sm:w-[310px] lg:h-[440px] lg:w-[350px]">
                <img
                  src="/assets/image.png"
                  alt="Tulsi Choudhary"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="absolute -left-2 top-16 z-20 flex items-center gap-3 rounded-xl border border-slate-700 bg-[#111B2B] p-3 shadow-xl sm:left-0 sm:p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Code2 size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Development</p>
                  <p className="mt-1 text-[10px] text-slate-400">Clean & Scalable Code</p>
                </div>
              </div>

              <div className="absolute -bottom-1 -right-2 z-20 rounded-xl border border-slate-700 bg-[#111B2B] px-4 py-3 shadow-xl sm:bottom-8 sm:right-0">
                <p className="text-xs font-semibold text-white">Full Stack</p>
                <p className="mt-1 text-[10px] text-blue-400">Java + React.js</p>
              </div>

            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition hover:text-blue-400 md:flex">
        <span className="text-[10px] font-medium uppercase tracking-[3px]">Scroll to explore</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;