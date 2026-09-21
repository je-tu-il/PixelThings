import React from 'react';
import { Smartphone, Sparkles, Terminal, Layers, ArrowUpRight } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { sounds } from '../../utils/soundEffects';

export const PixelForgeSection: React.FC = () => {
  const { content } = useContent();
  const forge = content.forge;
  const nousdeux = forge.apps.find((a) => a.id === 'nousdeux');
  const otherApps = forge.apps.filter((a) => a.id !== 'nousdeux');

  return (
    <section id="pixelforge" className="py-20 border-b border-slate-800/80 bg-[#060a14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
            <Sparkles size={14} />
            <span>STUDIO LOGICIEL ACCÉLÉRÉ PAR IA</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            {forge.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            {forge.description}
          </p>
        </div>

        {/* Flagship App Highlight: NOUSDEUX */}
        {nousdeux && (
          <div className="rounded-lg border border-slate-800 bg-[#0c1220] p-8 lg:p-10 mb-10 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: NousDeux Presentation */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center gap-3">
                  {nousdeux.icon ? (
                    <img
                      src={nousdeux.icon}
                      alt="Icône NousDeux"
                      className="w-14 h-14 rounded-md object-cover border border-slate-700 shadow-sm"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-md bg-emerald-900/40 border border-emerald-700/50 flex items-center justify-center text-emerald-300">
                      <Smartphone size={26} />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                        {nousdeux.name}
                      </h3>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-emerald-800/60 bg-emerald-950/40 text-emerald-300">
                        {nousdeux.status}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-emerald-400/90 mt-0.5">
                      {nousdeux.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {nousdeux.description}
                </p>

                {/* Key Metrics Pill */}
                <div className="py-2.5 px-3.5 rounded border border-slate-800 bg-slate-900/70 text-xs font-mono text-slate-200">
                  <span className="text-emerald-400 font-semibold mr-1.5">•</span>
                  {nousdeux.metrics}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-mono text-slate-400 mr-2">Stack :</span>
                  {nousdeux.stack.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/60 text-slate-200 border border-slate-700/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Architectural Highlights */}
              <div className="lg:col-span-4 rounded-md border border-slate-800 bg-slate-950/60 p-6 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">
                  Atouts Techniques &amp; Conception IA
                </div>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <Layers size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">12 Thématiques Développées</strong>
                      Amour, Intime, Défi, Rêve, Quotidien, Débat — générées et affinées avec nos pipelines IA.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Smartphone size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">React Native &amp; Expo</strong>
                      Codebase unique ultra-légère, mode déconnecté et synchronisation temps réel asynchrone.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Terminal size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Système de Gamification</strong>
                      Gestion des séries quotidiennes (streaks) et portefeuille de récompenses (pétales).
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#contact"
                    onClick={() => sounds.playClick()}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded text-xs font-semibold uppercase tracking-wider bg-emerald-700 hover:bg-emerald-600 text-white transition-colors"
                  >
                    <span>Partenariat ou Déploiement</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Secondary Internal Tools engineered with AI */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherApps.map((tool) => (
            <div
              key={tool.id}
              className="rounded-lg border border-slate-800 bg-[#0c111d] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="font-display font-bold text-lg text-white tracking-tight">
                      {tool.name}
                    </h4>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      {tool.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-slate-800 bg-slate-900/60 text-slate-300 shrink-0">
                    {tool.status}
                  </span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {tool.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {tool.stack.map((item, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
