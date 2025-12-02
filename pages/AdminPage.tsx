import React, { useEffect, useState } from 'react';
import { getScraperStatus, runScraper } from '../services/mockApi';
import { Play, RefreshCw, AlertTriangle, CheckCircle, Database, Server } from 'lucide-react';

interface ScraperStatus {
  domain: string;
  status: string;
  lastRun: string;
  items: number;
}

const AdminPage = () => {
  const [statuses, setStatuses] = useState<ScraperStatus[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getScraperStatus().then(setStatuses);
  }, []);

  const handleRunScrape = async (index: number) => {
    const newStatuses = [...statuses];
    newStatuses[index].status = 'running';
    setStatuses(newStatuses);
    
    await runScraper(index);
    
    newStatuses[index].status = 'idle';
    newStatuses[index].lastRun = new Date().toISOString();
    newStatuses[index].items += Math.floor(Math.random() * 50);
    setStatuses([...newStatuses]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-brand-black mb-8 flex items-center">
        <Server className="mr-3 text-brand-cyan" /> Admin & Scraper Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Total Canonical Products</h3>
            <div className="text-3xl font-bold text-gray-900 flex items-center">
                <Database className="w-6 h-6 mr-2 text-gray-400" /> 12,403
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Pending Merges</h3>
            <div className="text-3xl font-bold text-gray-900 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-2 text-brand-coral" /> 14
            </div>
            <button className="text-sm text-brand-cyan font-medium mt-2 hover:underline">Review Queue</button>
        </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">System Health</h3>
            <div className="text-3xl font-bold text-green-500 flex items-center">
                <CheckCircle className="w-6 h-6 mr-2" /> 99.9%
            </div>
            <div className="text-xs text-gray-400 mt-1">Redis: Connected | DB: Connected</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-700">Seed Domain Scrapers</h3>
            <button className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded transition-colors" onClick={() => getScraperStatus().then(setStatuses)}>
                <RefreshCw className="w-4 h-4" />
            </button>
        </div>
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Domain</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Run</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items Indexed</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {statuses.map((s, idx) => (
                    <tr key={s.domain}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {s.domain}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${s.status === 'running' ? 'bg-yellow-100 text-yellow-800 animate-pulse' : 'bg-green-100 text-green-800'}`}>
                                {s.status}
                            </span>
                        </td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(s.lastRun).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {s.items.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button 
                                onClick={() => handleRunScrape(idx)}
                                disabled={s.status === 'running'}
                                className="text-brand-cyan hover:text-cyan-700 disabled:text-gray-300 flex items-center justify-end w-full"
                            >
                                <Play className="w-4 h-4 mr-1" /> Run
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;