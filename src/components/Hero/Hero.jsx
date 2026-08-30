import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#050505] text-white"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-600/10 blur-[140px]" />
      <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-red-600/10 blur-[120px]" />

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20 lg:px-10">

        {/* LEFT CONTENT */}
        <div className="w-full lg:w-[70%]">

          {/* Heading */}
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-6xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-orange-400 via-red-500 to-orange-500 bg-clip-text text-transparent">
              Tulsi
            </span>
            <br />

            <TypeAnimation
              sequence={[
                "Java Developer",
                2000,
                "Spring Boot Developer",
                2000,
                "Full Stack Developer",
                2000,
                "Software Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              deletionSpeed={40}
              repeat={Infinity}
              className="bg-gradient-to-r from-orange-400 via-red-500 to-orange-500 bg-clip-text text-transparent"
            />
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-gray-50 leading-7 text-zinc-200 sm:text-lg">
            I build scalable backend systems and modern web applications
            using{" "}
            <span className="font-semibold text-orange-500">
              Java, Spring Boot
            </span>
            , React, REST APIs and MySQL.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="group rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3.5 font-semibold shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-orange-500/40"
            >
              View Projects
              <span className="ml-2 transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="/resume.pdf"
              download
              className="rounded-xl border border-zinc-700 bg-white/5 px-6 py-3.5 font-semibold text-zinc-200 backdrop-blur-md transition-all duration-300 hover:border-orange-500/50 hover:bg-orange-500/10"
            >
              Download Resume
            </a>

          </div>

          {/* Stats */}
          {/* <div className="mt-10 flex flex-wrap gap-8 border-t border-zinc-800 pt-7">

            <div>
              <h3 className="text-2xl font-bold text-white">300+</h3>
              <p className="text-sm text-zinc-500">DSA Problems</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">Java</h3>
              <p className="text-sm text-zinc-500">Backend Development</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">Full Stack</h3>
              <p className="text-sm text-zinc-500">SpringBoot + React.js</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">
                React.js
              </h3>
              <p className="text-sm text-zinc-500">
                Frontend Development
              </p>
            </div>

          </div> */}
        </div>


        {/* RIGHT / MIDDLE IMAGE */}
        <div className="relative hidden w-[55%] items-center justify-center lg:flex">


          {/* Rotating Ring */}
          <div className="absolute h-[500px] w-[500px] animate-[spin_25s_linear_infinite] rounded-full border border-orange-500/20 border-dashed" />

          <div className="absolute h-[400px] w-[400px] rounded-full border border-red-500/10" />

          {/* Image */}
          <div className="relative z-10 flex h-[360px] w-[360px] items-center justify-center">

            {/* Image Glow */}
            <div className="absolute inset-0 rounded-full bg-orange-500/20 blur-3xl" />

            <img
              src="/assets/T.jpg"
              alt="Tulsi"
              className="relative h-[330px] w-[330px] rounded-full object-cover border-4 border-orange-500/40 shadow-[0_0_50px_rgba(249,115,22,0.35)]"
            />

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;