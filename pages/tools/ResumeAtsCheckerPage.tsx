
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Upload, FileText, CheckCircle, XCircle } from 'lucide-react';
import PageWrapper from '../../components/ui/PageWrapper';
import ToolHeader from '../../components/ToolHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

interface AnalysisResult {
  score: number;
  keywords: {
    found: string[];
    missing: string[];
  };
  sections: {
    name: string;
    found: boolean;
  };
}

const ResumeAtsCheckerPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setResult(null);
      setError('');
    }
  };

  const handleAnalyze = () => {
    if (!file || !jobDescription) {
      setError('Please upload a resume and paste a job description.');
      return;
    }
    setError('');
    setAnalyzing(true);
    setResult(null);
    
    // Simulate analysis
    setTimeout(() => {
      // In a real app, you would use a library like pdf-lib/mammoth.js to extract text
      // and then perform NLP analysis. Here we just mock the results.
      const mockScore = Math.floor(Math.random() * 31) + 65; // 65-95%
      const mockKeywords = {
        found: ['React', 'TypeScript', 'Tailwind CSS', 'Project Management'],
        missing: ['Node.js', 'GraphQL', 'CI/CD'],
      };
      const mockSections = {
        name: 'Essential Sections',
        found: Math.random() > 0.2, // 80% chance of being found
      };

      setResult({
        score: mockScore,
        keywords: mockKeywords,
        sections: mockSections,
      });
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <PageWrapper>
      <ToolHeader
        Icon={Bot}
        title="Resume ATS Analyzer"
        description="Check your resume against a job description to improve your chances of passing through Applicant Tracking Systems (ATS)."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">1. Upload Your Resume</h3>
                <div className="flex items-center justify-center w-full">
                  <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-10 h-10 mb-3 text-gray-400" />
                      {file ? (
                        <p className="font-semibold text-indigo-600">{file.name}</p>
                      ) : (
                        <>
                          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">PDF or DOCX (MAX. 5MB)</p>
                        </>
                      )}
                    </div>
                    <input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.docx" />
                  </label>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">2. Paste Job Description</h3>
                <textarea
                  className="w-full h-48 p-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description here..."
                />
              </div>
            </div>
            <div className="mt-6 text-center">
              <Button onClick={handleAnalyze} disabled={analyzing || !file || !jobDescription} size="lg">
                {analyzing ? 'Analyzing...' : 'Analyze Resume'}
              </Button>
              {error && <p className="text-red-500 mt-2">{error}</p>}
            </div>
          </Card>
          
          {analyzing && <div className="text-center mt-8">Analyzing your resume...</div>}

          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="mt-8">
                <h2 className="text-2xl font-bold mb-4 text-center">Analysis Report</h2>
                <div className="text-center mb-6">
                  <p className="text-lg">Your ATS Compatibility Score</p>
                  <p className="text-7xl font-bold text-indigo-600">{result.score}%</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-3">Keyword Match</h3>
                    <p className="text-sm text-gray-500 mb-2">Keywords found in your resume that match the job description.</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {result.keywords.found.map(k => <span key={k} className="bg-green-100 text-green-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-300">{k}</span>)}
                    </div>
                     <p className="text-sm text-gray-500 mb-2">Keywords from the job description missing in your resume.</p>
                    <div className="flex flex-wrap gap-2">
                      {result.keywords.missing.map(k => <span key={k} className="bg-red-100 text-red-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">{k}</span>)}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Section Validation</h3>
                     <div className={`flex items-center ${result.sections.found ? 'text-green-600' : 'text-red-600'}`}>
                      {result.sections.found ? <CheckCircle className="mr-2" /> : <XCircle className="mr-2" />}
                      <span>{result.sections.name}</span>
                    </div>
                    {!result.sections.found && <p className="text-sm text-red-500 mt-2">Could not detect standard resume sections. Ensure you have clear headings like 'Experience', 'Education', 'Skills'.</p>}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

        </div>
      </div>
    </PageWrapper>
  );
};

export default ResumeAtsCheckerPage;
