import { motion } from 'framer-motion';
import { FaGraduationCap, FaCheckCircle } from 'react-icons/fa';

const courses = [
  {
    title: "Java Masterclass Bootcamp",
    platform: "Udemy",
    instructor: "Tim Buchalka",
    description: "Comprehensive Java programming course covering fundamentals to advanced concepts, including web development, data science, and automation.",
    completed: true,
    skills: ["Java", "Core Java", "Advance Java", "Multithreading", "API Development", "Java 8", "Networking", "JDBC"]
  },
  {
    title: "Spring Boot Bootcamp",
    platform: "Youtube",
    instructor: "Vipul",
    description: "Comprehensive Spring Boot course covering fundamentals to advanced topics, including building REST APIs, web applications, and integration with databases.",
    completed: true,
    skills: ["Java", "Spring Boot", "REST API", "JPA/Hibernate", "MySQL", "Junit"]
  },
  {
    title: "Frontend Development with React.js",
    platform: "Chai our Code",
    instructor: "Hitesh Choudhary",
    description: "Intensive coding challenge covering various programming concepts and project development across different technologies.",
    completed: true,
    skills: ["JavaScript", "React.js", "Web Development", "Problem Solving"]
  }
];

const Courses = () => {

  return (
    <section
      id="courses"
      className="bg-[#050505] py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/* ================= HEADER ================= */}

        <div className="text-center mb-14">

          <p className="text-orange-500 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] mb-3">
            Continuous Learning
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Courses &{" "}
            <span className="text-orange-500">
              Certifications
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="w-10 h-px bg-orange-500/40" />
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="w-10 h-px bg-orange-500/40" />
          </div>

          <p className="max-w-2xl mx-auto mt-6 text-sm md:text-base text-gray-500 leading-7">
            Continuously learning and improving my technical skills through
            structured courses, certifications and hands-on practice.
          </p>

        </div>

        {/* ================= COURSES ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {courses.map((course, index) => (
            <div
              key={index}
              className="
                group
                bg-[#0b0b0b]
                border border-white/10
                rounded-xl
                p-6
                hover:border-orange-500/40
                transition-colors duration-300
              "
            >

              {/* Course Header */}

              <div className="flex items-start gap-4">

                <div
                  className="
                    flex-shrink-0
                    w-11 h-11
                    rounded-lg
                    bg-orange-500/10
                    border border-orange-500/10
                    flex items-center justify-center
                  "
                >
                  <FaGraduationCap className="text-orange-500 text-xl" />
                </div>

                <div className="min-w-0">

                  <h3 className="text-base md:text-lg font-semibold text-white leading-6">
                    {course.title}
                  </h3>

                  <p className="text-orange-500 text-sm mt-1">
                    {course.platform}
                  </p>

                  {course.instructor && (
                    <p className="text-xs text-gray-600 mt-1">
                      Instructor: {course.instructor}
                    </p>
                  )}

                </div>

              </div>

              {/* Divider */}

              <div className="h-px bg-white/10 my-5" />

              {/* Description */}

              <p className="text-sm text-gray-500 leading-6">
                {course.description}
              </p>

              {/* Skills */}

              {course.skills?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-5">

                  {course.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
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
                      {skill}
                    </span>
                  ))}

                </div>
              )}

              {/* Completed */}

              {course.completed && (
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    mt-6
                    pt-4
                    border-t border-white/10
                    text-green-500
                    text-xs
                    font-medium
                  "
                >
                  <FaCheckCircle />
                  <span>Completed</span>
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Courses;