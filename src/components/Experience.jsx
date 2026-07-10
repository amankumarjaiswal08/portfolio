import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experience = [
  {
    duration: "July 2026 – August 2026",
    role: "Machine Learning Engineering Intern (Incoming)",
    company: "FlyRank AI",
    type: "Remote Internship",
    description:
      "Selected for a 6-week Machine Learning Engineering Internship. Looking forward to working on machine learning models, AI solutions, and real-world projects while enhancing my practical skills.",
    technologies: [
      "Python",
      "Machine Learning",
      "AI",
      "Data Analysis",
      "Problem Solving",
    ],
  },
];

function Experience({ darkMode }) {
  return (
    <section
      id="experience"
      className={`py-24 transition-all duration-500 ${
        darkMode ? "bg-[#0B1120]" : "bg-slate-100"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-5xl font-bold text-center ${
            darkMode ? "text-white" : "text-slate-900"
          }`}
        >
          Experience
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-center mt-5 max-w-3xl mx-auto ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          My professional journey and internship experience.
        </motion.p>

        {/* Timeline */}
        <div className="relative mt-20">

          {/* Vertical Line */}
          <div
            className={`absolute left-5 top-0 h-full w-1 ${
              darkMode ? "bg-cyan-500" : "bg-cyan-400"
            }`}
          ></div>

          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex gap-8 mb-12"
            >
              {/* Timeline Icon */}
              <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-cyan-500 text-white shadow-lg">
                <FaBriefcase />
              </div>

              {/* Card */}
              <div
                className={`flex-1 rounded-3xl p-8 border transition duration-300 ${
                  darkMode
                    ? "bg-slate-800 border-slate-700 hover:border-cyan-400"
                    : "bg-white border-slate-200 shadow-lg hover:border-cyan-500"
                }`}
              >
                <span className="inline-block px-4 py-2 rounded-full bg-cyan-500 text-white text-sm font-semibold mb-5">
                  {item.duration}
                </span>

                <h3
                  className={`text-3xl font-bold ${
                    darkMode ? "text-white" : "text-slate-900"
                  }`}
                >
                  {item.role}
                </h3>

                <h4 className="text-cyan-400 text-xl mt-2">
                  {item.company}
                </h4>

                <p
                  className={`mt-1 ${
                    darkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {item.type}
                </p>

                <p
                  className={`mt-6 leading-8 ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {item.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full bg-cyan-500 text-white text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;