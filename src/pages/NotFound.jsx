import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ShieldAlert } from 'lucide-react';
import PageTransition from '../components/shared/PageTransition';

const NotFound = () => {
  return (
    <PageTransition>
      <div className="font-sans text-slate-800 bg-[#f5f7fa] min-h-[75vh] flex flex-col items-center justify-center p-6 text-center mt-[116px]">
        <ShieldAlert className="w-16 h-16 text-amber-500 mb-4 animate-pulse" />
        <h1 className="text-3xl sm:text-4xl font-black text-[#1a3a5c] tracking-tight">404 — Page Not Found</h1>
        <p className="text-xs text-slate-500 mt-2 max-w-sm leading-relaxed font-semibold">
          The power solutions resource or subsection you are attempting to view does not exist or has been relocated.
        </p>
        <Link
          to="/"
          className="bg-[#E31E24] hover:bg-[#B81D24] text-white text-xs font-bold px-6 py-3 rounded-full shadow-md mt-8 flex items-center gap-1.5 transition-colors border-0"
        >
          <Home className="w-4 h-4 text-white" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </PageTransition>
  );
};

export default NotFound;


