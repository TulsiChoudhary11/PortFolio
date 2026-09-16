import React from "react";
import { TypeAnimation } from "react-type-animation";
import { ArrowUpRight, Download, Mail, Code2, Database, Server, Globe, } from "lucide-react";

const Hero = () => {

  const techs = [
    {
      name: "Java",
      sub: "Primary Language",
      icon: <Code2 size={15} />,
      iconClass: "bg-orange-500/10 text-orange-500",
    },
    {
      name: "Spring Boot",
      sub: "Backend",
      icon: <Server size={15} />,
      iconClass: "bg-green-500/10 text-green-400",
    },
    {
      name: "MySQL",
      sub: "Database",
      icon: <Database size={15} />,
      iconClass: "bg-blue-500/10 text-blue-400",
    },
    {
      name: "React.Js",
      sub: "Frontend",
      icon: <Globe size={15} />,
      iconClass: "bg-cyan-500/10 text-cyan-400",
    },
  ];

  return (

    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080d14] text-white"
    >
      <div className="absolute left-5 top-0 h-[2px] w-8 bg-orange-500 sm:left-10" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 py-20 sm:px-8 lg:px-10 lg:py-0">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">

          <div className="text-center lg:text-left">

            <div className="mb-5 flex items-center justify-center gap-2 lg:justify-start hidden sm:flex">
              <span className="text-[11px] font-bold tracking-tight text-orange-500">
                &lt;/&gt;
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-500">
                Java Developer
              </span>
            </div>

            <h1 className="text-[40px] font-bold leading-tight tracking-[-1.5px] sm:text-[50px] lg:text-[60px]">
              <span className="text-white">Hi, I'm </span>

              <br />

              <span className="text-orange-500">
                <TypeAnimation
                  sequence={[
                    "Tulsi Choudhary",
                    2000,
                    "",
                    500,
                    "Java Developer",
                    2000,
                    "",
                    500,
                    "Software Developer",
                    2000,
                    "",
                    500,
                  ]}
                  wrapper="span"
                  speed={70}
                  deletionSpeed={50}
                  repeat={Infinity}
                  cursor={true}
                />
              </span>
            </h1>

            <h2 className="mt-5 text-lg font-semibold text-zinc-200 sm:text-xl lg:text-[22px]">
              Java Full Stack Developer
            </h2>

            <p className="mx-auto mt-5 max-w-[500px] text-[12px] leading-[1.8] text-zinc-400 sm:text-[13px] lg:mx-0">
              I build modern and efficient web applications using Java, Spring Boot,
              React and MySQL. Passionate about clean code, scalable backend
              systems and real-world software development.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">

              <a
                href="#projects"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-orange-500 px-5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20"
              >
                View Projects
                <ArrowUpRight size={14} />
              </a>

              <a
                href="/resume.pdf"
                download
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-700 bg-[#0d131b] px-5 text-[11px] font-semibold text-zinc-300 transition-all duration-300 hover:border-orange-500 hover:text-orange-500"
              >
                <Download size={14} />
                Download Resume
              </a>

            </div>

            <div className="mt-7 flex items-center justify-center gap-5 lg:justify-start">

              <a
                href="https://github.com/Tulsi77choudhary"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-zinc-500 transition-colors duration-300 hover:text-orange-500"
              >
                GitHub
              </a>

              <span className="h-3 w-px bg-zinc-700" />

              <a
                href="https://www.linkedin.com/in/tulsi77choudhary/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-zinc-500 transition-colors duration-300 hover:text-orange-500"
              >
                LinkedIn
              </a>

              <span className="h-3 w-px bg-zinc-700" />

              <a href="mailto:choudharytulsi421@gmail.com" className="flex items-center justify-center gap-2 text-zinc-500 transition-colors duration-300 hover:text-orange-500">
                <Mail size={16} />
                <span>Email</span>
              </a>

            </div>
          </div>

          <div className="relative grid h-[700px] grid-cols-1 items-center justify-items-center sm:h-[880px] lg:h-[650px] lg:grid-cols-[60%_40%]">

            <div className="absolute h-[220px] w-[220px] rounded-full bg-orange-500/10 blur-[70px] sm:h-[340px] sm:w-[340px]" />

            <div className="relative z-10 mt-[-10px] h-[260px] w-[215px] overflow-hidden sm:mr-[115px] sm:mb-[65px] sm:mt-[45px] sm:h-[380px] sm:w-[335px]">
              <img src="/assets/tulsi.png" alt="Tulsi Choudhary" className="h-full w-full rotate-[4deg] object-cover object-top" />
            </div>

            <div className="mt-[-20px] grid w-full grid-cols-2 gap-3 px-5 sm:mt-0 sm:grid-cols-2 sm:gap-4 lg:mt-0 lg:grid-cols-1 lg:gap-8 lg:pl-10 lg:pr-5">

              {techs.map((tech) => (
                <div key={tech.name} className="flex h-[62px] w-full items-center gap-3 rounded-xl border border-zinc-800 bg-[#10161f] px-3 sm:px-4">

                  <div className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg ${tech.iconClass}`}>
                    {tech.icon}
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold leading-none text-white">
                      {tech.name}
                    </p>

                    <p className="mt-1 text-[8px] text-zinc-500">
                      {tech.sub}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[8px] uppercase tracking-[0.35em] text-zinc-600 sm:text-[9px]">
        Scroll to explore
      </div>
    </section>
  );
};

export default Hero;