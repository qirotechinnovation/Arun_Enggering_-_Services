import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="w-full bg-slate-100 border-y border-slate-200 py-3.5 px-4 md:px-8 text-xs font-semibold text-slate-500 relative z-10">
      <div className="max-w-[1920px] mx-auto flex items-center gap-2 flex-wrap">
        <Link to="/" className="hover:text-primary-600 flex items-center gap-1 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              {isLast ? (
                <span className="text-primary-850 font-bold max-w-[200px] sm:max-w-none truncate">{item.label}</span>
              ) : (
                <Link to={item.path} className="hover:text-primary-600 transition-colors">
                  {item.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};

export default Breadcrumb;
