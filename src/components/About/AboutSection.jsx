import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaServer, FaDatabase } from "react-icons/fa";

function AboutSection() {
  const services = [
    {
      icon: FaCode,
      title: "Web Development",
      description:
        "Creating responsive and modern web interfaces with React.js, JavaScript and Tailwind CSS.",
    },
    {
      icon: FaServer,
      title: "Backend Development",
      description:
        "Building scalable backend applications and REST APIs using Java, Spring Boot, JPA and Hibernate.",
    },
    {
      icon: FaDatabase,
      title: "Database Solutions",
      description:
        "Designing efficient data solutions and working with MySQL and PostgreSQL databases.",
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
      label: "Projects",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/*TOP LABEL*/}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="text-orange-500 text-xs font-medium tracking-[0.3em] uppercase">
            About Me
          </span>

          <div className="w-full h-px bg-white/10 mt-5" />
        </motion.div>

        {/*MAIN CONTENT*/}

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20">

          {/*LEFT SERVICES*/}
          <div className="relative">

            {/* Vertical Line */}
            <div
              className="
                absolute
                left-[22px]
                top-5
                bottom-5
                w-px
                bg-white/10
              "
            />

            <div className="space-y-9">

              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                    className="relative flex gap-6 group"
                  >
                    {/* Icon */}

                    <div
                      className="
                        relative z-10
                        flex-shrink-0
                        w-11 h-11
                        rounded-full
                        bg-[#050505]
                        border border-white/15
                        flex items-center justify-center
                        group-hover:border-orange-500/70
                        transition-all duration-300
                      "
                    >
                      <Icon
                        className="
                          text-gray-500
                          text-sm
                          group-hover:text-orange-500
                          transition-colors duration-300
                        "
                      />
                    </div>

                    {/* Text */}

                    <div className="pt-1">

                      <h3
                        className="
                          text-white
                          text-base md:text-lg
                          font-semibold
                          mb-2
                        "
                      >
                        {service.title}
                      </h3>

                      <p
                        className="
                          text-gray-500
                          text-sm
                          leading-6
                          max-w-sm
                        "
                      >
                        {service.description}
                      </p>

                    </div>
                  </motion.div>
                );
              })}

            </div>
          </div>

          {/*RIGHT ABOUT*/}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            {/* Heading */}

            <p className="text-orange-500 text-xs uppercase tracking-[0.25em] mb-3">
              Java Full Stack Developer
            </p>

            <h2
              className="
                text-3xl
                md:text-5xl
                font-bold
                text-white
                leading-tight
              "
            >
              Building ideas into
              <span className="block text-gray-400">
                reliable software.
              </span>
            </h2>

            {/* Description */}

            <div className="mt-6 space-y-4">

              <p className="text-gray-400 text-sm md:text-base leading-7">
                I’m Tulsi Choudhary, a Java Full Stack Developer passionate
                about building scalable and user-friendly web applications.
              </p>

              <p className="text-gray-500 text-sm md:text-base leading-7">
                I work across both frontend and backend development, combining
                Java and Spring Boot with React.js to create complete
                end-to-end applications.
              </p>

              <p className="text-gray-500 text-sm md:text-base leading-7">
                I enjoy solving real-world problems, writing clean code,
                designing REST APIs and continuously improving my skills in
                Data Structures and Algorithms.
              </p>

            </div>

            {/*STATS*/}

            <div
              className="
                grid
                grid-cols-3
                mt-10
                pt-7
                border-t border-white/10
              "
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`
                    ${index !== 0
                      ? "border-l border-white/10 pl-5 md:pl-7"
                      : ""
                    }
                  `}
                >
                  <h3
                    className="
                      text-2xl
                      md:text-3xl
                      font-bold
                      text-white
                    "
                  >
                    {stat.number}
                  </h3>

                  <p
                    className="
                      text-gray-500
                      text-[11px]
                      md:text-xs
                      mt-1
                      uppercase
                      tracking-wider
                    "
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/*BOTTOM TECH*/}

            {/* <div className="mt-8">

              <p className="text-xs text-gray-600 uppercase tracking-[0.2em] mb-4">
                Core Stack
              </p>

              <div className="flex flex-wrap gap-2">

                {[
                  "Java",
                  "Spring Boot",
                  "React.js",
                  "JavaScript",
                  "Hibernate",
                  "MySQL",
                  "REST API",
                  "Tailwind CSS",
                ].map((tech, index) => (
                  <span
                    key={index}
                    className="
                      px-3 py-1.5
                      rounded-md
                      border border-white/10
                      bg-white/[0.02]
                      text-gray-500
                      text-xs
                      hover:text-orange-500
                      hover:border-orange-500/30
                      transition-all duration-300
                    "
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div> */}

          </motion.div>

        </div>

        {/*BOTTOM LINE*/}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            mt-16
            pt-6
            border-t border-white/10
            flex flex-col sm:flex-row
            items-start sm:items-center
            justify-between
            gap-3
          "
        >
          <p className="text-xs text-gray-600">
            Java • Spring Boot • React.js • MySQL
          </p>

          <p className="text-xs text-gray-600">
            Clean Code · Problem Solving · Continuous Learning
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default AboutSection;