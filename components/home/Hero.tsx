import React from 'react';
// Fix: Import Variants type from framer-motion
import { motion, Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const AnimatedTextCharacter = ({ text }: { text: string }) => {
  const letters = Array.from(text);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
    }),
  };

  // Fix: Explicitly type 'child' as Variants to ensure correct transition types.
  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className="text-center font-display text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl md:text-7xl"
      variants={container}
      initial="hidden"
      animate="visible"
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
    >
      {letters.map((letter, index) => (
        <motion.span variants={child} key={index}>
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.h1>
  );
};

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gray-50 dark:bg-black pt-16 sm:pt-24 lg:pt-32 pb-16 sm:pb-24 lg:pb-32">
      <div className="absolute inset-0 bg-grid-gray-200/[0.5] dark:bg-grid-gray-700/[0.2] [mask-image:linear-gradient(to_bottom,white_50%,transparent_100%)]"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
            <AnimatedTextCharacter text="Five Powerful Tools. One Free Platform." />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300 sm:text-xl"
          >
            Build, optimize, and grow — without paying for tools. Get access to a suite of essential micro-SaaS applications, completely free.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.8 }}
            className="mt-10 flex justify-center gap-x-6"
          >
            <Link to="/dashboard">
              <Button size="lg">Get Started for Free</Button>
            </Link>
            <Link to="/#tools">
              <Button size="lg" variant="outline">
                Explore Tools
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;