
import { Code, FileText, Bot, FileSignature, Link2 } from 'lucide-react';
import type { Tool } from './types';

export const TOOLS: Tool[] = [
  {
    name: 'SEO Meta Generator',
    description: 'Generate SEO-friendly meta tags to improve your search rankings.',
    path: '/seo-meta-generator',
    Icon: Code,
  },
  {
    name: 'Resume ATS Checker',
    description: 'Analyze your resume for ATS compatibility and keyword optimization.',
    path: '/resume-ats-checker',
    Icon: Bot,
  },
  {
    name: 'Privacy Policy Generator',
    description: 'Create professional Privacy Policy and ToS for your website or app.',
    path: '/privacy-policy-generator',
    Icon: FileSignature,
  },
  {
    name: 'Invoice Generator',
    description: 'Design and download professional invoices in seconds.',
    path: '/invoice-generator',
    Icon: FileText,
  },
  {
    name: 'Link-in-Bio Builder',
    description: 'Create a beautiful and effective link-in-bio page for your brand.',
    path: '/link-in-bio-builder',
    Icon: Link2,
  },
];
