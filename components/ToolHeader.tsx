
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import AnimatedHeading from './ui/AnimatedHeading';

interface ToolHeaderProps {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const ToolHeader: React.FC<ToolHeaderProps> = ({ Icon, title, description }) => {
  return (
    <div className="bg-gray-50 dark:bg-black border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <div className="inline-block p-4 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl mb-4">
                <Icon className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
            </div>
            <AnimatedHeading 
              tag="h1"
              text={title}
              className="text-4xl font-bold font-display tracking-tight text-gray-900 dark:text-white sm:text-5xl"
            />
            <AnimatedHeading
              tag="p"
              text={description}
              className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400"
              delay={0.5}
              stagger={0.01}
            />
        </div>
    </div>
  );
};

export default ToolHeader;
