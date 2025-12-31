"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 overflow-hidden bg-white dark:bg-black"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br  dark:from-blue-900 dark:via-cyan-900 dark:to-black" />
      {/* <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-900 dark:from-blue-900 dark:via-cyan-900 dark:to-black" /> */}

      {/* Animated shapes */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 bg-blue-400/20 dark:bg-blue-900/30 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-80 h-80 bg-white/10 dark:bg-black/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 25, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-5xl font-bold mb-6 text-black dark:text-white"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let&apos;s Talk About Your Idea
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl mb-12 text-black dark:text-white max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Whether you&apos;re starting from scratch or improving an existing
            system, I&apos;m here to help bring your vision to life.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="mailto:irochibuzor@gmail.com"
              className="bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white px-10 py-5 rounded-lg font-bold text-lg shadow-2xl hover:bg-gray-900 dark:hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 relative overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Email Me
                <motion.svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </motion.svg>
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
