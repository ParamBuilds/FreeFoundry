
import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Zap, Code2, Users } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';

const features = [
  {
    name: 'Completely Free',
    description: 'No hidden fees, no freemium models. All tools are 100% free, forever. Built on an open-source stack.',
    icon: Lock,
  },
  {
    name: 'Production Grade',
    description: 'Our tools aren\'t demos. They are robust, production-ready applications designed for real-world use cases.',
    icon: Zap,
  },
  {
    name: 'Developer Friendly',
    description: 'Built with modern tech like React, Tailwind, and Supabase. Easy to self-host and contribute to.',
    icon: Code2,
  },
  {
    name: 'For Everyone',
    description: 'Whether you\'re a founder, freelancer, or creator, our tools are designed to help you succeed.',
    icon: Users,
  },
];

const WhyFreeFoundry: React.FC = () => {
  return (
    <section className="bg-gray-50 dark:bg-black py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedHeading 
            tag="p"
            text="Why Choose Us"
            className="text-base font-semibold leading-7 text-indigo-600 dark:text-indigo-400"
          />
          <AnimatedHeading
            text="A better workflow, for free"
            className="mt-2 text-3xl font-bold font-display tracking-tight text-gray-900 dark:text-white sm:text-4xl"
            delay={0.2}
          />
          <AnimatedHeading
            tag="p"
            text="We believe essential tools should be accessible to everyone. That's why we've built a suite of high-quality applications on a 100% free and open-source stack."
            className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400"
            delay={0.6}
            stagger={0.01}
          />
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                className="flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                  <feature.icon className="h-5 w-5 flex-none text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default WhyFreeFoundry;
