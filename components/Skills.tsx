"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    category: "Cloud & Infrastructure",
    skills: [
      { name: "Google Cloud Platform", level: 95 },
      { name: "Kubernetes", level: 85 },
      { name: "Docker", level: 90 },
      { name: "Terraform", level: 80 },
      { name: "CI/CD Pipelines", level: 90 },
    ],
  },
  {
    category: "Backend Development",
    skills: [
      { name: "Node.js / TypeScript", level: 95 },
      { name: "Python", level: 85 },
      { name: "System Design", level: 90 },
      { name: "REST & GraphQL APIs", level: 95 },
      { name: "Microservices", level: 85 },
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 85 },
    ],
  },
];

const techStack = [
  "GCP",
  "Kubernetes",
  "Docker",
  "Node.js",
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "GraphQL",
  "Terraform",
  "GitHub Actions",
  "Jest",
  "Playwright",
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-4 text-black dark:text-white">
            Skills & Expertise
          </h2>
          <p className="text-xl text-black dark:text-white max-w-2xl mx-auto">
            A comprehensive toolkit for building scalable, modern digital
            products
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              className="bg-white dark:bg-black p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-black dark:border-white"
            >
              <h3 className="text-2xl font-bold mb-6 text-[#4170A7] dark:text-[#4374AB]">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-black dark:text-white">
                        {skill.name}
                      </span>
                      <span className="text-sm text-blue-600 dark:text-blue-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.2 + skillIndex * 0.1,
                        }}
                        className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold mb-8 text-black dark:text-white">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {techStack.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-6 py-3  dark:bg-white dark:text-black dark:border-black border-white bg-black text-white  rounded-full font-semibold shadow-lg cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
