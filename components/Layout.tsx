import React, { PropsWithChildren } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Search, Menu, ShieldCheck } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-brand-black text-white border-b border-brand-grey sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-brand-cyan p-1.5 rounded-lg group-hover:bg-cyan-400 transition-colors">
              <Car className="h-6 w-6 text-brand-black" />
            </div>
            <span className="font-bold text-xl tracking-tight">TOMOBILTY</span>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="hover:text-brand-cyan px-3 py-2 rounded-md text-sm font-medium transition-colors">Search</Link>
              <Link to="/admin" className="hover:text-brand-cyan px-3 py-2 rounded-md text-sm font-medium transition-colors">Admin</Link>
            </div>
          </div>
          
          <div className="md:hidden">
            <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-grey focus:outline-none">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-brand-black text-gray-400 py-12 border-t border-brand-grey">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-white text-lg font-bold mb-4">TOMOBILTY</h3>
        <p className="text-sm">The smartest way to find car parts in Morocco. We aggregate, analyze, and rank offers to save you money.</p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Sources</h4>
        <ul className="space-y-2 text-sm">
          <li>Mister Auto.ma</li>
          <li>Cartec.ma</li>
          <li>CentralAuto.ma</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Legal</h4>
        <ul className="space-y-2 text-sm">
          <li>Privacy Policy</li>
          <li>Terms of Service</li>
          <li>Transparency Score</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Contact</h4>
        <p className="text-sm">contact@tomobilty.ma</p>
        <div className="mt-4 flex space-x-2">
            <ShieldCheck className="h-5 w-5 text-brand-cyan" />
            <span className="text-xs text-brand-cyan">Verified Data</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function Layout({ children }: PropsWithChildren) {
  const location = useLocation();
  const isSearchPage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-brand-light">
      {!isSearchPage && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}