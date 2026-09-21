import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface CookieBannerProps {
  onOpenCookiesPolicy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenCookiesPolicy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('pixelthings_cookie_consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    sounds.playClick();
    localStorage.setItem('pixelthings_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleRefuse = () => {
    sounds.playClick();
    localStorage.setItem('pixelthings_cookie_consent', 'essential_only');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 rounded-lg border border-slate-700 bg-[#0c111d]/95 backdrop-blur-md p-5 shadow-2xl">
      <div className="flex items-start gap-3">
        <Cookie size={20} className="text-teal-400 shrink-0 mt-0.5" />
        <div className="space-y-2 text-xs text-slate-300">
          <p className="font-medium text-white">
            Respect de la Vie Privée &amp; Cookies Techniques
          </p>
          <p className="leading-relaxed text-slate-400">
            PixelThings n'utilise aucun traceur publicitaire intrusif. Seuls les cookies strictement nécessaires au fonctionnement (mémorisation audio, préférences d'affichage) sont exploités.
          </p>
          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={handleAccept}
              className="px-3 py-1.5 rounded bg-teal-600 hover:bg-teal-500 text-white font-semibold transition-colors"
            >
              Accepter
            </button>
            <button
              onClick={handleRefuse}
              className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              Essentiels uniquement
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                onOpenCookiesPolicy();
              }}
              className="text-teal-400 hover:underline ml-1"
            >
              Détails
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
