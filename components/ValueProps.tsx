"use client";

import { motion } from "framer-motion";

const items = [
  {
    icon: "🎯",
    title: "Product & Digital Strategy",
    text: "Clarifying ideas and shaping products that solve real business problems.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: "🏗️",
    title: "System Design & Cloud Architecture",
    text: "Scalable, secure, and cost-aware systems on Cloud.",
    gradient: "from-[#245529] to-[#C8AD55]",
  },
  {
    icon: "🚀",
    title: "End-to-End Execution",
    text: "From development to deployment, monitoring, and iteration.",
    gradient: "from-purple-500 to-pink-500",
  },
];

export default function ValueProps() {
  return (
    <section
      id="about"
      className="py-32 px-6 relative overflow-hidden bg-white dark:bg-[#1F1F1F]"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br  dark:from-blue-900/10 dark:to-blue-900/10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-4 text-black dark:text-white">
            What I Bring to Your Business
          </h2>
          <p className="text-xl text-black dark:text-white max-w-2xl mx-auto">
            Comprehensive expertise to transform your vision into reality
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl blur-xl"
                style={{
                  background: `linear-gradient(to right, var(--tw-gradient-stops))`,
                }}
              />
              <div className="relative p-8 bg-white dark:bg-black rounded-3xl shadow-lg border border-black dark:border-white h-full hover:shadow-2xl transition-all duration-300">
                <motion.div
                  className="text-5xl mb-6"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 text-black dark:text-white">
                  {item.title}
                </h3>
                <p className="text-lg leading-relaxed text-black dark:text-white">
                  {item.text}
                </p>
                <motion.div
                  className={`mt-6 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 rounded-full`}
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.2 + 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
