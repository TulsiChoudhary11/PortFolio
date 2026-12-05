import { FaGithub, FaExternalLinkAlt, FaYoutube,} from "react-icons/fa";

const projects = [
  {
    title: "E-commerce Web Application",
    description:"A full-stack e-commerce platform featuring user authentication, product management, shopping cart functionality, billing and secure payment integration.",
    tags: ["React", "Spring Boot", "MySQL", "REST API"],
    github:"https://github.com/Tulsi77choudhary/e-commerce-react-frontend-",
    demo: "https://tulsi-ecommerce.vercel.app/",
    videoEmbed: "https://www.youtube.com/embed/QJePtmWBgIk",
  },
  {
    title: "My Portfolio",
    description:"A modern developer portfolio built to showcase my technical skills, projects, education, experience and professional journey.",
    tags: ["React", "Tailwind CSS", "EmailJS"],
    github:"https://github.com/Tulsi77choudhary/PORTFOLIO",
    videoEmbed: "https://www.youtube.com/embed/t9t46yGoDww",
  },
  {
    title: "Project Management System",
    description:"A full-stack project management application designed to manage projects, tasks and users with a structured backend and responsive frontend.",
    tags: ["React", "Spring Boot", "MySQL", "REST API"],
    github:"https://github.com/Tulsi77choudhary/ProjectManagement-Backend",
    videoEmbed: "https://www.youtube.com/embed/iJ11wZFMgTc",
  },
  {
    title: "Snake Game",
    description:"A classic snake game with modern gameplay features, difficulty levels, leaderboard functionality and responsive controls.",
    tags: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    github:"https://github.com/Tulsi77choudhary/SNACK-GAME",
    demo: "https://snake-game-heng.onrender.com/",
    videoEmbed: "https://www.youtube.com/embed/tEFQ_vYp73s",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#080D18] py-20 md:py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-14 text-center md:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400 md:text-sm">My Work</p>
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Featured{" "}
            <span className="text-blue-500">Projects</span>
          </h2>
          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-blue-500/40" />
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span className="h-px w-10 bg-blue-500/40" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
            A collection of projects showcasing my experience
            with Java, Spring Boot, React.js, databases and
            modern web development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1626] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-[0_15px_40px_rgba(37,99,235,0.08)]">
              <div className="relative aspect-video overflow-hidden bg-black">
                {project.videoEmbed ? (
                  <iframe
                    src={project.videoEmbed}
                    title={`${project.title} YouTube Video`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-500">Project Preview</div>
                )}
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-8 bg-slate-700" />
                  <span className="text-xs uppercase tracking-wider text-slate-500">Project</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-white md:text-2xl">{project.title}</h3>
                <p className="mb-5 text-sm leading-7 text-slate-400">{project.description}</p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="rounded-md border border-slate-700 bg-[#080D18] px-2.5 py-1 text-xs text-slate-400 transition-colors duration-300 hover:border-blue-500/40 hover:text-blue-400">{tag}</span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-5 border-t border-slate-800 pt-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                    >
                      <FaGithub />
                      <span>Code</span>
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.videoEmbed && (
                    <a
                      href={project.videoEmbed.replace(
                        "embed/",
                        "watch?v="
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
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

        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500">More projects coming soon...</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;