
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';

const faqs = [
  {
    question: "Is FreeFoundry really free?",
    answer: "Yes, 100%. All tools on our platform are completely free to use without any limitations or hidden costs. We are committed to providing accessible tools for everyone and operate on an open-source model."
  },
  {
    question: "Do I need to create an account?",
    answer: "For most tools, you can use them as a guest. However, creating a free account allows you to save your work, access history, and use features like the Link-in-Bio builder that require user-specific data."
  },
  {
    question: "What is the tech stack?",
    answer: "Our frontend is built with React and Tailwind CSS, with animations powered by Framer Motion. The backend relies on Supabase for its database and authentication, all within their generous free tier."
  },
  {
    question: "Can I host this myself?",
    answer: "Absolutely. The entire project is open-source. You can find the code on our GitHub and follow the deployment guide to host it on free platforms like Vercel, Netlify, or Cloudflare Pages."
  }
];

const AccordionItem: React.FC<{
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 py-6">
      <dt>
        <button onClick={onClick} className="flex w-full items-start justify-between text-left text-gray-400">
          <span className="text-base font-semibold leading-7 text-gray-900 dark:text-white">{question}</span>
          <span className="ml-6 flex h-7 items-center">
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="h-6 w-6" />
            </motion.div>
          </span>
        </button>
      </dt>
      <AnimatePresence>
        {isOpen && (
          <motion.dd
            className="mt-2 pr-12 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <p className="text-base leading-7 text-gray-600 dark:text-gray-400">{answer}</p>
          </motion.dd>
        )}
      </AnimatePresence>
    </div>
  );
};


const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (
    <section className="bg-white dark:bg-gray-900 py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <AnimatedHeading 
            text="Frequently Asked Questions"
            className="text-3xl font-bold font-display tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          />
        </div>
        <div className="mx-auto mt-16 max-w-2xl">
          <dl className="space-y-6">
            {faqs.map((faq, index) => (
                <AccordionItem 
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openIndex === index}
                    onClick={() => handleClick(index)}
                />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Faq;
