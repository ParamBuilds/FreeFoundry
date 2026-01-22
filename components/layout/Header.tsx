
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sun, Moon, X, Menu, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { TOOLS } from '../../constants';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      aria-label="Toggle theme"
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={theme}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </motion.div>
      </AnimatePresence>
    </button>
  );
};


const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0, y: -20 }
  };

  const mobileMenuItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <Zap className="h-8 w-8 text-indigo-500" />
              <span className="text-2xl font-bold font-display text-gray-900 dark:text-white">FreeFoundry</span>
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-8">
            {TOOLS.map((tool) => (
              <NavLink
                key={tool.path}
                to={tool.path}
                className={({isActive}) => `font-medium text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 ${isActive ? 'text-indigo-500 dark:text-indigo-400' : ''}`}
              >
                {tool.name}
              </NavLink>
            ))}
             <NavLink
                to="/dashboard"
                className={({isActive}) => `font-medium text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 ${isActive ? 'text-indigo-500 dark:text-indigo-400' : ''}`}
              >
                Dashboard
              </NavLink>
          </div>
          <div className="flex items-center">
            <div className="hidden md:block">
               <ThemeToggle />
            </div>
            <div className="md:hidden flex items-center">
               <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="ml-4 p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {TOOLS.map((tool) => (
                <motion.div variants={mobileMenuItemVariants} key={tool.path}>
                    <NavLink
                    to={tool.path}
                    onClick={() => setIsOpen(false)}
                    className={({isActive}) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                    {tool.name}
                    </NavLink>
                </motion.div>
              ))}
              <motion.div variants={mobileMenuItemVariants}>
                 <NavLink
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className={({isActive}) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                    Dashboard
                    </NavLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
