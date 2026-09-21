import React, { useEffect } from 'react';
import { X, ShieldCheck, Scale, FileText, Cookie, RotateCcw } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { sounds } from '../../utils/soundEffects';

export type LegalTab = 'legal' | 'privacy' | 'terms' | 'cookies' | 'refund';

interface LegalModalProps {
  isOpen: boolean;
  activeTab: LegalTab;
  onSelectTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  activeTab,
  onSelectTab,
  onClose,
}) => {
  const { content } = useContent();
  const legal = content.legal;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-lg border border-slate-700 bg-[#0c111d] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#090d18]">
          <div className="flex items-center gap-2.5">
            <Scale size={18} className="text-teal-400" />
            <span className="font-display font-bold text-base text-white">
              Cadre Juridique &amp; Conformité {content.general.holdingName}
            </span>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-slate-800/80 bg-slate-950/40 overflow-x-auto text-xs font-mono">
          <button
            onClick={() => {
              sounds.playClick();
              onSelectTab('legal');
            }}
            className={`flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'legal'
                ? 'border-teal-400 text-teal-300 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck size={14} />
            <span>Mentions Légales</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              onSelectTab('privacy');
            }}
            className={`flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'privacy'
                ? 'border-teal-400 text-teal-300 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText size={14} />
            <span>Confidentialité</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              onSelectTab('terms');
            }}
            className={`flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'terms'
                ? 'border-teal-400 text-teal-300 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Scale size={14} />
            <span>CGU</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              onSelectTab('cookies');
            }}
            className={`flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'cookies'
                ? 'border-teal-400 text-teal-300 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cookie size={14} />
            <span>Cookies</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              onSelectTab('refund');
            }}
            className={`flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'refund'
                ? 'border-teal-400 text-teal-300 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <RotateCcw size={14} />
            <span>Remboursement</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-sm text-slate-300 leading-relaxed">
          {activeTab === 'legal' && (
            <div className="space-y-4">
              <h4 className="font-display font-bold text-lg text-white">Mentions Légales &amp; Statut</h4>
              <div className="p-4 rounded border border-slate-800 bg-slate-900/60 space-y-2 text-xs font-mono">
                <p><strong className="text-white">Dénomination :</strong> {legal.companyName}</p>
                <p><strong className="text-white">Régime juridique :</strong> {legal.legalStatus}</p>
                <p><strong className="text-white">Contact officiel :</strong> {legal.contactEmail}</p>
                <p><strong className="text-white">Déclarations :</strong> {legal.urssafNotice}</p>
              </div>
              <p>{legal.addressNotice}</p>
              <div className="p-4 rounded border border-teal-500/30 bg-teal-950/20 text-xs">
                <strong className="text-teal-300 block mb-1">Norme &amp; Sécurité Matière EN 71-3 :</strong>
                {legal.complianceEN71}
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h4 className="font-display font-bold text-lg text-white">Politique de Protection des Données (RGPD)</h4>
              <p>{legal.privacyPolicy}</p>
              <div className="space-y-2 text-xs font-mono border-l-2 border-teal-500 pl-3 py-1">
                <p>• Principe de minimisation : Aucune collecte superflue.</p>
                <p>• Durée de conservation : Données de contact supprimées après traitement ou sur simple demande.</p>
                <p>• Droit d'accès et d'effacement : Directement via {legal.contactEmail}.</p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h4 className="font-display font-bold text-lg text-white">Conditions Générales d'Utilisation</h4>
              <p>{legal.termsOfService}</p>
              <p className="text-xs text-slate-400">
                La reproduction, représentation, modification ou publication totale ou partielle des éléments du site sans autorisation écrite préalable de PixelThings est strictement interdite.
              </p>
            </div>
          )}

          {activeTab === 'cookies' && (
            <div className="space-y-4">
              <h4 className="font-display font-bold text-lg text-white">Politique d'Utilisation des Cookies</h4>
              <p>{legal.cookiesPolicy}</p>
              <div className="p-4 rounded border border-slate-800 bg-slate-900/60 text-xs space-y-1.5">
                <p className="font-semibold text-white">Cookies actifs :</p>
                <p>• <span className="font-mono text-teal-400">pixelthings_audio_enabled</span> : mémorise si vous avez activé le son d'interface.</p>
                <p>• <span className="font-mono text-teal-400">pixelthings_cookie_consent</span> : mémorise votre accord sur les cookies techniques.</p>
                <p>• <span className="font-mono text-teal-400">pixelthings_custom_site_content_v1</span> : stocke vos réglages personnalisés de site en mode administrateur.</p>
              </div>
            </div>
          )}

          {activeTab === 'refund' && (
            <div className="space-y-4">
              <h4 className="font-display font-bold text-lg text-white">Conditions &amp; Politique de Remboursement</h4>
              <p>{legal.refundPolicy}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-[#090d18] flex items-center justify-between text-xs font-mono text-slate-400">
          <span>CONFORMITÉ RGPD &amp; CODE DE LA CONSOMMATION</span>
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
};
