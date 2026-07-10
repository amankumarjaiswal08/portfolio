import { useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Contact({ darkMode }) {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_gfiiok7",
        "template_vqlgh26",
        form.current,
        "O9sPtey68FoLh284r"
      )
      .then(() => {
        alert("✅ Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.error(error);
        alert("❌ Failed to send message. Please try again.");
      });
  };

  return (
    <section
      id="contact"
      className={`py-24 transition-all duration-500 ${
        darkMode ? "bg-[#0B1120]" : "bg-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-cyan-500 font-semibold uppercase tracking-[4px]">
            GET IN TOUCH
          </p>

          <h2
            className={`text-5xl font-bold mt-4 ${
              darkMode ? "text-white" : "text-slate-900"
            }`}
          >
            Let's Build Something Amazing Together
          </h2>

          <p
            className={`mt-6 max-w-3xl mx-auto text-lg ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Whether you have an internship opportunity, a project, or simply
            want to connect, I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mt-16">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >

            <a
              href="mailto:2k24.cs1c.2413983@gmail.com"
              className={`flex items-center gap-5 p-5 rounded-2xl transition hover:scale-[1.02] ${
                darkMode
                  ? "bg-slate-800 hover:bg-slate-700"
                  : "bg-white shadow hover:shadow-lg"
              }`}
            >
              <FaEnvelope className="text-3xl text-cyan-400" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p>2k24.cs1c.2413983@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:+916394129520"
              className={`flex items-center gap-5 p-5 rounded-2xl transition hover:scale-[1.02] ${
                darkMode
                  ? "bg-slate-800 hover:bg-slate-700"
                  : "bg-white shadow hover:shadow-lg"
              }`}
            >
              <FaPhone className="text-3xl text-cyan-400" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p>+91 6394129520</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/aman-kumar-jaiswal-b23248326/"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-5 p-5 rounded-2xl transition hover:scale-[1.02] ${
                darkMode
                  ? "bg-slate-800 hover:bg-slate-700"
                  : "bg-white shadow hover:shadow-lg"
              }`}
            >
              <FaLinkedin className="text-3xl text-cyan-400" />
              <div>
                <h3 className="font-semibold">LinkedIn</h3>
                <p>aman-kumar-jaiswal-b23248326</p>
              </div>
            </a>

            <a
              href="https://github.com/amankumarjaiswal08"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-5 p-5 rounded-2xl transition hover:scale-[1.02] ${
                darkMode
                  ? "bg-slate-800 hover:bg-slate-700"
                  : "bg-white shadow hover:shadow-lg"
              }`}
            >
              <FaGithub className="text-3xl text-cyan-400" />
              <div>
                <h3 className="font-semibold">GitHub</h3>
                <p>github.com/amankumarjaiswal08</p>
              </div>
            </a>

            <a
              href="https://leetcode.com/u/amankjai/"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-5 p-5 rounded-2xl transition hover:scale-[1.02] ${
                darkMode
                  ? "bg-slate-800 hover:bg-slate-700"
                  : "bg-white shadow hover:shadow-lg"
              }`}
            >
              <SiLeetcode className="text-3xl text-cyan-400" />
              <div>
                <h3 className="font-semibold">LeetCode</h3>
                <p>leetcode.com/u/amankjai</p>
              </div>
            </a>

          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`rounded-3xl p-8 ${
              darkMode ? "bg-slate-800" : "bg-white shadow-lg"
            }`}
          >
            <h3
              className={`text-3xl font-bold mb-8 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Send a Message
            </h3>

            <div className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className={`w-full p-4 rounded-xl border outline-none ${
                  darkMode
                    ? "bg-slate-700 border-slate-600 text-white"
                    : "bg-white border-slate-300 text-slate-900"
                }`}
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className={`w-full p-4 rounded-xl border outline-none ${
                  darkMode
                    ? "bg-slate-700 border-slate-600 text-white"
                    : "bg-white border-slate-300 text-slate-900"
                }`}
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className={`w-full p-4 rounded-xl border outline-none ${
                  darkMode
                    ? "bg-slate-700 border-slate-600 text-white"
                    : "bg-white border-slate-300 text-slate-900"
                }`}
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Write your message..."
                required
                className={`w-full p-4 rounded-xl border resize-none outline-none ${
                  darkMode
                    ? "bg-slate-700 border-slate-600 text-white"
                    : "bg-white border-slate-300 text-slate-900"
                }`}
              />

              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-white py-4 rounded-xl font-semibold transition"
              >
                Send Message
              </button>

            </div>
          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;