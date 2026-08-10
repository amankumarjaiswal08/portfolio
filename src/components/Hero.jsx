import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import aman from "../assets/aman.jpg";

function Hero({ darkMode }) {
  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center pt-16 md:pt-20 px-8 transition-all duration-500 ${
        darkMode ? "text-white" : "text-slate-900"
      }`}
    >
      <div className="w-full max-w-7xl grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Greeting */}
          <p className="text-cyan-500 text-lg mb-3">
            👋 Hello, I'm
          </p>

          {/* Name */}
          <h1
            className={`text-5xl md:text-7xl font-bold leading-tight ${
              darkMode ? "text-white" : "text-slate-900"
            }`}
          >
            Aman Kumar Jaiswal
          </h1>

          {/* Subtitle */}
          <p className="text-cyan-500 text-xl md:text-2xl font-semibold mt-4">
            B.Tech CSE Student | Full Stack Developer | Open to Internships
          </p>

          {/* Description */}
          <p
            className={`mt-6 leading-8 max-w-xl ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Passionate about Full Stack Development, Data Structures &
            Algorithms, Machine Learning, and building modern, scalable web
            applications using React, Node.js, and modern technologies.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-10 flex-wrap">
            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className={`px-8 py-3 rounded-full border-2 transition-all duration-300 hover:scale-105 ${
                darkMode
                  ? "border-cyan-400 text-white hover:bg-cyan-500"
                  : "border-cyan-500 text-slate-900 hover:bg-cyan-500 hover:text-white"
              }`}
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6 mt-10 text-3xl">
            <a
              href="https://github.com/amankumarjaiswal08"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/aman-kumar-jaiswal-b23248326/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://leetcode.com/u/amankjai/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
              aria-label="LeetCode"
            >
              <SiLeetcode />
            </a>

            <a
              href="mailto:2k24.cs1c.2413983@gmail.com"
              className="hover:text-cyan-400 transition"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

            <a
              href="tel:+916394129520"
              className="hover:text-cyan-400 transition"
              aria-label="Phone"
            >
              <FaPhone />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            <div>
              <h3 className="text-3xl font-bold text-cyan-400">2</h3>
              <p
                className={
                  darkMode ? "text-slate-300" : "text-slate-600"
                }
              >
                Projects
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">142</h3>
              <p
                className={
                  darkMode ? "text-slate-300" : "text-slate-600"
                }
              >
                DSA Problems
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">1</h3>
              <p
                className={
                  darkMode ? "text-slate-300" : "text-slate-600"
                }
              >
                Internship
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">2024</h3>
              <p
                className={
                  darkMode ? "text-slate-300" : "text-slate-600"
                }
              >
                Started B.Tech
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-cyan-500 blur-3xl opacity-30 animate-pulse"></div>

            {/* Profile Image */}
            <img
              src={aman}
              alt="Aman Kumar Jaiswal"
              className="relative w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-cyan-500 shadow-2xl hover:scale-105 transition duration-500"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;