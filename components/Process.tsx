"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Understand the Business",
    icon: "🔍",
    description: "Deep dive into your goals, challenges, and vision",
  },
  {
    title: "Design the System",
    icon: "📐",
    description: "Architect scalable solutions tailored to your needs",
  },
  {
    title: "Build & Validate",
    icon: "🔨",
    description: "Develop with best practices and continuous testing",
  },
  {
    title: "Deploy & Optimize",
    icon: "🚀",
    description: "Seamless deployment with performance optimization",
  },
  {
    title: "Support & Scale",
    icon: "📈",
    description: "Ongoing support and scaling as you grow",
  },
];

export default function Process() {
  return (
    <section className="py-32 px-6 bg-white dark:bg-[#1F1F1F] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/5 dark:from-blue-900/10 dark:to-blue-900/10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl  font-bold mb-4 text-black dark:text-white">
            How I Work With Clients
          </h2>
          <p className="text-xl text-black dark:text-white max-w-2xl mx-auto">
            A proven process that delivers results from concept to scale
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Desktop: Horizontal layout with connecting line */}
          <div className="hidden md:flex items-start justify-between relative">
            {/* Connecting line */}
            <div className="absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 dark:from-blue-400 dark:via-cyan-400 dark:to-blue-400" />

            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex flex-col items-center max-w-[180px] relative z-10"
              >
                <motion.div
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 flex items-center justify-center text-4xl mb-4 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {step.icon}
                </motion.div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-black dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-black dark:text-white leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile: Vertical layout */}
          <div className="md:hidden space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex items-start gap-4"
              >
                <motion.div
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 flex items-center justify-center text-3xl flex-shrink-0 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  {step.icon}
                </motion.div>
                <div>
                  <div className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                    {i + 1}. {step.title}
                  </div>
                  <p className="text-black dark:text-white">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
