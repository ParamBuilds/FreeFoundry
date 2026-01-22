
import React from 'react';

interface SerpPreviewProps {
  title: string;
  description: string;
  url: string;
}

const SerpPreview: React.FC<SerpPreviewProps> = ({ title, description, url }) => {
  const displayUrl = url ? url.replace(/^https?:\/\//, '').split('/')[0] : 'www.example.com';

  return (
    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
      <p className="text-sm text-gray-800 dark:text-gray-200 truncate">{displayUrl}</p>
      <h3 className="text-blue-800 dark:text-blue-500 text-xl truncate hover:underline">
        {title || "Your Meta Title Will Appear Here"}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        {description || "Your meta description will appear here. Aim for around 155-160 characters for optimal display on most devices."}
      </p>
    </div>
  );
};

export default SerpPreview;
