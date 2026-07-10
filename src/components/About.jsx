import { motion } from "framer-motion";

function About({ darkMode }) {
  return (
    <section
      id="about"
      className={`py-28 px-8 transition-all duration-500 ${
        darkMode ? "bg-[#0B1120]" : "bg-white"
      }`}
    >
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-cyan-500 mb-10"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className={`text-lg leading-9 ${
            darkMode ? "text-slate-300" : "text-slate-700"
          }`}
        >
          Hi! I'm{" "}
          <span className="font-bold text-cyan-500">
            Aman Kumar Jaiswal
          </span>
          , a passionate Computer Science & Engineering student at{" "}
          <strong>Pranveer Singh Institute of Technology (PSIT), Kanpur</strong>.
          I enjoy building modern, responsive, and user-friendly web
          applications while continuously improving my problem-solving skills.

          <br />
          <br />

          My core interests include{" "}
          <strong>Full Stack Development</strong>,{" "}
          <strong>Data Structures & Algorithms</strong>,{" "}
          <strong>Machine Learning</strong>, and creating real-world software
          solutions.

          <br />
          <br />

          I work with technologies such as{" "}
          <strong>C++</strong>, <strong>Java</strong>,{" "}
          <strong>React</strong>, <strong>Node.js</strong>,{" "}
          <strong>Express.js</strong>, <strong>MySQL</strong>, and{" "}
          <strong>MongoDB</strong>.

          <br />
          <br />

          One of my favorite projects is an{" "}
          <strong>Image Steganography System</strong> built in C++ using the
          Least Significant Bit (LSB) algorithm, enabling secure hiding and
          extraction of secret messages inside images.

          <br />
          <br />

          I am always eager to learn new technologies, contribute to impactful
          projects, and explore internship opportunities where I can apply my
          skills while growing as a software developer.
        </motion.p>
      </motion.div>
    </section>
  );
}

export default About;