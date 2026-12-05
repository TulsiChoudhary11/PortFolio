
import React from "react";
import { motion } from "framer-motion";
import {FaReact, FaJava,FaDatabase,FaGitAlt, FaHtml5, FaCss3Alt,} from "react-icons/fa";
import {SiSpringboot,SiPostman,SiMongodb,SiTailwindcss,SiJavascript,SiGithub} from "react-icons/si";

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

const SkillCard = ({ skill }) => {
  const Icon = skill.icon;

  return (
    <div className="group flex min-w-[145px] h-[125px] flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#0D1626] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-blue-500/[0.05] hover:shadow-[0_10px_30px_rgba(37,99,235,0.12)]">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-800 bg-[#080D18] transition-all duration-300 group-hover:border-blue-500/40">
        <Icon
          className="text-2xl transition-transform duration-300 group-hover:scale-110"
          style={{ color: skill.color }}
        />
      </div>

      <span className="text-sm font-medium text-slate-400 transition-colors duration-300 group-hover:text-white">{skill.name}</span>
    </div>
  );
};

const MovingRow = ({ items, direction = "left", duration = 25 }) => {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden py-3">
      <motion.div
        className="flex w-max gap-4 hover:[animation-play-state:paused]"
        animate={{
          x: direction === "left" ? ["0%", "-33.333%"] : ["-33.333%", "0%"],
        }}
        transition={{
          x: {
            duration,
            repeat: Infinity,
            ease: "linear",
          },
        }}
        whileHover={{ animationPlayState: "paused" }}
      >
        {duplicatedItems.map((skill, index) => (
          <SkillCard key={`${skill.name}-${index}`} skill={skill} />
        ))}
      </motion.div>
    </div>
  );
};

function Skills() {
  const firstRow = skills.slice(0, 6);
  const secondRow = skills.slice(6, 12);

  return (
    <section id="skills" className="relative overflow-hidden bg-[#080D18] py-20 md:py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400 md:text-sm">Technical Expertise</p>
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Skills &{" "}
            <span className="text-blue-500">Technologies</span>
          </h2>

          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-blue-500/40" />
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span className="h-px w-10 bg-blue-500/40" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
            Technologies and tools I use to build modern, scalable and
            reliable full-stack applications.
          </p>
        </div>

        <div className="relative space-y-4">
          <MovingRow
            items={firstRow}
            direction="right"
            duration={28}
          />
          <MovingRow
            items={secondRow}
            direction="left"
            duration={28}
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#080D18] to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#080D18] to-transparent md:w-24" />
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs tracking-wide text-slate-500">Java • Spring Boot • React.js • Database • Tools</p>
        </div>

      </div>
    </section>
  );
}
export default Skills;