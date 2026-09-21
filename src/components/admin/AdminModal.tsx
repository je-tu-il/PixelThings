import React, { useState } from 'react';
import { X, Save, Download, Upload, RotateCcw, Sliders, Smartphone, Box, HelpCircle } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { SiteContent, AppProduct, Venture } from '../../types/content';
import { sounds } from '../../utils/soundEffects';

export const AdminModal: React.FC = () => {
  const { content, updateContent, resetContent, exportJson, importJson, isAdminOpen, setIsAdminOpen } = useContent();

  const [localData, setLocalData] = useState<SiteContent>(content);
  const [activeTab, setActiveTab] = useState<'general' | 'ventures' | 'forge' | 'faq'>('general');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync with context if reopened
  React.useEffect(() => {
    setLocalData(content);
  }, [content, isAdminOpen]);

  if (!isAdminOpen) return null;

  const handleSave = () => {
    sounds.playPulse();
    updateContent(localData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tout le contenu aux valeurs d\'origine ?')) {
      sounds.playClick();
      resetContent();
      setIsAdminOpen(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text && importJson(text)) {
        alert('Configuration importée avec succès !');
      } else {
        alert('Format de fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
  };

  // Helper for venture edits
  const handleVentureChange = (index: number, field: keyof Venture, value: string) => {
    const updated = [...localData.ventures];
    updated[index] = { ...updated[index], [field]: value };
    setLocalData({ ...localData, ventures: updated });
  };

  // Helper for App edits
  const handleAppChange = (index: number, field: keyof AppProduct, value: string) => {
    const updated = [...localData.forge.apps];
    updated[index] = { ...updated[index], [field]: value };
    setLocalData({
      ...localData,
      forge: { ...localData.forge, apps: updated },
    });
  };

  // Add new app
  const handleAddApp = () => {
    const newApp: AppProduct = {
      id: `app-${Date.now()}`,
      name: "Nouvel Outil IA",
      subtitle: "Solution applicative développée par PixelForge",
      description: "Description de la nouvelle application propulsée par intelligence artificielle.",
      metrics: "Spécification technique — Zéro latence",
      stack: ["React Native", "TypeScript", "IA"],
      status: "En développement",
    };
    setLocalData({
      ...localData,
      forge: { ...localData.forge, apps: [...localData.forge.apps, newApp] },
    });
  };

  const handleRemoveApp = (index: number) => {
    const updated = localData.forge.apps.filter((_, i) => i !== index);
    setLocalData({
      ...localData,
      forge: { ...localData.forge, apps: updated },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md">
      <div className="relative w-full max-w-5xl rounded-lg border border-teal-500/40 bg-[#0a0e1a] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#060911]">
          <div className="flex items-center gap-2.5">
            <Sliders size={18} className="text-teal-400" />
            <div>
              <h2 className="font-display font-bold text-base text-white flex items-center gap-2">
                Administration Visuelle PixelThings <span className="text-xs font-mono font-normal text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded border border-teal-800/50">Sans Code</span>
              </h2>
              <p className="text-[11px] font-mono text-slate-400 -mt-0.5">
                Modifiez tous les textes, filiales, applications IA et modèles 3D en direct.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
            >
              <Save size={14} />
              <span>Sauvegarder</span>
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                setIsAdminOpen(false);
              }}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Action Toolbar: Tabs + Export/Import */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-2.5 border-b border-slate-800/80 bg-slate-950 text-xs font-mono">
          <div className="flex items-center gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('general')}
              className={`px-3 py-1.5 rounded transition-colors ${
                activeTab === 'general' ? 'bg-teal-500/20 text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Informations Générales &amp; 3D
            </button>
            <button
              onClick={() => setActiveTab('ventures')}
              className={`px-3 py-1.5 rounded transition-colors ${
                activeTab === 'ventures' ? 'bg-teal-500/20 text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Filiales &amp; Piliers (4)
            </button>
            <button
              onClick={() => setActiveTab('forge')}
              className={`px-3 py-1.5 rounded transition-colors ${
                activeTab === 'forge' ? 'bg-teal-500/20 text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Studio IA &amp; NousDeux
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-3 py-1.5 rounded transition-colors ${
                activeTab === 'faq' ? 'bg-teal-500/20 text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              FAQ &amp; Réponses
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportJson}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300"
              title="Télécharger le fichier JSON pour l'enregistrer dans le projet"
            >
              <Download size={13} />
              <span>Exporter JSON</span>
            </button>

            <label className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300 cursor-pointer">
              <Upload size={13} />
              <span>Importer</span>
              <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
            </label>

            <button
              onClick={handleReset}
              className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-slate-900"
              title="Réinitialiser tout"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Save success toast banner */}
        {saveSuccess && (
          <div className="px-6 py-2 bg-teal-950/80 border-b border-teal-500/50 text-xs font-mono text-teal-300 flex items-center justify-between">
            <span>Modifications appliquées et persistées dans votre navigateur !</span>
            <span className="text-[10px] text-teal-400">ENREGISTRÉ</span>
          </div>
        )}

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm">
          
          {/* TAB 1: General Info & 3D */}
          {activeTab === 'general' && (
            <div className="space-y-5">
              <h3 className="font-display font-bold text-base text-white border-b border-slate-800 pb-2">
                Informations Clés de la Holding
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Nom de la Holding</label>
                  <input
                    type="text"
                    value={localData.general.holdingName}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        general: { ...localData.general, holdingName: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Promesse de Délai</label>
                  <input
                    type="text"
                    value={localData.general.delayPromise}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        general: { ...localData.general, delayPromise: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Statut Opérationnel</label>
                  <input
                    type="text"
                    value={localData.general.statusBadge}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        general: { ...localData.general, statusBadge: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Email de Contact</label>
                  <input
                    type="email"
                    value={localData.general.contactEmail}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        general: { ...localData.general, contactEmail: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Titre Hero Principal (Majuscules, sans emojis)</label>
                <input
                  type="text"
                  value={localData.general.heroHeadline}
                  onChange={(e) =>
                    setLocalData({
                      ...localData,
                      general: { ...localData.general, heroHeadline: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Description Stratégique Hero</label>
                <textarea
                  rows={3}
                  value={localData.general.heroDescription}
                  onChange={(e) =>
                    setLocalData({
                      ...localData,
                      general: { ...localData.general, heroDescription: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              {/* 3D Model Configuration */}
              <div className="p-4 rounded border border-slate-800 bg-slate-950/60 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-teal-400">
                  <Box size={14} />
                  <span>Configuration du Rendu 3D</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Mode 3D Actif</label>
                    <select
                      value={localData.general.model3dType}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          general: {
                            ...localData.general,
                            model3dType: e.target.value as 'procedural' | 'glb',
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                    >
                      <option value="procedural">Logo 3D Procédural (Monolithe &amp; Constellation)</option>
                      <option value="glb">Modèle GLB Externe (Fichier .glb)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Chemin du fichier GLB</label>
                    <input
                      type="text"
                      value={localData.general.customGlbPath || ''}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          general: { ...localData.general, customGlbPath: e.target.value },
                        })
                      }
                      placeholder="/models/box-sample.glb"
                      className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Ventures & DA */}
          {activeTab === 'ventures' && (
            <div className="space-y-6">
              <h3 className="font-display font-bold text-base text-white border-b border-slate-800 pb-2">
                Édition des 4 Piliers &amp; Directions Artistiques
              </h3>

              <div className="space-y-6">
                {localData.ventures.map((venture, idx) => (
                  <div key={venture.id} className="p-5 rounded-lg border border-slate-800 bg-slate-950/60 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                      <span className="font-display font-bold text-white text-base">
                        {venture.name} ({venture.id})
                      </span>
                      <span className="text-xs font-mono text-slate-400">Pilier 0{idx + 1}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">Nom Public</label>
                        <input
                          type="text"
                          value={venture.name}
                          onChange={(e) => handleVentureChange(idx, 'name', e.target.value)}
                          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">Baseline / Slogan</label>
                        <input
                          type="text"
                          value={venture.baseline}
                          onChange={(e) => handleVentureChange(idx, 'baseline', e.target.value)}
                          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">Métrique Phare</label>
                        <input
                          type="text"
                          value={venture.metric}
                          onChange={(e) => handleVentureChange(idx, 'metric', e.target.value)}
                          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">Statut d'Activité</label>
                        <input
                          type="text"
                          value={venture.status}
                          onChange={(e) => handleVentureChange(idx, 'status', e.target.value)}
                          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1">Description Détaillée</label>
                      <textarea
                        rows={2}
                        value={venture.description}
                        onChange={(e) => handleVentureChange(idx, 'description', e.target.value)}
                        className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PixelForge & NousDeux */}
          {activeTab === 'forge' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="font-display font-bold text-base text-white">
                  Studio d'Applications IA &amp; Réalisations
                </h3>
                <button
                  onClick={handleAddApp}
                  className="px-3 py-1.5 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-mono transition-colors"
                >
                  + Ajouter un outil / app
                </button>
              </div>

              <div className="space-y-5">
                {localData.forge.apps.map((app, idx) => (
                  <div key={app.id} className="p-5 rounded-lg border border-slate-800 bg-slate-950/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone size={16} className="text-emerald-400" />
                        <span className="font-display font-bold text-white text-base">
                          {app.name}
                        </span>
                        {app.id === 'nousdeux' && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                            APPLICATION PHARE
                          </span>
                        )}
                      </div>

                      {app.id !== 'nousdeux' && (
                        <button
                          onClick={() => handleRemoveApp(idx)}
                          className="text-xs text-red-400 hover:text-red-300"
                        >
                          Supprimer
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">Nom de l'App</label>
                        <input
                          type="text"
                          value={app.name}
                          onChange={(e) => handleAppChange(idx, 'name', e.target.value)}
                          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">Sous-titre / Promesse</label>
                        <input
                          type="text"
                          value={app.subtitle}
                          onChange={(e) => handleAppChange(idx, 'subtitle', e.target.value)}
                          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={app.description}
                        onChange={(e) => handleAppChange(idx, 'description', e.target.value)}
                        className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1">Métriques / Chiffres</label>
                      <input
                        type="text"
                        value={app.metrics}
                        onChange={(e) => handleAppChange(idx, 'metrics', e.target.value)}
                        className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: FAQ */}
          {activeTab === 'faq' && (
            <div className="space-y-5">
              <h3 className="font-display font-bold text-base text-white border-b border-slate-800 pb-2">
                Gestion des Questions Fréquentes
              </h3>

              <div className="space-y-4">
                {localData.faq.map((item, idx) => (
                  <div key={idx} className="p-4 rounded border border-slate-800 bg-slate-950/60 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-teal-400">
                      <HelpCircle size={14} />
                      <span>Question 0{idx + 1}</span>
                    </div>

                    <input
                      type="text"
                      value={item.question}
                      onChange={(e) => {
                        const updated = [...localData.faq];
                        updated[idx] = { ...updated[idx], question: e.target.value };
                        setLocalData({ ...localData, faq: updated });
                      }}
                      className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-xs font-medium"
                    />

                    <textarea
                      rows={2}
                      value={item.answer}
                      onChange={(e) => {
                        const updated = [...localData.faq];
                        updated[idx] = { ...updated[idx], answer: e.target.value };
                        setLocalData({ ...localData, faq: updated });
                      }}
                      className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-slate-300 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-[#060911] flex items-center justify-between text-xs font-mono text-slate-400">
          <span>RACCOURCI CLAVIER : CTRL + SHIFT + A</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdminOpen(false)}
              className="px-3 py-1.5 rounded hover:bg-slate-800 text-slate-300 transition-colors"
            >
              Fermer
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 rounded bg-teal-600 hover:bg-teal-500 text-white font-semibold transition-colors"
            >
              Enregistrer en Direct
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
