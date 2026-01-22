
import React from 'react';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/ui/PageWrapper';
import Button from '../components/ui/Button';
import AnimatedHeading from '../components/ui/AnimatedHeading';

const NotFoundPage: React.FC = () => {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <AnimatedHeading 
          tag="h1"
          text="404"
          className="text-6xl font-extrabold text-indigo-600 dark:text-indigo-400"
          stagger={0.1}
        />
        <AnimatedHeading
          tag="h2"
          text="Page Not Found"
          className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          delay={0.4}
        />
        <AnimatedHeading
          tag="p"
          text="Sorry, we couldn’t find the page you’re looking for."
          className="mt-4 text-lg text-gray-600 dark:text-gray-400"
          delay={0.8}
          stagger={0.01}
        />
        <Link to="/" className="mt-8">
          <Button size="lg">Go back home</Button>
        </Link>
      </div>
    </PageWrapper>
  );
};

export default NotFoundPage;
