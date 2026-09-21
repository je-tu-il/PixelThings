import React from 'react';
import { Play, Shield, Cpu, Mic, Box, ExternalLink } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { Venture } from '../../types/content';
import { sounds } from '../../utils/soundEffects';

interface VenturesSectionProps {
  onOpenVideo: (videoSrc: string, title: string) => void;
}

export const VenturesSection: React.FC<VenturesSectionProps> = ({ onOpenVideo }) => {
  const { content } = useContent();

  const getVentureIcon = (id: string) => {
    switch (id) {
      case 'voxelprint':
        return <Box className="text-sky-400" size={20} />;
      case 'voxelshield':
        return <Shield className="text-blue-400" size={20} />;
      case 'voxelcipher':
        return <Cpu className="text-indigo-400" size={20} />;
      case 'voxelmind':
        return <Mic className="text-amber-400" size={20} />;
      default:
        return <Box className="text-teal-400" size={20} />;
    }
  };

  return (
    <section id="filiales" className="py-20 border-b border-slate-800/80 bg-[#070b16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2">
            ÉCOSYSTÈME DE LA HOLDING
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Quatre Piliers Technologiques Spécialisés
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            Chaque entité de PixelThings dispose de sa propre direction d'ingénierie, de son modèle opérationnel et de ses standards stricts de conformité technique.
          </p>
        </div>

        {/* 2x2 Structured Venture Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.ventures.map((venture: Venture) => (
            <div
              key={venture.id}
              className="rounded-lg border border-slate-800 bg-[#0c111d] p-7 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              {/* Header with Icon, Name, Status & Video Button */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded border border-slate-800 bg-slate-900/90 flex items-center justify-center">
                      {getVentureIcon(venture.id)}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white tracking-tight flex items-center gap-2">
                        {venture.name}
                      </h3>
                      <div className="text-xs text-slate-400 font-mono">
                        {venture.baseline}
                      </div>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-slate-800 bg-slate-900/60 text-slate-300">
                    {venture.status}
                  </span>
                </div>

                {/* Logo display if available */}
                {venture.logo && (
                  <div className="my-4 py-2 px-3 rounded border border-slate-800/60 bg-slate-950/40 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 uppercase">Identité Visuelle</span>
                    <img
                      src={venture.logo}
                      alt={`Logo officiel ${venture.name}`}
                      className="h-8 max-w-[140px] object-contain"
                    />
                  </div>
                )}

                {/* Core Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  {venture.description}
                </p>

                {/* Key Metric Line */}
                <div className="py-2.5 px-3 rounded border border-slate-800/80 bg-slate-900/40 text-xs font-mono text-slate-200 mb-5">
                  <span className="text-teal-400 mr-1.5 font-semibold">•</span>
                  {venture.metric}
                </div>

                {/* Technical Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {venture.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/50 text-slate-300 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions: Video Reveal or Case Study Link */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                {venture.videoReveal ? (
                  <button
                    onClick={() => {
                      sounds.playClick();
                      onOpenVideo(venture.videoReveal!, `${venture.name} — Révélation 3D`);
                    }}
                    className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 font-medium transition-colors"
                  >
                    <Play size={14} className="fill-teal-400" />
                    <span>Révélation 3D Officielle</span>
                  </button>
                ) : (
                  <span className="text-slate-500 font-mono">
                    R&amp;D Intégrée PixelThings
                  </span>
                )}

                <a
                  href="#etudes-de-cas"
                  onClick={() => sounds.playClick()}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-200 font-medium transition-colors"
                >
                  <span>Étude de cas</span>
                  <ExternalLink size={13} />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
