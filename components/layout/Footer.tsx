
import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Coffee } from 'lucide-react';
import { TOOLS } from '../../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <Zap className="h-8 w-8 text-indigo-500" />
              <span className="text-2xl font-bold font-display text-gray-900 dark:text-white">FreeFoundry</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-base">
              Five powerful tools. One free platform. Build, optimize, and grow — without paying for tools.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Tools</h3>
                <ul className="mt-4 space-y-4">
                  {TOOLS.slice(0, 3).map((tool) => (
                    <li key={tool.name}>
                      <Link to={tool.path} className="text-base text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">&nbsp;</h3>
                <ul className="mt-4 space-y-4">
                  {TOOLS.slice(3).map((tool) => (
                    <li key={tool.name}>
                      <Link to={tool.path} className="text-base text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link to="/privacy-policy-generator" className="text-base text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy-policy-generator" className="text-base text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                      Terms
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Support Us</h3>
                <ul className="mt-4 space-y-4">
                    <li>
                        <a 
                            href="https://www.buymeacoffee.com/yourusername" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="inline-flex items-center text-base text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white group"
                        >
                            <Coffee className="h-5 w-5 mr-2 text-yellow-600 group-hover:scale-110 transition-transform" />
                            <span>Buy us a coffee (₹149)</span>
                        </a>
                    </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 dark:border-gray-700 pt-8">
          <p className="text-base text-gray-400 xl:text-center">&copy; {new Date().getFullYear()} FreeFoundry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
