import React from 'react';
import { Activity, ShieldCheck, Gauge, Layers } from 'lucide-react';

export const MetricsSection: React.FC = () => {
  const metrics = [
    {
      value: "NIST FIPS",
      label: "ML-KEM / ML-DSA",
      detail: "Résistance cryptographique post-quantique validée par les standards internationaux.",
      icon: <ShieldCheck size={18} className="text-indigo-400" />,
    },
    {
      value: "50 µm",
      label: "Résolution & EN 71-3",
      detail: "Tolérance micrométrique et filaments testés sans migration toxique.",
      icon: <Layers size={18} className="text-sky-400" />,
    },
    {
      value: "< 150 ms",
      label: "Latence Voix Inférence",
      detail: "Streaming vocal temps réel via routeur intelligent Groq / Llama-3.",
      icon: <Gauge size={18} className="text-amber-400" />,
    },
    {
      value: "100%",
      label: "Zero-Knowledge",
      detail: "Zéro conservation de clés privées et souveraineté totale des utilisateurs.",
      icon: <Activity size={18} className="text-teal-400" />,
    },
  ];

  return (
    <section className="py-16 border-b border-slate-800/80 bg-[#070b14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-slate-800 bg-[#0c111d] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    {m.icon}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">
                    METRIC // 0{idx + 1}
                  </span>
                </div>

                <div className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  {m.value}
                </div>

                <div className="text-xs font-mono text-teal-400 font-semibold mt-1">
                  {m.label}
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mt-3">
                  {m.detail}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 text-[10px] font-mono text-slate-500">
                Spécification certifiée PixelThings
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
