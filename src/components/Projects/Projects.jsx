import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaYoutube,
} from "react-icons/fa";

const projects = [
  {
    title: "E-commerce Web Application",
    description:
      "A full-stack e-commerce platform featuring user authentication, product management, shopping cart functionality, billing and secure payment integration.",
    tags: ["React", "Spring Boot", "MySQL", "REST API"],
    github:
      "https://github.com/Tulsi77choudhary/e-commerce-react-frontend-",
    demo: "https://tulsi-ecommerce.vercel.app/",
    videoEmbed: "https://www.youtube.com/embed/QJePtmWBgIk",
  },
  {
    title: "My Portfolio",
    description:
      "A modern developer portfolio built to showcase my technical skills, projects, education, experience and professional journey.",
    tags: ["React", "Tailwind CSS", "EmailJS"],
    github:
      "https://github.com/Tulsi77choudhary/PORTFOLIO",
    videoEmbed:
      "https://www.youtube.com/embed/t9t46yGoDww",
  },
  {
    title: "Project Management System",
    description:
      "A full-stack project management application designed to manage projects, tasks and users with a structured backend and responsive frontend.",
    tags: ["React", "Spring Boot", "MySQL", "REST API"],
    github:
      "https://github.com/Tulsi77choudhary/ProjectManagement-Backend",
    videoEmbed:
      "https://www.youtube.com/embed/iJ11wZFMgTc",
  },
  {
    title: "Snake Game",
    description:
      "A classic snake game with modern gameplay features, difficulty levels, leaderboard functionality and responsive controls.",
    tags: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    github:
      "https://github.com/Tulsi77choudhary/SNACK-GAME",
    demo:
      "https://snake-game-heng.onrender.com/",
    videoEmbed:
      "https://www.youtube.com/embed/tEFQ_vYp73s",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#050505] py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/* ================= HEADER ================= */}

        <div className="text-center mb-14 md:mb-16">

          <p
            className="
              text-orange-500
              text-xs
              md:text-sm
              font-semibold
              uppercase
              tracking-[0.3em]
              mb-3
            "
          >
            My Work
          </p>

          <h2
            className="
              text-3xl
              md:text-5xl
              font-bold
              text-white
            "
          >
            Featured{" "}
            <span className="text-orange-500">
              Projects
            </span>
          </h2>

          {/* Small Divider */}

          <div className="flex items-center justify-center gap-2 mt-5">

            <span className="w-10 h-px bg-orange-500/40" />

            <span className="w-2 h-2 rounded-full bg-orange-500" />

            <span className="w-10 h-px bg-orange-500/40" />

          </div>

          <p
            className="
              max-w-2xl
              mx-auto
              mt-6
              text-sm
              md:text-base
              text-gray-500
              leading-7
            "
          >
            A collection of projects showcasing my experience
            with Java, Spring Boot, React.js, databases and
            modern web development.
          </p>

        </div>

        {/* ================= PROJECT GRID ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {projects.map((project, index) => (

            <div
              key={index}
              className="
                group
                overflow-hidden
                rounded-xl
                bg-[#0b0b0b]
                border border-white/10
                hover:border-orange-500/40
                transition-colors duration-300
              "
            >

              {/* ================= VIDEO ================= */}

              <div
                className="
                  relative
                  aspect-video
                  bg-black
                  overflow-hidden
                "
              >

                {project.videoEmbed ? (
                  <iframe
                    src={project.videoEmbed}
                    title={`${project.title} YouTube Video`}
                    frameBorder="0"
                    allow="
                      accelerometer;
                      autoplay;
                      clipboard-write;
                      encrypted-media;
                      gyroscope;
                      picture-in-picture;
                      web-share
                    "
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="
                      w-full
                      h-full
                    "
                  />
                ) : (
                  <div
                    className="
                      w-full
                      h-full
                      flex
                      items-center
                      justify-center
                      text-gray-600
                      text-sm
                    "
                  >
                    Project Preview
                  </div>
                )}

              </div>

              {/* ================= CONTENT ================= */}

              <div className="p-6">

                {/* Project Number */}

                <div className="flex items-center gap-3 mb-3">

                  <span
                    className="
                      text-orange-500
                      text-xs
                      font-semibold
                      tracking-widest
                    "
                  >
                    0{index + 1}
                  </span>

                  <span className="h-px w-8 bg-white/10" />

                  <span className="text-gray-600 text-xs uppercase tracking-wider">
                    Project
                  </span>

                </div>

                {/* Title */}

                <h3
                  className="
                    text-xl
                    md:text-2xl
                    font-bold
                    text-white
                    mb-3
                  "
                >
                  {project.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    text-gray-500
                    text-sm
                    leading-6
                    mb-5
                  "
                >
                  {project.description}
                </p>

                {/* ================= TAGS ================= */}

                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">

                    {project.tags.map((tag, tagIndex) => (

                      <span
                        key={tagIndex}
                        className="
                          px-2.5
                          py-1
                          rounded-md
                          bg-white/[0.03]
                          border border-white/10
                          text-gray-500
                          text-xs
                          hover:text-orange-500
                          hover:border-orange-500/30
                          transition-colors duration-300
                        "
                      >
                        {tag}
                      </span>

                    ))}

                  </div>
                )}

                {/* ================= LINKS ================= */}

                <div
                  className="
                    flex
                    flex-wrap
                    items-center
                    gap-5
                    pt-4
                    border-t border-white/10
                  "
                >

                  {/* GitHub */}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex
                        items-center
                        gap-2
                        text-gray-400
                        text-sm
                        hover:text-orange-500
                        transition-colors duration-300
                      "
                    >
                      <FaGithub />
                      <span>Code</span>
                    </a>
                  )}

                  {/* Live Demo */}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex
                        items-center
                        gap-2
                        text-gray-400
                        text-sm
                        hover:text-orange-500
                        transition-colors duration-300
                      "
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {/* YouTube */}

                  {project.videoEmbed && (
                    <a
                      href={project.videoEmbed.replace(
                        "embed/",
                        "watch?v="
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex
                        items-center
                        gap-2
                        text-gray-400
                        text-sm
                        hover:text-orange-500
                        transition-colors duration-300
                      "
                    >
                      <FaYoutube />
                      <span>YouTube</span>
                    </a>
                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* ================= BOTTOM ================= */}

        <div className="mt-12 text-center">

          <p className="text-xs text-gray-600">
            More projects coming soon...
          </p>

        </div>

      </div>
    </section>
  );
};

export default Projects;