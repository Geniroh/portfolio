"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, ReactNode } from "react";

interface AnimatedIntroProps {
  children: ReactNode;
  primaryLines?: string[];
  secondaryLines?: string[];
  lineDelay?: number;
  storageKey?: string;
}

export default function AnimatedIntro({
  children,
  primaryLines = [
    "Hi there 👋",
    "My name is Chibuzor.",
    "I help turn ideas into reliable digital products.",
    "From concept → system design → deployment.",
    "Let's get started",
  ],
  secondaryLines = [
    "Welcome back 👋",
    "Ready to build something great?",
    "Let's continue...",
  ],
  lineDelay = 2500,
  storageKey = "hasSeenPrimaryAnimation",
}: AnimatedIntroProps) {
  const [hasMounted, setHasMounted] = useState(false);
  const [animationState, setAnimationState] = useState<
    "primary" | "secondary" | "complete"
  >("primary");
  const [currentIndex, setCurrentIndex] = useState(0);

  // Get current lines based on animation state
  const currentLines =
    animationState === "primary" ? primaryLines : secondaryLines;

  useEffect(() => {
    setHasMounted(true);

    // Check if user has seen the primary animation
    const hasSeenPrimary = localStorage.getItem(storageKey);

    if (!hasSeenPrimary) {
      // First visit - show primary animation
      setAnimationState("primary");
    } else {
      // Returning visitor - show secondary animation
      setAnimationState("secondary");
    }
  }, [storageKey]);

  useEffect(() => {
    if (!hasMounted) return;

    if (currentIndex < currentLines.length) {
      const timer = setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
      }, lineDelay);
      return () => clearTimeout(timer);
    } else {
      // Animation sequence completed
      if (animationState === "primary") {
        // Save to localStorage that primary animation has been seen
        localStorage.setItem(storageKey, "true");
      }

      // Wait a bit before showing children
      const completeTimer = setTimeout(() => {
        setAnimationState("complete");
      }, 500);

      return () => clearTimeout(completeTimer);
    }
  }, [
    currentIndex,
    hasMounted,
    currentLines.length,
    lineDelay,
    animationState,
    storageKey,
  ]);

  // Reset currentIndex when animation state changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [animationState]);

  // Don't render anything during SSR to avoid hydration mismatch
  if (!hasMounted) {
    return null;
  }

  // Show children when animation is complete
  if (animationState === "complete") {
    return <>{children}</>;
  }

  // #4170a7
  // 806054
  // 4374ab
  // 40281f
  // 5f392a
  // 996d5a

  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center p-8">
      <div className="max-w-5xl w-full">
        <div className="space-y-4 min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {currentIndex < currentLines.length && (
              <motion.div
                key={`${animationState}-${currentIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.5,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="text-black dark:text-white text-lg md:text-2xl lg:text-4xl font-light leading-relaxed text-center"
              >
                {currentLines[currentIndex]}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
