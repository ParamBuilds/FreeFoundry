
import React from 'react';
import { motion, Variants } from 'framer-motion';

interface AnimatedHeadingProps {
  text: string;
  // Fix: Use React.JSX.IntrinsicElements to specify the type for the tag prop, resolving the "Cannot find namespace 'JSX'" error.
  tag?: keyof React.JSX.IntrinsicElements;
  className?: string;
  delay?: number;
  stagger?: number;
}

const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  text,
  tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.025,
}) => {
  const letters = Array.from(text);
  const MotionTag = motion[tag];

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      rotateZ: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      rotateZ: 10,
      filter: 'blur(8px)',
    },
  };

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block cursor-pointer"
          whileHover={{
            color: 'rgb(99 102 241)',
            y: -3,
            transition: { type: 'spring', stiffness: 400, damping: 10 },
          }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </MotionTag>
  );
};

export default AnimatedHeading;
