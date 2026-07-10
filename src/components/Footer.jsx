import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHome,
  FaProjectDiagram,
  FaGraduationCap,
  FaBriefcase,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Footer({ darkMode }) {
  return (
    <footer
      className={`pt-20 pb-8 transition-all duration-500 ${
        darkMode ? "bg-[#0B1120]" : "bg-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Main Footer */}
        <div
          className={`rounded-3xl p-10 border ${
            darkMode
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-slate-200 shadow-lg"
          }`}
        >
          <div className="grid md:grid-cols-3 gap-12">

            {/* Left */}
            <div>
              <h2 className="text-5xl font-bold text-cyan-400">
                Aman
              </h2>

              <p
                className={`mt-6 leading-8 ${
                  darkMode ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Building products, solving problems,
                <br />
                and continuously learning.
              </p>

              <div className="flex gap-5 mt-8 text-2xl">

                <a
                  href="https://github.com/amankumarjaiswal08"
                  target="_blank"
                  rel="noreferrer"
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition ${
                    darkMode
                      ? "border-slate-600 hover:border-cyan-400 hover:text-cyan-400"
                      : "border-slate-300 hover:border-cyan-500 hover:text-cyan-500"
                  }`}
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/aman-kumar-jaiswal-b23248326/"
                  target="_blank"
                  rel="noreferrer"
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition ${
                    darkMode
                      ? "border-slate-600 hover:border-cyan-400 hover:text-cyan-400"
                      : "border-slate-300 hover:border-cyan-500 hover:text-cyan-500"
                  }`}
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://leetcode.com/u/amankjai/"
                  target="_blank"
                  rel="noreferrer"
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition ${
                    darkMode
                      ? "border-slate-600 hover:border-cyan-400 hover:text-cyan-400"
                      : "border-slate-300 hover:border-cyan-500 hover:text-cyan-500"
                  }`}
                >
                  <SiLeetcode />
                </a>

                <a
                  href="mailto:2k24.cs1c.2413983@gmail.com"
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition ${
                    darkMode
                      ? "border-slate-600 hover:border-cyan-400 hover:text-cyan-400"
                      : "border-slate-300 hover:border-cyan-500 hover:text-cyan-500"
                  }`}
                >
                  <FaEnvelope />
                </a>

              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3
                className={`text-2xl font-semibold mb-6 ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                Navigation
              </h3>

              <div className="space-y-4">

                <a href="#home" className="flex items-center gap-3 hover:text-cyan-400 transition">
                  <FaHome />
                  Home
                </a>

                <a href="#projects" className="flex items-center gap-3 hover:text-cyan-400 transition">
                  <FaProjectDiagram />
                  Projects
                </a>

                <a href="#education" className="flex items-center gap-3 hover:text-cyan-400 transition">
                  <FaGraduationCap />
                  Education
                </a>

                <a href="#experience" className="flex items-center gap-3 hover:text-cyan-400 transition">
                  <FaBriefcase />
                  Experience
                </a>

                <a href="#contact" className="flex items-center gap-3 hover:text-cyan-400 transition">
                  <FaEnvelope />
                  Contact
                </a>

              </div>
            </div>

            {/* Connect */}
            <div>
              <h3
                className={`text-2xl font-semibold mb-6 ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                Connect
              </h3>

              <div className="space-y-4">

                <a
                  href="https://github.com/amankumarjaiswal08"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-cyan-400 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/aman-kumar-jaiswal-b23248326/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-cyan-400 transition"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>

                <a
                  href="https://leetcode.com/u/amankjai/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-cyan-400 transition"
                >
                  <SiLeetcode />
                  LeetCode
                </a>

                <a
                  href="mailto:2k24.cs1c.2413983@gmail.com"
                  className="flex items-center gap-3 hover:text-cyan-400 transition"
                >
                  <FaEnvelope />
                  Email
                </a>

              </div>
            </div>

          </div>

          {/* Bottom */}
          <div
            className={`border-t mt-12 pt-6 flex flex-col md:flex-row justify-between items-center ${
              darkMode
                ? "border-slate-700 text-slate-400"
                : "border-slate-300 text-slate-600"
            }`}
          >
            <p>© {new Date().getFullYear()} Aman. All rights reserved.</p>

            <p>
              Built with{" "}
              <span className="text-cyan-400 font-semibold">
                React & Framer Motion
              </span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;