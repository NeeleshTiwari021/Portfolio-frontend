import { motion } from "framer-motion";

export default function Education({ education, trainings }) {
  return (
    <section
      id="education"
      className="py-28 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-indigo-500 opacity-20 blur-3xl rounded-full top-20 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Learning Journey</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A combination of formal education and hands-on industry training that shaped my development journey.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* 🎓 Academic */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-indigo-400">
              Academic Education
            </h3>

            <div className="space-y-6">
              {education.map((e, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition"
                >
                  <h4 className="text-lg font-semibold">{e.degree}</h4>

                  <p className="text-sm text-gray-400 mt-1">
                    {e.institution} • {e.duration}
                  </p>

                  <p className="text-sm text-gray-300 mt-2">
                    {e.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 🚀 Training */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-purple-400">
              Training & Certifications
            </h3>

            <div className="space-y-6">
              {trainings.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition"
                >
                  <h4 className="text-lg font-semibold">{t.title}</h4>

                  <p className="text-sm text-gray-400 mt-1">
                    {t.organization} • {t.duration}
                  </p>

                  <p className="text-sm text-gray-300 mt-2">
                    {t.description}
                  </p>

                  {/* Certificate */}
                  {t.certificateLink && (
                    <a
                      href={t.certificateLink}
                      target="_blank"
                      className="inline-block mt-3 text-sm text-indigo-400 hover:text-white transition"
                    >
                      View Certificate →
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}