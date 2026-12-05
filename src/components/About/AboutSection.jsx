
import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaServer, FaDatabase, } from "react-icons/fa";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

function AboutSection() {
  const services = [
    {
      icon: FaCode,
      number: "01",
      title: "Frontend Development",
      description: "Building responsive and modern user interfaces using React.js, JavaScript, Tailwind CSS and modern frontend tools.",
      technologies: ["HTML5","CSS3","JavaScript","React.js","Tailwind CSS","Git","GitHub","Versal"],
    },
    {
      icon: FaServer,
      number: "02",
      title: "Backend Development",
      description: "Developing reliable backend applications, REST APIs and business logic using Java, Spring Boot, JPA and Hibernate.",
      technologies: ["Java / 8", "Spring Boot", "JPA", "Hibernate","REST APIs", "Postman", "Maven","Microservices","JWT","Spring Security","Kafka","RabbitMQ"],
    },
    {
      icon: FaDatabase,
      number: "03",
      title: "Tools & Database",
      description: "Designing structured database solutions, writing efficient queries and managing application data.",
      technologies: ["MySQL", "PostgreSQL", "SQL", "MongoDB", "Database Design", "SQL Queries","Docker","AWS","CI/CD"],
    },
  ];

  const stats = [
    {
      number: "300+",
      label: "DSA Problems",
    },
    {
      number: "7.2",
      label: "B.Tech CGPA",
    },
    {
      number: "3+",
      label: "Projects Built",
    },
  ];

  const highlights = [
    "Java and Spring Boot development",
    "Frontend and backend integration",
    "REST API development",
    "Problem solving and DSA",
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-[#080D18] py-24 md:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/5 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-blue-500" />
            <span className="text-xs font-semibold uppercase tracking-[3px] text-blue-400">About Me</span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                Get to know
                <span className="text-blue-500"> me better.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
                A little introduction about my background, technical
                expertise and passion for software development.
              </p>
            </div>
            <span className="text-sm font-medium text-slate-600">01 / ABOUT</span>
          </div>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">

          <div className="space-y-5">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group rounded-2xl border border-slate-800 bg-[#0D1626] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#101D32] sm:p-6"
                >
                  <div className="flex gap-5">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={21} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="text-base font-bold text-white sm:text-lg">{service.title}</h3>
                        <span className="text-xs font-semibold text-slate-600">{service.number}</span>
                      </div>
                      <p className="text-sm leading-6 text-slate-400">{service.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-700 bg-slate-900/70 px-2.5 py-1 text-[10px] font-medium text-slate-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[2px] text-blue-400">Java Full Stack Developer</span>

            <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Turning ideas into
              <span className="block text-blue-500">meaningful solutions.</span>
            </h3>

            <div className="mt-7 space-y-4">
              <p className="text-sm leading-7 text-slate-400 md:text-base">
                I'm Tulsi Choudhary, a Java Full Stack Developer
                passionate about creating scalable, efficient and
                user-friendly web applications.
              </p>

              <p className="text-sm leading-7 text-slate-400 md:text-base">
                My development experience includes working with Java,
                Spring Boot, React.js and MySQL to build complete
                web applications with practical business functionality.
              </p>

              <p className="text-sm leading-7 text-slate-400 md:text-base">
                I enjoy solving challenging problems, developing REST APIs,
                writing maintainable code and continuously improving
                my technical skills.
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2
                    size={17}
                    className="flex-shrink-0 text-blue-400"
                  />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1626]">
              {stats.map((stat, index) => (
                <div key={stat.label} className={`px-3 py-6 text-center sm:px-5 ${index !== 0 ? "border-l border-slate-800" : ""}`}>
                  <h4 className="text-2xl font-bold text-blue-400 sm:text-3xl">{stat.number}</h4>
                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[11px]">{stat.label} </p>
                </div>
              ))}
            </div>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-3 hover:text-blue-300">
              Let's work together
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 flex flex-col justify-between gap-4 border-t border-slate-800 pt-7 sm:flex-row sm:items-center"
        >
          <p className="text-xs text-slate-500">
            Java <span className="text-blue-500">•</span> Spring Boot
            <span className="text-blue-500"> • </span>
            React.js <span className="text-blue-500">•</span> MySQL
          </p>

          <p className="text-xs text-slate-600">
            Clean Code · Problem Solving · Continuous Learning
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;