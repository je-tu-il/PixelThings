import React from 'react';
import { Home, ArrowLeft } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface NotFoundPageProps {
  onBackHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onBackHome }) => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-24 bg-[#060911]">
      <div className="max-w-md w-full text-center space-y-6">
        
        {/* Breadcrumb / Fil d'Ariane */}
        <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-500">
          <button onClick={onBackHome} className="hover:text-teal-400 transition-colors">
            PixelThings
          </button>
          <span>/</span>
          <span className="text-slate-300">Erreur 404</span>
        </div>

        <div className="space-y-2">
          <div className="font-mono text-6xl font-bold text-teal-400">
            404
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            Voxel Non Trouvé
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            La ressource ou le segment d'architecture demandé n'existe pas ou a été déplacé dans un autre cluster de l'écosystème PixelThings.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={() => {
              sounds.playClick();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <Home size={14} />
            <span>Retour à l'Accueil</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              window.history.back();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-slate-700 bg-slate-900 text-slate-300 text-xs font-semibold uppercase tracking-wider hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Page Précédente</span>
          </button>
        </div>

        <div className="pt-6 border-t border-slate-800/80 text-[11px] font-mono text-slate-600">
          NODE // PIXELTHINGS ERROR ROUTER
        </div>

      </div>
    </div>
  );
};
