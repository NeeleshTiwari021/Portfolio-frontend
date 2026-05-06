import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer({ data }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-gradient-to-b from-black via-gray-900 to-black text-white pt-20 pb-10 px-6 overflow-hidden">
      
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-indigo-500 opacity-20 blur-3xl rounded-full top-0 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* 🔥 Top CTA */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let’s build something amazing
          </h2>

          <p className="text-gray-400 mb-6">
            Open for freelance, collaborations, or just a tech chat.
          </p>

          <button
            onClick={() => scrollTo("contact")}
            className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:scale-105 transition"
          >
            Get in Touch →
          </button>
        </div>

        {/* 🔥 Main Grid */}
        <div className="grid md:grid-cols-3 gap-10 border-t border-white/10 pt-10">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              {data.name}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building scalable web applications with modern UI/UX and high performance.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li onClick={() => scrollTo("hero")} className="cursor-pointer hover:text-white">Home</li>
              <li onClick={() => scrollTo("about")} className="cursor-pointer hover:text-white">About</li>
              <li onClick={() => scrollTo("projects")} className="cursor-pointer hover:text-white">Projects</li>
              <li onClick={() => scrollTo("experience")} className="cursor-pointer hover:text-white">Experience</li>
              <li onClick={() => scrollTo("contact")} className="cursor-pointer hover:text-white">Contact</li>
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>

            <p className="text-gray-400 text-sm">{data.contact?.email}</p>
            <p className="text-gray-400 text-sm mb-4">{data.contact?.location}</p>

            <div className="flex gap-4 text-xl">
              <motion.a
                whileHover={{ scale: 1.2 }}
                href={data.socialLinks?.github}
                target="_blank"
              >
                <FaGithub />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.2 }}
                href={data.socialLinks?.linkedin}
                target="_blank"
              >
                <FaLinkedin />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.2 }}
                href={data.socialLinks?.twitter}
                target="_blank"
              >
                <FaTwitter />
              </motion.a>
            </div>
          </div>

        </div>

        {/* 🔥 Bottom */}
        <div className="mt-10 text-center text-gray-500 text-sm border-t border-white/10 pt-6">
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </div>

      </div>
    </footer>
  );
}