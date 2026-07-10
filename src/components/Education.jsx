import { motion } from "framer-motion";

const education = [
  {
    year: "2024 - 2028",
    title: "Bachelor of Technology (B.Tech) – Computer Science & Engineering",
    place: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
    desc: "Pursuing B.Tech in Computer Science & Engineering with a focus on Full Stack Development, Data Structures & Algorithms, C++, Java, React, and Node.js.",
  },
  {
    year: "2023 - 2024",
    title: "Higher Secondary (Class XII)",
    place: "Delhi Public School, Eldeco, Lucknow",
    desc: "Completed Higher Secondary education in the Science stream.",
  },
  {
    year: "2021 - 2022",
    title: "Secondary (Class X)",
    place: "Delhi Public School, Eldeco, Lucknow",
    desc: "Completed Secondary education.",
  },
];

function Education({ darkMode }) {
  return (
    <section
      id="education"
      className={`py-24 ${
        darkMode ? "bg-[#0B1120]" : "bg-slate-100"
      } transition-all duration-500`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-5xl font-bold text-center ${
            darkMode ? "text-white" : "text-slate-900"
          }`}
        >
          Education
        </motion.h2>

        <div className="mt-16 space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`rounded-2xl p-8 border ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-slate-200 shadow-lg"
              }`}
            >
              <span className="text-cyan-400 font-semibold">
                {item.year}
              </span>

              <h3
                className={`text-2xl font-bold mt-2 ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                {item.title}
              </h3>

              <p
                className={`mt-2 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                {item.place}
              </p>

              <p
                className={`mt-3 ${
                  darkMode ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;