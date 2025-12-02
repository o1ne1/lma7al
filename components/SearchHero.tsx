import React, { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MAKES, MODELS } from '../constants';

const SearchHero = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    const params = new URLSearchParams();
    params.set('q', query);
    if (make) params.set('make', make);
    if (model) params.set('model', model);
    
    navigate(`/results?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 text-brand-black">
          Find the <span className="text-brand-cyan">perfect part</span> at the best price.
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Comparing 6+ top Moroccan auto-parts stores instantly.
        </p>

        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Main Query Input */}
            <div className="md:col-span-12">
               <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Part Name</label>
               <div className="relative">
                 <Search className="absolute left-4 top-3.5 text-gray-400 h-5 w-5" />
                 <input 
                    type="text"
                    placeholder="e.g., Brake Pads, Oil Filter, Alternator..."
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all text-lg text-brand-black"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    required
                 />
               </div>
            </div>

            {/* Make Select */}
            <div className="md:col-span-5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Make</label>
              <select 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all appearance-none text-brand-black"
                value={make}
                onChange={(e) => { setMake(e.target.value); setModel(''); }}
              >
                <option value="" className="text-gray-500">Select Make</option>
                {MAKES.map(m => <option key={m} value={m} className="text-brand-black">{m}</option>)}
              </select>
            </div>

            {/* Model Select */}
            <div className="md:col-span-5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Model</label>
              <select 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all appearance-none disabled:bg-gray-100 disabled:text-gray-400 text-brand-black"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={!make}
              >
                <option value="" className="text-gray-500">Select Model</option>
                {make && MODELS[make]?.map(m => <option key={m} value={m} className="text-brand-black">{m}</option>)}
              </select>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 flex items-end">
              <button 
                type="submit"
                className="w-full h-[50px] bg-brand-cyan hover:bg-cyan-400 text-brand-black font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center group"
              >
                <ChevronRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </form>
        
        {/* Quick Suggestions */}
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <span className="text-xs text-gray-400 py-1">Popular:</span>
            {['Peugeot 208 Brake Pads', 'Dacia Logan Oil Filter', 'Golf 7 Shock Absorber'].map(s => (
                <button 
                    key={s} 
                    onClick={() => {
                        setQuery(s.split(' ').slice(2).join(' ')); 
                        setMake(s.split(' ')[0]); 
                        // Simplified logic for demo
                        setModel(s.split(' ')[1]); 
                    }}
                    className="text-xs bg-gray-100 hover:bg-brand-light text-brand-black hover:text-brand-cyan px-3 py-1 rounded-full transition-colors border border-transparent hover:border-brand-cyan/20"
                >
                    {s}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default SearchHero;