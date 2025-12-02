import React from 'react';
import SearchHero from '../components/SearchHero';
import { BarChart2, DollarSign, Search as SearchIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const SearchPage = () => {
  return (
    <div className="bg-brand-black min-h-screen flex flex-col relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cyan/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>

      {/* Navbar Overlay for Home */}
      <nav className="relative z-10 w-full p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
            <div className="bg-brand-cyan p-1.5 rounded-lg">
                 <svg className="h-6 w-6 text-brand-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M2 12h12"/></svg>
            </div>
            <span className="font-bold text-xl text-white tracking-tight">TOMOBILTY</span>
        </div>
        <Link to="/admin" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Admin Login</Link>
      </nav>

      <div className="flex-grow flex items-center justify-center relative z-10 px-4">
        <div className="w-full">
            <SearchHero />
            
            {/* Features Grid */}
            <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mx-auto mb-4 border border-gray-700 text-brand-cyan">
                        <SearchIcon className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Aggregate</h3>
                    <p className="text-gray-500 text-sm">We scan 6 major Moroccan car parts sites instantly so you don't have to tab-switch.</p>
                </div>
                <div className="text-center">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mx-auto mb-4 border border-gray-700 text-brand-yellow">
                        <BarChart2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Rank by Value</h3>
                    <p className="text-gray-500 text-sm">Our "Value Score" algorithm balances price against quality, warranty, and brand rep.</p>
                </div>
                <div className="text-center">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mx-auto mb-4 border border-gray-700 text-brand-coral">
                        <DollarSign className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Save Money</h3>
                    <p className="text-gray-500 text-sm">Find the absolute lowest price (MAD) for the exact canonical part you need.</p>
                </div>
            </div>
        </div>
      </div>
      
      <div className="text-center py-6 relative z-10">
          <p className="text-gray-600 text-xs">© 2024 Tomobilty. Built for Moroccan Mechanics & Drivers.</p>
      </div>
    </div>
  );
};

export default SearchPage;