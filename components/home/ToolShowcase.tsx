
import React from 'react';
import { Link } from 'react-router-dom';
// Fix: Import Variants type from framer-motion
import { motion, Variants } from 'framer-motion';
import { TOOLS } from '../../constants';
import Card from '../ui/Card';
import AnimatedHeading from '../ui/AnimatedHeading';

const ToolShowcase: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Fix: Explicitly type itemVariants to ensure correct transition types.
  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section id="tools" className="py-20 sm:py-32 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedHeading 
            text="Everything you need to get ahead."
            className="text-3xl font-bold font-display tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          />
          <AnimatedHeading
            tag="p"
            text="From SEO to legal docs, we've got you covered. All tools are 100% free and open-source."
            className="mt-4 text-lg text-gray-600 dark:text-gray-400"
            delay={0.5}
            stagger={0.01}
          />
        </div>
        <motion.div
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {TOOLS.map((tool) => (
            <motion.div key={tool.name} variants={itemVariants}>
              <Link to={tool.path}>
                <Card className="h-full group hover:border-indigo-500 transition-colors duration-300">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg">
                      <tool.Icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{tool.name}</h3>
                  </div>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">{tool.description}</p>
                   <div className="mt-4 text-sm font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform duration-300">
                        Use Tool &rarr;
                    </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ToolShowcase;
