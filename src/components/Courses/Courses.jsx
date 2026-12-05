import { motion } from "framer-motion";
import {FaGraduationCap, FaCheckCircle,} from "react-icons/fa";
import {Award, BookOpen, CalendarCheck,} from "lucide-react";

const courses = [
  {
    title: "Java Masterclass Bootcamp",
    platform: "Udemy",
    instructor: "Tim Buchalka",
    description:"Comprehensive Java programming course covering fundamentals to advanced concepts, including object-oriented programming, multithreading, JDBC, networking and application development.",
    completed: true,
    skills: ["Java","Core Java","Advanced Java","Multithreading","API Development","Java 8","Networking","JDBC",],
  },
];

const Courses = () => {
  return (
    <section id="courses" className="relative overflow-hidden bg-white py-12 md:py-28">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/5 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-2 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-blue-500" />
            <span className="text-xs font-semibold uppercase tracking-[3px] text-blue-400">Continuous Learning</span>
            <span className="h-[2px] w-8 bg-blue-500" />
          </div>

          <h2 className="text-center text-3xl font-bold tracking-tight text-orange-400 sm:text-4xl md:text-5xl">
            Courses &
            <span className="text-blue-500"> Certifications</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-7 text-slate-400 md:text-base">
            Continuous learning is an important part of my development
            journey. I strengthen my technical knowledge through
            structured courses and practical learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1626] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/20 md:p-8"
            >
              <div className="absolute left-0 top-0 h-[3px] w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">

                <div className="flex gap-4">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <FaGraduationCap size={25} />
                  </div>

                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-blue-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-400">Technical Course</span>
                    </div>

                    <h3 className="text-lg font-bold text-white transition-colors group-hover:text-blue-400 md:text-xl">{course.title}</h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <BookOpen size={14} className="text-blue-400" />
                        {course.platform}
                      </span>

                      {course.instructor && (
                        <>
                          <span className="text-slate-700">|</span>
                          <span>
                            Instructor: {course.instructor}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {course.completed && (
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
                    <FaCheckCircle size={13} />
                    Completed
                  </div>
                )}
              </div>

              <div className="my-7 h-px bg-slate-800" />

              <div className="max-w-4xl">
                <h4 className="mb-3 text-sm font-semibold text-slate-200">Course Overview</h4>
                <p className="text-sm leading-7 text-slate-400">{course.description}</p>
              </div>

              {course.skills?.length > 0 && (
                <div className="mt-7">
                  <h4 className="mb-4 text-sm font-semibold text-slate-200">Skills & Technologies Covered</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-400 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Award size={16} className="text-blue-400" />
                  Professional Development
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <CalendarCheck size={15} />
                  Learning Completed
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-2 text-center"
        >
          <p className="text-sm font-medium text-slate-400">Learning today, building better solutions tomorrow.</p>
          <p className="text-xs text-slate-600">Knowledge · Practice · Consistency</p>
        </motion.div>

      </div>
    </section>
  );
};

export default Courses;