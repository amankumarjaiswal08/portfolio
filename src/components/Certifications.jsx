import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";

import oracle from "../assets/oracle.png";
import google from "../assets/google.png";
import tcs from "../assets/tcs.png";
import hackerrank from "../assets/hackerrank.png";

const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=AF92203DF420621CF90B2A8DFD51840E54D5402846B2D3D62DE31349D9DF5E7A",
    icon: (
      <img
        src={oracle}
        alt="Oracle"
        className="w-10 h-10 object-contain"
      />
    ),
  },
  {
    title: "AI and Cybersecurity Awareness (AI for All)",
    issuer: "TCS iON",
    link: "#",
    icon: (
      <img
        src={tcs}
        alt="TCS"
        className="w-10 h-10 object-contain"
      />
    ),
  },
  {
    title: "HTML5 – The Language",
    issuer: "Infosys Springboard",
    link: "#",
    icon: <FaHtml5 className="text-orange-500 text-3xl" />,
  },
  {
    title: "CSS3",
    issuer: "Infosys Springboard",
    link: "#",
    icon: <FaCss3Alt className="text-blue-500 text-3xl" />,
  },
  {
    title: "Python Basics",
    issuer: "HackerRank",
    link: "https://www.hackerrank.com/certificates/iframe/20b0697fbd16",
    icon: (
      <img
        src={hackerrank}
        alt="HackerRank"
        className="w-10 h-10 object-contain"
      />
    ),
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    link: "https://www.hackerrank.com/certificates/499e145635cf",
    icon: (
      <img
        src={hackerrank}
        alt="HackerRank"
        className="w-10 h-10 object-contain"
      />
    ),
  },
  {
    title: "Participant – BitNBuild'25 Hackathon",
    issuer: "Google Developer Student Clubs CRCE",
    link: "#",
    icon: (
      <img
        src={google}
        alt="Google Developers"
        className="w-10 h-10 object-contain"
      />
    ),
  },
  {
    title: "Participant – Bit N Build Around the World 2025",
    issuer: "Google Developer Student Clubs CRCE",
    link: "https://unstop.com/certificate-preview/17505803-32fd-4a61-8f73-922de212ab70",
    icon: (
      <img
        src={google}
        alt="Google Developers"
        className="w-10 h-10 object-contain"
      />
    ),
  },
];

function Certifications({ darkMode }) {
  return (
    <section
      id="certifications"
      className={`py-24 ${
        darkMode ? "bg-[#0B1120]" : "bg-slate-100"
      } transition-all duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-cyan-500 uppercase tracking-[4px] font-semibold">
            CERTIFICATIONS
          </p>

          <h2
            className={`text-5xl font-bold mt-4 ${
              darkMode ? "text-white" : "text-slate-900"
            }`}
          >
            Certifications & Achievements
          </h2>

          <p
            className={`mt-5 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Professional certifications and hackathon participation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className={`rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:shadow-cyan-500/30 hover:shadow-2xl ${
  darkMode
    ? "bg-slate-800 border-slate-700"
    : "bg-white border-slate-200 shadow-lg"
}`}
            >
              <div className="flex gap-5 items-start">
                {cert.icon}

                <div className="flex-1">
                  <h3
                    className={`text-xl font-semibold ${
                      darkMode ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {cert.title}
                  </h3>

                  <p
                    className={`mt-2 ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {cert.issuer}
                  </p>
                  
                  {cert.link !== "#" && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-4 text-cyan-500 font-semibold hover:text-cyan-400 transition"
                    >
                      View Credential →
                    </a>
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

export default Certifications;