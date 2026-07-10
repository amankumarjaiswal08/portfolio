import { useState, useEffect, useRef } from "react";
import { FaSearch, FaMoon, FaSun } from "react-icons/fa";

function Navbar({ darkMode, setDarkMode }) {
  const [showMenu, setShowMenu] = useState(false);
  const [search, setSearch] = useState("");
  const menuRef = useRef(null);

  const sections = [
    { name: "🏠 Home", id: "home" },
    { name: "👤 About", id: "about" },
    { name: "💻 Skills", id: "skills" },
    { name: "📂 Projects", id: "projects" },
    { name: "🎓 Education", id: "education" },
    { name: "💼 Experience", id: "experience" },
    { name: "🏆 Certifications", id: "certifications" },
    { name: "📩 Contact", id: "contact" },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
        setSearch("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setShowMenu(false);
    setSearch("");
  };

  const filteredSections = sections.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <header className="fixed top-0 left-0 w-full z-[9999] flex justify-center py-4">
      <nav
        className={`relative w-[92%] max-w-7xl rounded-full px-8 py-4 flex items-center justify-between shadow-2xl backdrop-blur-xl border transition-all duration-500 ${
          darkMode
            ? "bg-slate-900/90 border-slate-700"
            : "bg-white/90 border-slate-300"
        }`}
      >
        {/* Navigation */}
        <ul
          className={`flex items-center gap-8 font-medium ${
            darkMode ? "text-white" : "text-slate-800"
          }`}
        >
          <li><a href="#home" className="hover:text-cyan-500">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-500">About</a></li>
          <li><a href="#skills" className="hover:text-cyan-500">Skills</a></li>
          <li><a href="#projects" className="hover:text-cyan-500">Projects</a></li>
          <li><a href="#education" className="hover:text-cyan-500">Education</a></li>
          <li><a href="#experience" className="hover:text-cyan-500">Experience</a></li>
          <li><a href="#contact" className="hover:text-cyan-500">Contact</a></li>
        </ul>

        {/* Right Side */}
        <div ref={menuRef} className="flex items-center gap-5 relative">

          {/* Search Button */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={`text-lg transition ${
              darkMode
                ? "text-white hover:text-cyan-400"
                : "text-slate-700 hover:text-cyan-500"
            }`}
          >
            <FaSearch />
          </button>

          {/* Search Dropdown */}
          {showMenu && (
            <div
              className={`absolute right-0 top-14 w-72 rounded-2xl overflow-hidden shadow-2xl border ${
                darkMode
                  ? "bg-slate-900 border-slate-700"
                  : "bg-white border-slate-200"
              }`}
            >
              <div className="p-4 border-b border-slate-700">

                <input
                  type="text"
                  placeholder="Search sections..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  autoFocus
                  className={`w-full px-4 py-2 rounded-lg outline-none ${
                    darkMode
                      ? "bg-slate-800 text-white placeholder-slate-400"
                      : "bg-slate-100 text-slate-900"
                  }`}
                />

              </div>

              <div className="max-h-72 overflow-y-auto">

                {filteredSections.length > 0 ? (
                  filteredSections.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => goToSection(item.id)}
                      className={`w-full text-left px-5 py-3 transition ${
                        darkMode
                          ? "text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
                          : "text-slate-700 hover:bg-slate-100 hover:text-cyan-500"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))
                ) : (
                  <p
                    className={`px-5 py-4 ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    No section found
                  </p>
                )}

              </div>
            </div>
          )}

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`text-lg transition duration-500 ${
              darkMode
                ? "text-yellow-300 hover:rotate-180"
                : "text-slate-700 hover:text-cyan-500"
            }`}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;