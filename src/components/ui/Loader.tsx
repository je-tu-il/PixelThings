import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060911] text-white">
      <div className="relative flex flex-col items-center space-y-4">
        
        {/* Geometric Voxel spinner */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-2 border-teal-500/20 rounded"></div>
          <div className="absolute inset-0 border-2 border-teal-400 border-t-transparent rounded animate-spin"></div>
          <div className="absolute inset-3 bg-teal-400/20 rounded-sm animate-pulse"></div>
        </div>

        <div className="flex flex-col items-center">
          <span className="font-display font-bold tracking-tight text-lg text-white">
            PIXEL<span className="text-teal-400">THINGS</span>
          </span>
          <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mt-1">
            INITIALISATION DU MOTEUR 3D &amp; ARCHITECTURE
          </span>
        </div>

      </div>
    </div>
  );
};
