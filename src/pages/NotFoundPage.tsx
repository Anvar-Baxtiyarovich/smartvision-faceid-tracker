import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-slate-50">
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center shadow-2xl">
        <ShieldAlert className="h-24 w-24 text-rose-500" />
        <h1 className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-6xl font-black text-transparent">
          404
        </h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Sector Not Found</h2>
          <p className="text-slate-400">
            The surveillance sector you are looking for does not exist or access is restricted.
          </p>
        </div>
        <Link
          to="/live"
          className="mt-4 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-500"
        >
          Return to Live Feed
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
