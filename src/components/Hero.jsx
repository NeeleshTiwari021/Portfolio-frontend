import { motion } from "framer-motion";

export default function Hero({ data }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6 overflow-hidden bg-black text-white"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-black to-purple-900 opacity-80" />

      {/* Glow */}
      <div className="absolute w-[700px] h-[700px] bg-purple-600 opacity-20 blur-3xl rounded-full top-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* 🔥 LEFT SIDE (CONTENT) */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-gray-400 mb-3">
            👋 Hello, I’m
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            {data.name}
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-4">
            {data.title}
          </h2>

          <p className="mt-6 text-gray-400 max-w-lg leading-relaxed">
            {data.bio}
          </p>

          {/* CTA */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 bg-white text-black rounded-full font-semibold hover:scale-105 transition"
            >
              View Work
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 border border-white rounded-full hover:scale-105 transition"
            >
              Contact Me
            </button>
          </div>

          {/* Stats */}
          <div className="mt-10 flex gap-10">
            {data.stats.map((s, i) => (
              <div key={i}>
                <h3 className="text-2xl font-bold">{s.value}</h3>
                <p className="text-sm text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 🔥 RIGHT SIDE (VISUAL BLOCK) */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center"
        >
          {/* Image Card */}
          <div className="relative">

            {/* Glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-500 blur-2xl opacity-30 rounded-3xl" />

            <img
              src={data.profileImage}
              alt="profile"
              className="relative w-80 h-[420px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />

            {/* Floating Badge */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 rounded-full text-sm shadow-lg">
              {data.availability}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}