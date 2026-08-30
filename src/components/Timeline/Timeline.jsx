import React from "react";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaServer,
} from "react-icons/fa";

import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";

const timelineElements = [
  {
    title: "Bachelor of Technology in Computer Science",
    location: "Prestige Institute of Management and Research, Bhopal",
    description:
      "Completed B.Tech in Computer Science with a strong foundation in programming, data structures, database management and software development.",
    date: "2021 — 2025",
    icon: <FaGraduationCap />,
  },
  {
    title: "Higher Secondary Education",
    location: "Madhya Pradesh State Board",
    description:
      "Completed 12th with Science and Mathematics, building a strong foundation for computer science and engineering.",
    date: "2021",
    icon: <FaGraduationCap />,
  },
  {
    title: "Secondary Education",
    location: "Madhya Pradesh State Board",
    description:
      "Completed 10th education with a strong academic foundation in mathematics and science.",
    date: "2019",
    icon: <FaGraduationCap />,
  },
  {
    title: "Java & Spring Boot Development",
    location: "Udemy & Self Learning",
    description:
      "Started my development journey with Java and gradually explored Spring Boot, Hibernate, REST APIs, databases and Data Structures & Algorithms.",
    date: "2023 — Present",
    icon: <FaLaptopCode />,
  },
  {
    title: "Full Stack Web Development",
    location: "Self Learning & Projects",
    description:
      "Expanded my skills into frontend development using React.js, JavaScript and Tailwind CSS while building complete full-stack applications.",
    date: "2023 — Present",
    icon: <FaServer />,
  },
  {
    title: "Java Intern",
    location: "TSAR IT Pvt. Ltd.",
    description:
      "Working on real-world full-stack applications using Java, Spring Boot, REST APIs, React.js, databases and modern development practices.",
    date: "May 2026 — Present",
    icon: <FaLaptopCode />,
  },
];

const Timeline = () => {
  return (
    <section
      id="journey"
      className="relative bg-[#050505] py-20 md:py-24 overflow-hidden"
    >
      {/* BACKGROUND */}

      <div className="absolute top-20 -left-40 w-96 h-96 rounded-full bg-orange-500/[0.04] blur-[100px] pointer-events-none" />

      <div className="absolute bottom-20 -right-40 w-96 h-96 rounded-full bg-orange-500/[0.03]blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8">

        {/*HEADER */}

        <div className="text-center mb-14 md:mb-20" >
          <p className=" text-orange-500 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] mb-3">
            My Journey
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Education &{" "}
            <span className="text-orange-500">
              Experience
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="w-10 h-px bg-orange-500/40" />
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="w-10 h-px bg-orange-500/40" />
          </div>

          <p
            className="max-w-2xl mx-auto mt-6  text-sm  md:text-base  text-gray-500 leading-7"
          >
            A journey from learning programming fundamentals to
            building real-world full-stack applications with Java,
            Spring Boot and React.js.
          </p>
        </div>

        {/*TIMELINE */}

        <VerticalTimeline
          lineColor="rgba(255,255,255,0.10)"
        >
          {timelineElements.map((element, index) => (
            <VerticalTimelineElement
              key={index}
              date={element.date}
              dateClassName="timeline-date"
              icon={element.icon}

              /* ICON */
              iconStyle={{
                background: "#0b0b0b",
                color: "#f97316",
                boxShadow:
                  "0 0 0 2px rgba(249,115,22,0.25)",
              }}

              /* CONTENT */
              contentStyle={{
                background: "#0b0b0b",
                color: "#fff",
                boxShadow: "none",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "12px",
                padding: "1.5rem",
              }}

              contentArrowStyle={{
                borderRight:
                  "7px solid rgba(255,255,255,0.10)",
              }}
            >
              {/* Title */}

              <h3 className="text-white text-lg md:text-xl font-semibold mb-2">
                {element.title}
              </h3>

              {/* Location */}

              <h4 className=" text-orange-500 text-sm font-medium mb-3">
                {element.location}
              </h4>

              {/* Description */}

              <p className=" text-gray-500 text-sm leading-7 m-0">
                {element.description}
              </p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>

        {/*BOTTOM */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            mt-10
            text-center
          "
        >
          <p className="text-xs text-gray-600">
            Still learning. Still building. Still improving.
          </p>
        </motion.div>

      </div>

      {/*TIMELINE CUSTOM CSS*/}

      <style>{`
        .vertical-timeline::before {
          background: rgba(255, 255, 255, 0.10) !important;
          width: 1px !important;
        }

        .vertical-timeline-element-date {
          color: #6b7280 !important;
          font-size: 12px !important;
          font-weight: 500 !important;
        }

        .vertical-timeline-element-content {
          transition:
            border-color 0.3s ease,
            transform 0.3s ease;
        }

        .vertical-timeline-element-content:hover {
          border-color: rgba(249, 115, 22, 0.35) !important;
          transform: translateY(-3px);
        }

        .vertical-timeline-element-icon {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        @media only screen and (max-width: 1169px) {
          .vertical-timeline-element-date {
            color: #6b7280 !important;
            margin-top: 10px !important;
          }
        }

        @media only screen and (max-width: 767px) {
          .vertical-timeline {
            padding: 0 !important;
          }

          .vertical-timeline::before {
            left: 18px !important;
          }

          .vertical-timeline-element-icon {
            width: 36px !important;
            height: 36px !important;
            margin-left: 0 !important;
          }

          .vertical-timeline-element-content {
            margin-left: 55px !important;
            padding: 1.25rem !important;
          }

          .vertical-timeline-element-content-arrow {
            border-right: 7px solid rgba(255,255,255,0.10) !important;
          }

          .vertical-timeline-element-date {
            margin-left: 55px !important;
            padding-top: 8px !important;
          }
        }
      `}</style>

    </section>
  );
};

export default Timeline;