
import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface ClickSparkProps {
  x: number;
  y: number;
  onAnimationComplete: () => void;
}

const ClickSpark: React.FC<ClickSparkProps> = ({ x, y, onAnimationComplete }) => {
  return (
    <motion.div
      style={{
        position: 'fixed',
        left: x,
        top: y,
        pointerEvents: 'none',
        transform: 'translate(-50%, -50%)',
        zIndex: 9999,
      }}
      initial={{ scale: 0, opacity: 1, y: 0 }}
      animate={{ scale: [0.5, 1.2, 0], y: [0, -20, -40], opacity: [1, 1, 0], rotate: [0, 20, -20, 0] }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onAnimationComplete={onAnimationComplete}
    >
      <Zap size={32} className="text-yellow-400 dark:text-yellow-300" fill="currentColor" />
    </motion.div>
  );
};

export default ClickSpark;
