import React from "react";
import {
  FaReact,
  FaJava,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiPostman,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiGithub,
} from "react-icons/si";

const skills = [
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "MySQL", icon: FaDatabase, color: "#4479A1" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#050505] py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/* HEADER */}

        <div className="text-center mb-14">

          <p className="text-orange-500 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] mb-3">
            Technical Expertise
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Skills &{" "}
            <span className="text-orange-500">
              Technologies
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="w-10 h-px bg-orange-500/40" />
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="w-10 h-px bg-orange-500/40" />
          </div>

          <p className="max-w-2xl mx-auto mt-6 text-sm md:text-base text-gray-500 leading-7">
            Technologies and tools I use to build modern, scalable and
            reliable full-stack applications.
          </p>

        </div>

        {/* SKILLS GRID */}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                key={index}
                className="
                  group
                  flex
                  flex-col
                  items-center
                  justify-center
                  min-h-[125px]
                  rounded-xl
                  border border-white/10
                  bg-white/[0.02]
                  hover:border-orange-500/40
                  hover:bg-orange-500/[0.02]
                  transition-all duration-300
                "
              >

                {/* Icon */}

                <div
                  className="
                    w-12
                    h-12
                    rounded-lg
                    bg-white/[0.03]
                    border border-white/10
                    flex
                    items-center
                    justify-center
                    mb-4
                    group-hover:border-orange-500/30
                    transition-colors duration-300
                  "
                >
                  <Icon
                    className="
                      text-2xl
                      text-gray-500
                      group-hover:text-orange-500
                      transition-colors duration-300
                    "


                    style={{ color: skill.color }}
                  />

                </div>

                {/* Name */}

                <span
                  className="
                    text-sm
                    text-gray-400
                    font-medium
                    group-hover:text-white
                    transition-colors duration-300
                  "
                >
                  {skill.name}
                </span>

              </div>
            );
          })}

        </div>

        {/*BOTTOM*/}

        <div className="mt-10 text-center">
          <p className="text-xs text-gray-600">
            Java • Spring Boot • React.js • Database • Tools
          </p>
        </div>

      </div>
    </section>
  );
}

export default Skills;