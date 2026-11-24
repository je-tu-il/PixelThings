import React from 'react';
import { Play, ArrowRight, Shield, Cpu, Box, Clock } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { PixelThingsScene } from '../3d/PixelThingsScene';
import { sounds } from '../../utils/soundEffects';

interface HeroSectionProps {
  onOpenVideo: (videoSrc: string, title: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenVideo }) => {
  const { content } = useContent();

  return (
    <section className="pixel-hero relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Editorial & Strategic Pitch */}
          <div className="lg:col-span-6 space-y-6 z-10">
            
            {/* Top Meta Line: Status & Delay Promise */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded-md border border-slate-800 bg-[#0a0e1a]/80 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              <span className="text-teal-300 font-semibold">{content.general.holdingName}</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400 flex items-center gap-1">
                <Clock size={12} className="text-teal-400" />
                {content.general.delayPromise}
              </span>
            </div>

            {/* Main Headline - No Emojis, Precise Typography */}
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-[1.12]">
              {content.general.heroHeadline}
            </h1>

            {/* Strategic Description */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              {content.general.heroDescription}
            </p>

            {/* Core Pillars Quick Indicators */}
            <div className="pixel-hero-metrics grid gap-2 pt-1 pb-2">
              <div className="p-2.5 rounded border border-slate-800 bg-slate-900/40">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Physique</div>
                <div className="text-sm font-semibold text-sky-400 flex items-center gap-1.5 mt-0.5">
                  <Box size={14} /> VoxelPrint
                </div>
              </div>

              <div className="p-2.5 rounded border border-slate-800 bg-slate-900/40">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Protection</div>
                <div className="text-sm font-semibold text-blue-400 flex items-center gap-1.5 mt-0.5">
                  <Shield size={14} /> VoxelShield
                </div>
              </div>

              <div className="p-2.5 rounded border border-slate-800 bg-slate-900/40">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Cryptographie</div>
                <div className="text-sm font-semibold text-indigo-400 flex items-center gap-1.5 mt-0.5">
                  <Cpu size={14} /> VoxelCipher
                </div>
              </div>

              <div className="p-2.5 rounded border border-slate-800 bg-slate-900/40">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Studio Apps</div>
                <div className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                  <Box size={14} /> PixelForge
                </div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#filiales"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                <span>Explorer les Filiales</span>
                <ArrowRight size={16} />
              </a>

              <button
                onClick={() => {
                  sounds.playClick();
                  onOpenVideo('/assets/videos/pixelthings-reveal.mp4', 'PixelThings — Révélation de Marque 3D');
                }}
                className="inline-flex items-center gap-2.5 px-4 py-3 rounded-md border border-slate-700 bg-slate-900/70 hover:bg-slate-800 text-slate-200 text-sm font-medium transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center">
                  <Play size={12} className="ml-0.5" />
                </div>
                <span>Film de Marque (Révélation 3D)</span>
              </button>
            </div>

            {/* Mobile Touch Navigation Hint */}
            <div className="lg:hidden text-xs text-slate-500 font-mono pt-2">
              Modèle 3D interactif ci-dessous — Glissez pour inspecter
            </div>
          </div>

          {/* Right Column: Interactive 3D Canvas */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full rounded-lg border border-slate-800/80 bg-gradient-to-b from-[#0a0f1d]/90 to-[#060911] overflow-hidden">
              {/* Subtle architectural frame indicators */}
              <div className="absolute top-3 left-3 text-[10px] font-mono text-slate-500 uppercase tracking-wider z-10">
                SCÈNE 3D // VIRTUAL TESTBENCH
              </div>
              <div className="absolute top-3 right-3 text-[10px] font-mono text-teal-400 z-10">
                60 FPS WEBGL
              </div>

              {/* The Three.js interactive canvas */}
              <PixelThingsScene
                modelType={content.general.model3dType}
                glbPath={content.general.customGlbPath}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
