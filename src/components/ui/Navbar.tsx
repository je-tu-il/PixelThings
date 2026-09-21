import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sliders, Menu, X, ShieldCheck } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { sounds } from '../../utils/soundEffects';

interface NavbarProps {
  onOpenLegal: (tab: 'privacy' | 'terms' | 'cookies' | 'refund' | 'legal') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenLegal: _onOpenLegal }) => {
  const { content, setIsAdminOpen } = useContent();
  const [isMuted, setIsMuted] = useState(sounds.isMuted);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleAudio = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
  };

  const navLinks = [
    { label: 'Filiales', href: '#filiales' },
    { label: 'Studio PixelForge', href: '#pixelforge' },
    { label: 'Synergie', href: '#synergie' },
    { label: 'Études de Cas', href: '#etudes-de-cas' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#060911]/90 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo & Brand Identity */}
        <a
          href="#"
          onClick={() => sounds.playClick()}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <img
            src="/assets/logos/pixelthings-logo.png"
            alt="Logo PixelThings"
            className="w-8 h-8 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
              PIXEL<span className="text-teal-400">THINGS</span>
            </span>
            <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase -mt-0.5">
              HOLDING &amp; INGÉNIERIE
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => sounds.playClick()}
              onMouseEnter={() => sounds.playHover()}
              className="hover:text-teal-300 transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Operational Badge, Sound Toggle, Admin & Contact CTA */}
        <div className="hidden lg:flex items-center gap-3.5">
          {/* Operational Status Pill */}
          <div className="flex items-center gap-2 px-2.5 py-1 rounded border border-slate-800 bg-slate-900/60 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
            <span>{content.general.statusBadge.split('—')[0]}</span>
          </div>

          {/* Sound FX Toggle */}
          <button
            onClick={handleToggleAudio}
            title={isMuted ? 'Activer le son d\'interface' : 'Couper le son d\'interface'}
            className={`p-2 rounded border transition-colors ${
              !isMuted
                ? 'border-teal-500/40 bg-teal-500/10 text-teal-300'
                : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-slate-200'
            }`}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          {/* Admin CMS Trigger Button */}
          <button
            onClick={() => {
              sounds.playClick();
              setIsAdminOpen(true);
            }}
            title="Ouvrir le panneau d'administration du site (sans code)"
            className="p-2 rounded border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-teal-300 hover:border-slate-700 transition-colors"
          >
            <Sliders size={16} />
          </button>

          {/* Contact Direct CTA */}
          <a
            href="#contact"
            onClick={() => sounds.playClick()}
            className="px-3.5 py-1.5 rounded text-xs font-semibold uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors border border-teal-500/30"
          >
            Échanger
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={handleToggleAudio}
            className="p-2 text-slate-400 hover:text-slate-200"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setIsAdminOpen(true);
            }}
            className="p-2 text-slate-400 hover:text-teal-300"
            title="Administration"
          >
            <Sliders size={18} />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0e1a] border-b border-slate-800 px-6 py-6 mt-2 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  sounds.playClick();
                  setMobileMenuOpen(false);
                }}
                className="text-base text-slate-200 hover:text-teal-300 py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <ShieldCheck size={14} className="text-teal-400" />
              <span>{content.general.statusBadge}</span>
            </div>
            <a
              href="#contact"
              onClick={() => {
                sounds.playClick();
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-2.5 rounded text-sm font-semibold uppercase tracking-wider bg-teal-600 text-white"
            >
              Échanger avec la holding
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
