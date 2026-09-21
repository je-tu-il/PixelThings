import React from 'react';
import { ShieldCheck, Sliders, MapPin, Mail, Layers } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { LegalTab } from './LegalModal';
import { sounds } from '../../utils/soundEffects';

interface FooterProps {
  onOpenLegal: (tab: LegalTab) => void;
  onShow404: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onShow404 }) => {
  const { content, setIsAdminOpen } = useContent();

  return (
    <footer className="border-t border-slate-800/80 bg-[#040710] text-slate-400 text-xs py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/logos/pixelthings-logo.png"
                alt="PixelThings"
                className="w-7 h-7 object-contain"
              />
              <span className="font-display font-bold text-base text-white tracking-tight">
                PIXEL<span className="text-teal-400">THINGS</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Holding technologique et studio d'ingénierie fédérant la matière 3D, la cybersécurité post-quantique, la souveraineté des données et le développement applicatif par IA.
            </p>
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
              <MapPin size={13} className="text-teal-400" />
              <span>{content.general.location}</span>
            </div>
          </div>

          {/* Col 2: Piliers & Filiales */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Filiales de la Holding
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#filiales" onClick={() => sounds.playClick()} className="hover:text-teal-300 transition-colors">
                  VoxelPrint — Fabrication 3D &amp; Cartographie
                </a>
              </li>
              <li>
                <a href="#filiales" onClick={() => sounds.playClick()} className="hover:text-teal-300 transition-colors">
                  VoxelShield — Protection de la Vie Privée B2C
                </a>
              </li>
              <li>
                <a href="#filiales" onClick={() => sounds.playClick()} className="hover:text-teal-300 transition-colors">
                  VoxelCipher — Cryptographie Post-Quantique (PQC)
                </a>
              </li>
              <li>
                <a href="#filiales" onClick={() => sounds.playClick()} className="hover:text-teal-300 transition-colors">
                  VoxelMind — Compagnon IA Vocal Temps Réel
                </a>
              </li>
              <li>
                <a href="#pixelforge" onClick={() => sounds.playClick()} className="hover:text-emerald-400 transition-colors">
                  PixelForge — Studio d'Apps IA (NousDeux)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation & Études de cas */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Ingénierie &amp; R&amp;D
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#synergie" onClick={() => sounds.playClick()} className="hover:text-teal-300 transition-colors">
                  Matrice de Synergie Technique
                </a>
              </li>
              <li>
                <a href="#etudes-de-cas" onClick={() => sounds.playClick()} className="hover:text-teal-300 transition-colors">
                  Études de Cas : Place Stanislas &amp; Brokers
                </a>
              </li>
              <li>
                <a href="#faq" onClick={() => sounds.playClick()} className="hover:text-teal-300 transition-colors">
                  Foire Aux Questions &amp; Spécifications
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onShow404();
                  }}
                  className="hover:text-slate-200 transition-colors text-slate-500"
                >
                  Page 404 de Démonstration
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Conformité & Admin CMS */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Cadre Légal &amp; Sécurité
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenLegal('legal');
                  }}
                  className="hover:text-teal-300 transition-colors"
                >
                  Mentions Légales &amp; Domiciliation
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenLegal('privacy');
                  }}
                  className="hover:text-teal-300 transition-colors"
                >
                  Politique de Confidentialité RGPD
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenLegal('terms');
                  }}
                  className="hover:text-teal-300 transition-colors"
                >
                  Conditions Générales d'Utilisation (CGU)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenLegal('cookies');
                  }}
                  className="hover:text-teal-300 transition-colors"
                >
                  Gestion des Cookies
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenLegal('refund');
                  }}
                  className="hover:text-teal-300 transition-colors"
                >
                  Conditions de Remboursement
                </button>
              </li>
            </ul>

            {/* Admin trigger in footer for the owner to easily access */}
            <div className="pt-3">
              <button
                onClick={() => {
                  sounds.playClick();
                  setIsAdminOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-slate-800 bg-slate-900/80 text-[11px] font-mono text-slate-400 hover:text-teal-300 hover:border-teal-500/40 transition-colors"
                title="Modifier les textes et filiales sans code"
              >
                <Sliders size={13} />
                <span>Administration Visuelle (Sans Code)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Operational status, Copyright, URSSAF & Mail */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-teal-400" />
              <span>{content.general.statusBadge}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Mail size={13} />
              <a href={`mailto:${content.general.contactEmail}`} className="hover:text-slate-200">
                {content.general.contactEmail}
              </a>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} {content.general.holdingName}. Tous droits réservés.</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline flex items-center gap-1 text-slate-400">
              <Layers size={12} />
              <span>URSSAF &amp; Norme EN 71-3</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
