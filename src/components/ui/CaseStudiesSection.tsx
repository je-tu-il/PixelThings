import React from 'react';
import { BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';
import { useContent } from '../../context/ContentContext';

export const CaseStudiesSection: React.FC = () => {
  const { content } = useContent();

  return (
    <section id="etudes-de-cas" className="py-20 border-b border-slate-800/80 bg-[#060911]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2 flex items-center gap-1.5">
            <BookOpen size={14} />
            <span>RÉALISATIONS CONCRÈTES &amp; LIVRABLES</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Études de Cas &amp; Déploiements Techniques
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            Pas de promesses creuses ni d'avis factices : nous présentons des problématiques réelles résolues par nos filiales, leurs protocoles d'exécution et les résultats mesurables obtenus.
          </p>
        </div>

        {/* Case Studies Cards */}
        <div className="space-y-6">
          {content.caseStudies.map((study) => (
            <div
              key={study.id}
              className="rounded-lg border border-slate-800 bg-[#0c111d] p-7 lg:p-8 hover:border-slate-700 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800/80">
                <div>
                  <span className="text-xs font-mono text-teal-400 font-semibold uppercase tracking-wider">
                    {study.ventureName}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                    {study.title}
                  </h3>
                </div>

                <span className="self-start md:self-auto text-xs font-mono px-3 py-1 rounded border border-slate-700 bg-slate-900 text-slate-300">
                  {study.badge}
                </span>
              </div>

              {/* 3 Step Breakdown: Challenge, Solution, Result */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <AlertCircle size={13} className="text-amber-400" />
                    <span>Défi Rencontré</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {study.challenge}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-teal-400" />
                    <span>Solution Implémentée</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {study.solution}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span>Résultat Livré</span>
                  </div>
                  <p className="text-emerald-300/90 font-medium leading-relaxed">
                    {study.result}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
