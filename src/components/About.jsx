import { motion } from "framer-motion";

export default function About({ data }) {
  return (
    <section
      id="about"
      className="relative py-32 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute w-[700px] h-[700px] bg-indigo-500 opacity-20 blur-3xl rounded-full top-10 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* 🔥 Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6">
            What I Bring to the Table
          </h2>

          <p className="max-w-3xl mx-auto text-gray-400 leading-relaxed">
            {data.about}
          </p>
        </motion.div>

        {/* 🔥 Capability Blocks */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Block 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold mb-3">
              ⚡ Performance First
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              I build fast, scalable systems with optimized queries and efficient frontend rendering.
            </p>
          </motion.div>

          {/* Block 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold mb-3">
              🎯 User-Centric Design
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Every interface is designed to feel intuitive, smooth, and visually premium.
            </p>
          </motion.div>

          {/* Block 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold mb-3">
              🧠 Problem Solver
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              I focus on solving real-world problems, not just writing code.
            </p>
          </motion.div>
        </div>

        {/* 🔥 Skills Strip */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {Object.values(data.skills || {})
            .flat()
            .slice(0, 10)
            .map((skill, i) => (
              <span
                key={i}
                className="px-4 py-2 text-sm bg-white/10 border border-white/10 rounded-full"
              >
                {skill}
              </span>
            ))}
        </div>

      </div>
    </section>
  );
}