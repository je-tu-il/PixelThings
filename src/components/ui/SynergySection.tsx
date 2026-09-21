import React from 'react';
import { Layers, ShieldCheck, Cpu, Mic, Smartphone, Network } from 'lucide-react';
import { useContent } from '../../context/ContentContext';

export const SynergySection: React.FC = () => {
  const { content } = useContent();

  const synergyNodes = [
    {
      title: "Monde Physique",
      venture: "VoxelPrint",
      desc: "Conception paramétrique & fabrication additive industrielle (EN 71-3).",
      icon: <Layers size={18} className="text-sky-400" />,
      color: "border-sky-500/30 bg-sky-950/20",
    },
    {
      title: "Souveraineté Individuelle",
      venture: "VoxelShield",
      desc: "Éradication légale des données chez les courtiers & surveillance continue.",
      icon: <ShieldCheck size={18} className="text-blue-400" />,
      color: "border-blue-500/30 bg-blue-950/20",
    },
    {
      title: "Sécurité Quantique",
      venture: "VoxelCipher",
      desc: "Chiffrement NIST ML-KEM inviolable par les calculateurs du futur.",
      icon: <Cpu size={18} className="text-indigo-400" />,
      color: "border-indigo-500/30 bg-indigo-950/20",
    },
    {
      title: "Intelligence Vocale",
      venture: "VoxelMind",
      desc: "Routage hybride ultra-rapide & conversation continue zéro latence.",
      icon: <Mic size={18} className="text-amber-400" />,
      color: "border-amber-500/30 bg-amber-950/20",
    },
    {
      title: "Studio Applicatif",
      venture: "PixelForge",
      desc: "Déploiement accéléré d'outils et d'expériences natives comme NousDeux.",
      icon: <Smartphone size={18} className="text-emerald-400" />,
      color: "border-emerald-500/30 bg-emerald-950/20",
    },
  ];

  return (
    <section id="synergie" className="py-20 border-b border-slate-800/80 bg-[#070b16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2 flex items-center gap-1.5">
            <Network size={14} />
            <span>ARCHITECTURE CONVERGENTE</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            La Synergie {content.general.holdingName}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            Plutôt que d'évoluer en silos, nos 5 divisions s'alimentent mutuellement : les outils IA de la forge automatisent les suppressions de VoxelShield, la cryptographie de VoxelCipher sécurise les transmissions de VoxelMind, et l'ingénierie physique de VoxelPrint ancre nos technologies dans le réel.
          </p>
        </div>

        {/* Modular Grid without bento clichés */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {synergyNodes.map((node, idx) => (
            <div
              key={idx}
              className={`rounded-lg border p-6 flex flex-col justify-between ${node.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800">
                    {node.icon}
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-300">
                    {node.venture}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {node.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {node.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/60 text-[11px] font-mono text-slate-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                <span>Interconnexion active PixelThings</span>
              </div>
            </div>
          ))}

          {/* Central Holding Anchor Card */}
          <div className="rounded-lg border border-teal-500/40 bg-gradient-to-br from-teal-950/30 to-slate-900/60 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="/assets/logos/pixelthings-logo.png"
                  alt="PixelThings"
                  className="w-7 h-7 object-contain"
                />
                <span className="text-xs font-mono text-teal-300">
                  NOYAU CENTRAL
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-2">
                PixelThings Holding
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                Pilotage stratégique, détention des brevets et algorithmes propriétaires, consolidation juridique et mutualisation des infrastructures techniques.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800/60 text-[11px] font-mono text-teal-400">
              Gouvernance &amp; Capitalisation Technologique
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
