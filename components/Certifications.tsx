"use client";

import { motion } from "framer-motion";

const certifications = [
  {
    name: "Google Professional Cloud Developer",
    issuer: "Google Cloud",
    year: "2024",
    icon: "☁️",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    year: "2024",
    icon: "🔧",
    gradient: "from-[#245529] to-[#C8AD55]",
  },
  {
    name: "Google Cloud Digital Leader",
    issuer: "Google Cloud",
    year: "2023",
    icon: "🎯",
    gradient: "from-purple-500 to-pink-500",
  },
];

export default function Certifications() {
  return (
    <section className="py-32 px-6 bg-white dark:bg-[#1F1F1F]">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/5 dark:from-blue-900/10 dark:to-blue-900/10" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-4 text-black dark:text-white">
            Credentials & Certifications
          </h2>
          <p className="text-xl text-black dark:text-white max-w-2xl mx-auto">
            Validated expertise in cloud architecture and development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative perspective-1000"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cert.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-3xl blur-xl`}
              />
              <div className="relative p-8 bg-white dark:bg-black rounded-3xl shadow-lg border border-black dark:border-white h-full hover:shadow-2xl transition-all duration-300">
                <motion.div
                  className="text-6xl mb-6"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {cert.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {cert.name}
                </h3>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-black dark:border-white">
                  <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {cert.issuer}
                  </span>
                  <span className="text-sm text-black dark:text-white">
                    {cert.year}
                  </span>
                </div>
                <motion.div
                  className={`mt-4 h-1 bg-gradient-to-r ${cert.gradient} rounded-full`}
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15 + 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
