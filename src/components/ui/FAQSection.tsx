import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { sounds } from '../../utils/soundEffects';

export const FAQSection: React.FC = () => {
  const { content } = useContent();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    sounds.playClick();
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 border-b border-slate-800/80 bg-[#070b16]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2 inline-flex items-center gap-1.5">
            <HelpCircle size={14} />
            <span>TRANSPARENCE TECHNIQUE</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Foire Aux Questions
          </h2>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            Détails opérationnels sur nos protocoles de sécurité, notre statut de holding, nos certifications et nos délais d'intervention.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {content.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-lg border border-slate-800 bg-[#0c111d] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-teal-400 shrink-0">
                      [0{idx + 1}]
                    </span>
                    <span className="font-display font-semibold text-base sm:text-lg text-white">
                      {item.question}
                    </span>
                  </div>

                  <div className="text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4 bg-slate-950/30">
                    <p>{item.answer}</p>
                    <div className="mt-3 text-[11px] font-mono text-slate-500 uppercase">
                      Catégorie : {item.category}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
