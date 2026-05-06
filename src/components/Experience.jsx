import { motion } from "framer-motion";

export default function Experience({ experience }) {
  return (
    <section
      id="experience"
      className="relative py-28 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-hidden"
    >
      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500 opacity-20 blur-3xl rounded-full top-20 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-4">Experience</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My journey building scalable systems and crafting high-end user experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-purple-500 to-blue-500 transform -translate-x-1/2" />

          {/* Items */}
          <div className="space-y-20">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Card */}
                <div className="md:w-1/2 p-4">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition duration-300">

                    <h3 className="text-xl font-semibold mb-1">
                      {exp.role}
                    </h3>

                    <p className="text-sm text-gray-400 mb-2">
                      {exp.company} • {exp.duration}
                    </p>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full shadow-lg" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}