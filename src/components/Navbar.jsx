import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [hidden, setHidden] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const lastScroll = useRef(0);

  // 🔥 Smooth Scroll
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false); // close mobile menu
  };

  // 🔥 Scroll logic
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll.current && currentScroll > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScroll.current = currentScroll;
      setScrollY(currentScroll);

      links.forEach((link) => {
        const section = document.getElementById(link.id);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActive(link.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔥 Progress bar
  const progress =
    document.body.scrollHeight > window.innerHeight
      ? (scrollY /
          (document.body.scrollHeight - window.innerHeight)) *
        100
      : 0;

  return (
    <>
      {/* 🔥 Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-[60]">
        <div
          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* 🔥 Navbar */}
      <motion.nav
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/60 dark:bg-black/60 border-b border-gray-200 dark:border-gray-800"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          {/* Logo */}
          <h1
            onClick={() => scrollToSection("hero")}
            className="text-xl font-bold cursor-pointer text-blue-400"
          >
            Neelesh.dev
          </h1>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8">
            {links.map((link) => (
              <NavItem
                key={link.id}
                active={active === link.id}
                onClick={() => scrollToSection(link.id)}
              >
                {link.name}
              </NavItem>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-white"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* 🔥 Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden px-6 pb-6"
            >
              <div className="flex flex-col gap-4">
                {links.map((link) => (
                  <div
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-700 dark:text-gray-300 text-lg cursor-pointer hover:text-black dark:hover:text-white"
                  >
                    {link.name}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

/////////////////////////////////////////////////////
// 🔹 Desktop Nav Item
/////////////////////////////////////////////////////

function NavItem({ children, onClick, active }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer text-sm font-medium relative transition
        ${active
          ? "text-black dark:text-white"
          : "text-gray-500 hover:text-black dark:hover:text-white"
        }`}
    >
      {children}

      <span
        className={`absolute left-0 -bottom-1 h-[2px] w-full bg-black dark:bg-white origin-left transition-transform duration-300
        ${active ? "scale-x-100" : "scale-x-0"}`}
      />
    </div>
  );
}