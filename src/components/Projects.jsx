import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState } from "react";

export default function Projects({ projects }) {
  const containerRef = useRef(null);

  // drag state
  const [isDragging, setIsDragging] = useState(false);

  // cursor spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="projects"
      className="relative py-32 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute w-[700px] h-[700px] bg-purple-600 opacity-20 blur-3xl rounded-full top-20 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-7xl ">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Projects</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A collection of work focused on building scalable and high-performance applications.
          </p>
        </div>

        {/* Scroll Area */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative overflow-hidden"
        >
          {/* Cursor Spotlight */}
          <motion.div
            className="pointer-events-none absolute w-72 h-72 rounded-full bg-purple-500/20 blur-3xl"
            style={{
              x: smoothX,
              y: smoothY,
              translateX: "-50%",
              translateY: "-50%",
            }}
          />

          {/* Draggable Row */}
          <motion.div
            drag="x"
            dragConstraints={containerRef}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setIsDragging(false)}
            className="flex gap-10 cursor-grab active:cursor-grabbing"
          >
            {projects.map((p, i) => (
              <ProjectCard key={i} project={p} isDragging={isDragging} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/////////////////////////////////////////////////////
// 🔥 CARD COMPONENT
/////////////////////////////////////////////////////

function ProjectCard({ project, isDragging }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      transition={{ type: "spring", stiffness: 200 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="min-w-[320px] md:min-w-[420px] rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative"
    >
      {/* Image with Parallax */}
      <div className="h-64 overflow-hidden relative">
        <motion.img
          src={project.image}
          className="w-full h-full object-cover"
          animate={{
            scale: hovered ? 1.15 : 1,
            y: hovered ? -10 : 0,
          }}
          transition={{ duration: 0.6 }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm mb-4">
          {project.description}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((t, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 bg-white/10 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-between items-center">
          <a
            href={project.live}
            target="_blank"
            className="text-sm text-white hover:underline"
          >
            Live →
          </a>

          <a
            href={project.github}
            target="_blank"
            className="text-sm text-gray-400 hover:text-white"
          >
            Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}