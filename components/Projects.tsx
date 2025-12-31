"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "Property Management Platform",
    description:
      "Multi-tenant system with four portals, CI/CD, monitoring, and GCP deployment.",
    tech: ["GCP", "Kubernetes", "Node.js", "React", "PostgreSQL"],
    category: "Full Stack",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "E-Commerce Microservices",
    description:
      "Scalable e-commerce platform built with microservices architecture on GCP.",
    tech: ["GCP", "Docker", "Node.js", "MongoDB", "Redis"],
    category: "Backend",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Real-time Analytics Dashboard",
    description:
      "Real-time data visualization platform with streaming data processing.",
    tech: ["React", "TypeScript", "WebSockets", "GCP", "BigQuery"],
    category: "Frontend",
    gradient: "from-[#245529] to-[#C8AD55]",
  },
];

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 px-6 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-black dark:text-white">
            Selected Work
          </h2>
          <p className="text-xl text-black dark:text-white max-w-2xl mx-auto">
            Projects that showcase my expertise in building scalable digital
            products
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              onHoverStart={() => setHoveredIndex(i)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              <div
                className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-3xl blur-2xl"
                style={{
                  background: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
                }}
              />
              <div className="relative h-full p-8 bg-white dark:bg-black rounded-3xl shadow-lg border border-black dark:border-white overflow-hidden hover:shadow-2xl transition-all duration-300">
                {/* Gradient accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}
                />

                {/* Category badge */}
                <motion.span
                  className={`inline-block px-4 py-1 text-xs font-semibold text-white rounded-full bg-gradient-to-r ${project.gradient} mb-4`}
                  whileHover={{ scale: 1.1 }}
                >
                  {project.category}
                </motion.span>

                <h3 className="text-2xl font-bold mb-3 text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-black dark:text-white mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + techIndex * 0.05 }}
                      className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-black dark:text-white rounded-full"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Hover effect link */}
                <motion.div
                  className="flex items-center text-blue-600 dark:text-blue-400 font-semibold"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{
                    opacity: hoveredIndex === i ? 1 : 0,
                    x: hoveredIndex === i ? 0 : -10,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="mr-2">View Project</span>
                  <motion.svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ x: hoveredIndex === i ? 5 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </motion.svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
