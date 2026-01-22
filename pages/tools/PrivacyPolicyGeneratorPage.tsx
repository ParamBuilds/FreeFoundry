
import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { FileSignature, Download, Copy, FileText } from 'lucide-react';
import PageWrapper from '../../components/ui/PageWrapper';
import ToolHeader from '../../components/ToolHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const PrivacyPolicyGeneratorPage: React.FC = () => {
  const [companyName, setCompanyName] = useState('');
  const [websiteName, setWebsiteName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [gdpr, setGdpr] = useState(false);
  const [ccpa, setCcpa] = useState(false);
  const [copied, setCopied] = useState(false);

  const generatePolicy = () => {
    const cName = companyName || '[Your Company Name]';
    const wName = websiteName || '[Your Website Name]';
    const wUrl = websiteUrl || '[yourwebsite.com]';
    const effectiveDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
    let policyText = `
Privacy Policy for ${wName}
Effective Date: ${effectiveDate}

This Privacy Policy describes how ${cName} ("we", "us", or "our") collects, uses, and discloses your personal information when you visit our website ${wUrl} (the "Service").

1. Information We Collect
We may collect personal information that you provide to us, such as your name, email address, and other contact details when you subscribe to our newsletter or contact us.

2. How We Use Your Information
We use the information we collect to:
- Provide, operate, and maintain our Service
- Improve, personalize, and expand our Service
- Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes
- Send you emails

3. Log Files
${wName} follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.
`;
    if (gdpr) {
        policyText += `
4. GDPR Data Protection Rights
We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:
The right to access – You have the right to request copies of your personal data.
The right to rectification – You have the right to request that we correct any information you believe is inaccurate.
...
`;
    }
     if (ccpa) {
        policyText += `
5. CCPA Privacy Rights (Do Not Sell My Personal Information)
Under the CCPA, among other rights, California consumers have the right to:
Request that a business that collects a consumer's personal data disclose the categories and specific pieces of personal data that a business has collected about consumers.
...
`;
    }

    policyText += `
Contact Us
If you have any questions about this Privacy Policy, you can contact us at: [Your Contact Email]
    `;

    return policyText;
  };

  const policy = generatePolicy();

  const handleCopy = () => {
    navigator.clipboard.writeText(policy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    doc.text(policy, 10, 10, { maxWidth: 180 });
    doc.save('privacy-policy.pdf');
  };

  return (
    <PageWrapper>
      <ToolHeader
        Icon={FileSignature}
        title="Privacy Policy Generator"
        description="Create a professional and customized Privacy Policy and Terms of Service for your website or application in minutes."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-4">Your Details</h2>
            <div className="space-y-4">
              <Input label="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="e.g., My Company LLC" />
              <Input label="Website Name" value={websiteName} onChange={(e) => setWebsiteName(e.target.value)} placeholder="e.g., My Awesome Site" />
              <Input label="Website URL" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} placeholder="https://myawesomesite.com" />
              <div className="flex items-start">
                  <div className="flex items-center h-5">
                      <input id="gdpr" type="checkbox" checked={gdpr} onChange={(e) => setGdpr(e.target.checked)} className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                  </div>
                  <div className="ml-3 text-sm">
                      <label htmlFor="gdpr" className="font-medium text-gray-700 dark:text-gray-300">Include GDPR clauses</label>
                  </div>
              </div>
              <div className="flex items-start">
                  <div className="flex items-center h-5">
                      <input id="ccpa" type="checkbox" checked={ccpa} onChange={(e) => setCcpa(e.target.checked)} className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                  </div>
                  <div className="ml-3 text-sm">
                      <label htmlFor="ccpa" className="font-medium text-gray-700 dark:text-gray-300">Include CCPA clauses</label>
                  </div>
              </div>
            </div>
          </Card>
          <div className="lg:col-span-2">
            <Card>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Live Preview</h2>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={handleCopy}><Copy size={16} className="mr-1"/>{copied ? 'Copied!' : 'Copy'}</Button>
                  <Button size="sm" variant="secondary" onClick={handleDownloadPdf}><Download size={16} className="mr-1"/>PDF</Button>
                </div>
              </div>
              <div className="h-96 overflow-y-auto p-4 border border-gray-200 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900/50">
                <pre className="whitespace-pre-wrap text-sm">{policy}</pre>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default PrivacyPolicyGeneratorPage;
