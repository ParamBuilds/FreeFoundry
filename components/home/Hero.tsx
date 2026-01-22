
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import AnimatedHeading from '../ui/AnimatedHeading';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gray-50 dark:bg-black pt-16 sm:pt-24 lg:pt-32 pb-16 sm:pb-24 lg:pb-32">
      <div className="absolute inset-0 bg-grid-gray-200/[0.5] dark:bg-grid-gray-700/[0.2] [mask-image:linear-gradient(to_bottom,white_50%,transparent_100%)]"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
            <div className="font-display text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl md:text-7xl">
              <AnimatedHeading tag="h1" text="Five Powerful Tools." />
              <AnimatedHeading tag="h1" text="One Free Platform." delay={0.7} />
            </div>
          <AnimatedHeading 
            tag="p"
            text="Build, optimize, and grow — without paying for tools. Get access to a suite of essential micro-SaaS applications, completely free."
            className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300 sm:text-xl"
            delay={1.5}
            stagger={0.01}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2.1 }}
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
