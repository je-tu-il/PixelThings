import React, { useState } from 'react';
import { Send, Clock, CheckCircle2, Mail, ShieldAlert } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { sounds } from '../../utils/soundEffects';

export const ContactSection: React.FC = () => {
  const { content } = useContent();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    venture: 'general',
    message: '',
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message || !formData.consent) {
      alert('Veuillez renseigner tous les champs et accepter la politique de traitement des données.');
      return;
    }
    sounds.playPulse();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 border-b border-slate-800/80 bg-[#060911]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2 flex items-center gap-1.5">
            <Mail size={14} />
            <span>ÉCHANGE TECHNIQUE &amp; COLLABORATION</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Contacter la Holding &amp; ses Filiales
          </h2>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            Pour toute demande d'usinage 3D, d'audit de vie privée, de licence cryptographique ou de partenariat avec notre studio applicatif.
          </p>

          {/* Delay Promise Highlight */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded border border-teal-500/30 bg-teal-950/20 text-xs font-mono text-teal-300">
            <Clock size={13} />
            <span>{content.general.delayPromise}</span>
          </div>
        </div>

        {submitted ? (
          /* Thank You Screen (Required by Website.txt: "Page de remerciement") */
          <div className="rounded-lg border border-teal-500/40 bg-slate-900/90 p-8 sm:p-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-teal-500/20 text-teal-400 mx-auto flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              Demande Transmise avec Succès
            </h3>
            <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
              Merci, <strong className="text-white">{formData.name}</strong>. Votre message concernant le pôle{' '}
              <span className="text-teal-400 font-mono font-semibold uppercase">{formData.venture}</span> a bien été enregistré par le secrétariat technique de PixelThings.
            </p>
            <div className="p-3 rounded border border-slate-800 bg-slate-950 text-xs font-mono text-slate-400 max-w-md mx-auto">
              Engagement de prise en charge : Réponse sous 24h ouvrées à l'adresse <span className="text-white">{formData.email}</span>.
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  setSubmitted(false);
                  setFormData({ name: '', email: '', venture: 'general', message: '', consent: false });
                }}
                className="px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700"
              >
                Envoyer un nouveau message
              </button>
            </div>
          </div>
        ) : (
          /* Contact Form with GDPR strict minimization */
          <form onSubmit={handleSubmit} className="rounded-lg border border-slate-800 bg-[#0c111d] p-7 sm:p-9 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  Nom ou Organisation *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alexandre Martin"
                  className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  Adresse Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@organisation.fr"
                  className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                Pôle concerné
              </label>
              <select
                value={formData.venture}
                onChange={(e) => setFormData({ ...formData, venture: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
              >
                <option value="general">PixelThings (Holding / Général)</option>
                <option value="voxelprint">VoxelPrint (Impression 3D &amp; Cartographie)</option>
                <option value="voxelshield">VoxelShield (Protection Données &amp; Vie Privée)</option>
                <option value="voxelcipher">VoxelCipher (Cryptographie Post-Quantique)</option>
                <option value="voxelmind">VoxelMind (IA Vocale Temps Réel)</option>
                <option value="pixelforge">PixelForge / NousDeux (Studio d'Apps)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                Description de votre projet ou besoin technique *
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Précisez votre demande, cahier des charges ou questions..."
                className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>

            {/* Minimal Data Collection Notice & Consent Checkbox */}
            <div className="flex items-start gap-3 pt-1">
              <input
                type="checkbox"
                id="consent"
                required
                checked={formData.consent}
                onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                className="mt-1 rounded border-slate-700 bg-slate-900 text-teal-600 focus:ring-0"
              />
              <label htmlFor="consent" className="text-xs text-slate-400 leading-relaxed">
                J'accepte que mes coordonnées soient strictement utilisées pour répondre à ma demande dans le respect de la politique de confidentialité. Aucune donnée n'est cédée ni exploitée commercialement.
              </label>
            </div>

            {/* Submit Action */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                onClick={() => sounds.playClick()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Transmettre la Demande</span>
                <Send size={15} />
              </button>

              <div className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                <ShieldAlert size={14} className="text-teal-400 shrink-0" />
                <span>Transmission chiffrée SSL / TLS 1.3</span>
              </div>
            </div>
          </form>
        )}

      </div>
    </section>
  );
};
