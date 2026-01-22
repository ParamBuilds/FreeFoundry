
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { Code, FileText, Bot, FileSignature, Link2, Activity } from 'lucide-react';
import PageWrapper from '../components/ui/PageWrapper';
import Card from '../components/ui/Card';
import AnimatedHeading from '../components/ui/AnimatedHeading';

const chartData = [
  { name: 'SEO', usage: 12 },
  { name: 'Resume', usage: 8 },
  { name: 'Policy', usage: 15 },
  { name: 'Invoice', usage: 25 },
  { name: 'Bio Link', usage: 5 },
];

const recentActivity = [
    { tool: 'Invoice Generator', action: 'Created invoice INV-003', time: '2 hours ago', Icon: FileText },
    { tool: 'SEO Generator', action: 'Exported meta tags for homepage', time: '5 hours ago', Icon: Code },
    { tool: 'Link-in-Bio', action: 'Updated profile theme', time: '1 day ago', Icon: Link2 },
    { tool: 'Resume Checker', action: 'Analyzed resume for "Frontend Developer"', time: '2 days ago', Icon: Bot }
]

const DashboardPage: React.FC = () => {
  return (
    <PageWrapper>
      <div className="bg-gray-50 dark:bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <AnimatedHeading 
            tag="h1"
            text="Dashboard"
            className="text-4xl font-bold font-display tracking-tight text-gray-900 dark:text-white sm:text-5xl"
          />
          <AnimatedHeading
            tag="p"
            text="Welcome back! Here's an overview of your activity."
            className="mt-2 text-lg text-gray-600 dark:text-gray-400"
            delay={0.5}
            stagger={0.01}
          />
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card><div className="text-center"><h3 className="text-4xl font-bold">5</h3><p>Bio Links Created</p></div></Card>
            <Card><div className="text-center"><h3 className="text-4xl font-bold">25</h3><p>Invoices Generated</p></div></Card>
            <Card><div className="text-center"><h3 className="text-4xl font-bold">12</h3><p>SEO Tags Generated</p></div></Card>
            <Card><div className="text-center"><h3 className="text-4xl font-bold">8</h3><p>Resumes Analyzed</p></div></Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <AnimatedHeading text="Tool Usage" className="text-2xl font-bold mb-4" />
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128, 128, 128, 0.2)" />
                  <XAxis dataKey="name" tick={{ fill: 'currentColor' }} />
                  <YAxis tick={{ fill: 'currentColor' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(31, 41, 55, 0.8)',
                      borderColor: '#4B5563',
                      color: '#F9FAFB',
                      borderRadius: '0.5rem'
                    }}
                    cursor={{fill: 'rgba(128, 128, 128, 0.1)'}}
                  />
                  <Bar dataKey="usage" fill="rgb(99 102 241)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
           <Card>
                <AnimatedHeading text="Recent Activity" className="text-2xl font-bold mb-4 flex items-center" />
                <ul className="space-y-4">
                    {recentActivity.map((activity, i) => (
                        <motion.li 
                            key={i}
                            className="flex items-start"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full mr-4 mt-1">
                                <activity.Icon size={20} className="text-gray-500"/>
                            </div>
                            <div>
                                <p className="font-semibold">{activity.action}</p>
                                <p className="text-sm text-gray-500">{activity.time}</p>
                            </div>
                        </motion.li>
                    ))}
                </ul>
           </Card>
        </div>
      </div>
    </PageWrapper>
  );
};

export default DashboardPage;
