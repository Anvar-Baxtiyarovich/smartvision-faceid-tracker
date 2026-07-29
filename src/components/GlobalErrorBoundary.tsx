import React from 'react';
import { useRouteError, isRouteErrorResponse } from 'react-router-dom';

export default function GlobalErrorBoundary() {
  const error = useRouteError();
  console.error("Global Error Caught:", error);

  let errorMessage = "Kutilmagan xatolik yuz berdi.";
  if (isRouteErrorResponse(error)) {
    errorMessage = `${error.status} - ${error.statusText}`;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-4">
      <div className="bg-slate-900 border border-red-500/30 p-8 rounded-xl max-w-lg w-full text-center shadow-2xl shadow-red-500/10">
        <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Tizimda Xatolik!</h1>
        <p className="text-slate-400 mb-6 font-mono text-sm break-words bg-slate-950 p-3 rounded-lg border border-slate-800">
          {errorMessage}
        </p>
        <button 
          onClick={() => window.location.href = '/'}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors w-full"
        >
          Bosh sahifaga qaytish
        </button>
      </div>
    </div>
  );
}
