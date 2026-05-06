import { motion } from "framer-motion";

export default function Testimonials({ testimonials }) {
  // duplicate for seamless loop
  const data = [...testimonials, ...testimonials];

  return (
    <section className="relative py-28 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-hidden">
      
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-pink-500 opacity-20 blur-3xl rounded-full top-10 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">What Clients Say</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Real feedback from people I’ve worked with — building trust through results.
          </p>
        </div>

        {/* Scrolling Row */}
        <div className="overflow-hidden relative">

          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear"
            }}
          >
            {data.map((t, i) => (
              <div
                key={i}
                className="min-w-[300px] md:min-w-[400px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl hover:scale-[1.03] transition duration-300"
              >
                {/* Feedback */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  “{t.feedback}”
                </p>

                {/* User */}
                <div className="flex items-center gap-3 mt-6">

                  {/* Avatar / Logo */}
                  <img
                    src={
                      t.image ||
                      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSENUOyLtRsd3bf7vCjdEx0BYYOGqo6eKESfg&s"
                    }
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                  />

                  {/* Info */}
                  <div>
                    <h4 className="text-sm font-semibold">{t.name}</h4>
                    <p className="text-xs text-gray-400">
                      {t.role} • {t.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}