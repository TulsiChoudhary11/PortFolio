
import React from "react";
import { motion } from "framer-motion";
import {FaGraduationCap, FaLaptopCode, FaServer,} from "react-icons/fa";
import {VerticalTimeline,VerticalTimelineElement} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

const timelineElements = [
  {
    title: "Bachelor of Technology in Computer Science",
    location: "Prestige Institute of Management and Research, Bhopal",
    description:"Completed B.Tech in Computer Science with a strong foundation in programming, data structures, database management and software development.",
    date: "2021 — 2025",
    icon: <FaGraduationCap />,
  },
  {
    title: "Higher Secondary Education",
    location: "Madhya Pradesh State Board",
    description:"Completed 12th with Science and Mathematics, building a strong foundation for computer science and engineering.",
    date: "2021",
    icon: <FaGraduationCap />,
  },
  {
    title: "Secondary Education",
    location: "Madhya Pradesh State Board",
    description:"Completed 10th education with a strong academic foundation in mathematics and science.",
    date: "2019",
    icon: <FaGraduationCap />,
  },
  {
    title: "Java & Spring Boot Development",
    location: "Udemy & Self Learning",
    description:"Started my development journey with Java and gradually explored Spring Boot, Hibernate, REST APIs, databases and Data Structures & Algorithms.",
    date: "2023 — Present",
    icon: <FaLaptopCode />,
  },
  {
    title: "Full Stack Web Development",
    location: "Self Learning & Projects",
    description:"Expanded my skills into frontend development using React.js, JavaScript and Tailwind CSS while building complete full-stack applications.",
    date: "2023 — Present",
    icon: <FaServer />,
  },
  {
    title: "Java Full Stack Developer Intern",
    location: "TSAR IT Pvt. Ltd.",
    description:"Working on real-world full-stack applications using Java, Spring Boot, REST APIs, React.js, databases and modern development practices.",
    date: "Apr 2026 — Present",
    icon: <FaLaptopCode />,
  },
];

const Timeline = () => {
  return (
    <section id="journey" className="relative overflow-hidden bg-[#080D18] py-20 md:py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center md:mb-20"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400 md:text-sm">My Journey</p>
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Education &{" "}
            <span className="text-blue-500">Experience</span>
          </h2>

          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-blue-500/40" />
            <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_#3B82F6]" />
            <span className="h-px w-10 bg-blue-500/40" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
            A journey from learning programming fundamentals to
            building real-world full-stack applications with Java,
            Spring Boot and React.js.
          </p>
        </motion.div>

        <VerticalTimeline lineColor="rgba(59,130,246,0.20)">
          {timelineElements.map((element, index) => (
            <VerticalTimelineElement
              key={index}
              date={element.date}
              dateClassName="timeline-date"
              icon={element.icon}
              iconStyle={{
                background: "#0D1626",
                color: "#3B82F6",
                boxShadow: "0 0 0 2px rgba(59,130,246,0.35)",
              }}
              contentStyle={{
                background: "#0D1626",
                color: "#fff",
                boxShadow: "0 10px 35px rgba(0,0,0,0.18)",
                border: "1px solid #1E293B",
                borderRadius: "16px",
                padding: "1.5rem",
              }}
              contentArrowStyle={{
                borderRight: "7px solid #1E293B",
              }}
            >
              <h3 className="mb-2 text-lg font-semibold text-white md:text-xl">{element.title}</h3>
              <h4 className="mb-3 text-sm font-medium text-blue-400">{element.location}</h4>
              <p className="m-0 text-sm leading-7 text-slate-400">{element.description}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 text-center"
        >
          <p className="text-xs font-medium tracking-wide text-slate-500 md:text-sm">Still learning. Still building. Still improving.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
