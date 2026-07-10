import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJava,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiCplusplus,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { icon: <FaHtml5 className="text-orange-500" />, name: "HTML5" },
      { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS3" },
      { icon: <FaJs className="text-yellow-400" />, name: "JavaScript" },
      { icon: <FaReact className="text-cyan-400" />, name: "React" },
      { icon: <SiTailwindcss className="text-sky-400" />, name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { icon: <FaNodeJs className="text-green-500" />, name: "Node.js" },
      { icon: "⚙️", name: "Express.js" },
      { icon: "🌐", name: "REST API" },
    ],
  },
  {
    title: "Database",
    skills: [
      { icon: <SiMysql className="text-blue-500" />, name: "MySQL" },
      { icon: <SiMongodb className="text-green-500" />, name: "MongoDB" },
    ],
  },
  {
    title: "Programming",
    skills: [
      { icon: <SiCplusplus className="text-blue-500" />, name: "C++" },
      { icon: <FaJava className="text-red-500" />, name: "Java" },
      { icon: "📚", name: "DSA" },
      { icon: "⚙️", name: "OOP" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { icon: <FaGitAlt className="text-orange-500" />, name: "Git" },
      { icon: <FaGithub />, name: "GitHub" },
      { icon: "💻", name: "VS Code" },
    ],
  },
  {
    title: "Currently Learning",
    skills: [
      { icon: "🚀", name: "Full Stack" },
      { icon: "⚛️", name: "React" },
      { icon: "🍃", name: "MongoDB" },
    ],
  },
];

function Skills({ darkMode }) {
  return (
    <section
      id="skills"
      className={`py-24 transition-all duration-500 ${
        darkMode ? "bg-[#0B1120]" : "bg-white"
      }`}
    >
      <motion.div
        className="max-w-7xl mx-auto px-6"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`text-5xl font-bold text-center ${
            darkMode ? "text-white" : "text-slate-900"
          }`}
        >
          Skills & Technologies
        </motion.h2>

        <p
          className={`text-center mt-5 mb-16 text-lg ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Technologies and tools I use to build responsive, scalable and modern
          web applications.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className={`rounded-3xl p-8 border transition-all duration-300 ${
                darkMode
                  ? "bg-slate-800 border-slate-700 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]"
                  : "bg-white border-slate-200 shadow-lg hover:border-cyan-500 hover:shadow-xl"
              }`}
            >
              <h3
                className={`text-2xl font-bold mb-6 ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.08 }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
                      darkMode
                        ? "bg-slate-700 hover:bg-cyan-500 text-white"
                        : "bg-slate-100 hover:bg-cyan-100 text-slate-900"
                    }`}
                  >
                    <span className="text-xl">{skill.icon}</span>
                    <span className="font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;