import { motion } from "framer-motion";
import stego from "../assets/steganography.png";
import portfolio from "../assets/portfolio.png";

import { FaGithub, FaExternalLinkAlt, FaDownload } from "react-icons/fa";

const projects = [
  {
    title: "Image Steganography using C++",
    image: stego,
    description:
      "A C++ application that securely hides and extracts secret messages inside PNG images using the Least Significant Bit (LSB) algorithm.",
    tech: ["C++", "CMake", "stb_image"],
    github: "https://github.com/amankumarjaiswal08/Image-Steganography-CPP",
    download:
      "https://github.com/amankumarjaiswal08/Image-Steganography-CPP/releases/latest",
  },

  {
    title: "Personal Portfolio Website",
    image: portfolio,
    description:
      "A modern responsive portfolio built with React, Tailwind CSS and Framer Motion featuring projects, skills, education, experience and contact form.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/amankumarjaiswal08/portfolio",
    live: "https://portfolio-opal-five-76.vercel.app/",
    // Deployment ke baad yahan apna Vercel URL daal dena.
    // Example:
    // live: "https://portfolio.vercel.app"
  },
];

function Projects({ darkMode }) {
  return (
    <section
      id="projects"
      className={`py-24 transition-all duration-500 ${
        darkMode ? "bg-[#0B1120]" : "bg-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-cyan-500 font-semibold uppercase tracking-[4px]">
            MY WORK
          </p>

          <h2
            className={`text-5xl font-bold mt-4 ${
              darkMode ? "text-white" : "text-slate-900"
            }`}
          >
            Featured Projects
          </h2>

          <p
            className={`mt-5 max-w-2xl mx-auto ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Some projects I've built while learning Full Stack Development and
            Data Structures & Algorithms.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className={`rounded-3xl overflow-hidden border transition-all duration-300 ${
                darkMode
                  ? "bg-slate-800 border-slate-700 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]"
                  : "bg-white border-slate-200 shadow-xl"
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-contain bg-black p-6"
              />

              <div className="p-8">
                <h3
                  className={`text-2xl font-bold ${
                    darkMode ? "text-white" : "text-slate-900"
                  }`}
                >
                  {project.title}
                </h3>

                <p
                  className={`mt-5 leading-7 ${
                    darkMode ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-cyan-500 text-white px-4 py-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-8 flex-wrap">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 px-6 py-3 rounded-full text-white font-semibold transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {project.download ? (
                    <a
                      href={project.download}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 border border-cyan-500 px-6 py-3 rounded-full text-cyan-500 hover:bg-cyan-500 hover:text-white transition"
                    >
                      <FaDownload />
                      Download EXE
                    </a>
                  ) : project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 border border-cyan-500 px-6 py-3 rounded-full text-cyan-500 hover:bg-cyan-500 hover:text-white transition"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      className="border border-cyan-500 px-6 py-3 rounded-full text-cyan-500 cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;