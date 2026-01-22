
import React, { useState, useCallback, useEffect } from 'react';
import ClickSpark from './ClickSpark';

interface Spark {
  id: number;
  x: number;
  y: number;
}

const GlobalEffects: React.FC = () => {
  const [sparks, setSparks] = useState<Spark[]>([]);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    const newSpark: Spark = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setSparks(currentSparks => [...currentSparks, newSpark]);
  }, []);

  useEffect(() => {
    window.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [handleMouseDown]);

  const handleAnimationComplete = (id: number) => {
    setSparks(currentSparks => currentSparks.filter(spark => spark.id !== id));
  };

  return (
    <>
      {sparks.map(spark => (
        <ClickSpark
          key={spark.id}
          x={spark.x}
          y={spark.y}
          onAnimationComplete={() => handleAnimationComplete(spark.id)}
        />
      ))}
    </>
  );
};

export default GlobalEffects;
