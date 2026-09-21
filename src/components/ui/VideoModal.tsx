import React, { useEffect } from 'react';
import { X, Film } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface VideoModalProps {
  isOpen: boolean;
  videoSrc: string | null;
  title: string;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  videoSrc,
  title,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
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

  if (!isOpen || !videoSrc) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-4xl rounded-lg border border-slate-700 bg-[#0c111d] shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-[#090d18]">
          <div className="flex items-center gap-2.5">
            <Film size={16} className="text-teal-400" />
            <span className="font-display font-bold text-sm text-white">
              {title}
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

        {/* Video Player Container */}
        <div className="relative aspect-video bg-black flex items-center justify-center">
          <video
            src={videoSrc}
            autoPlay
            controls
            playsInline
            className="w-full h-full object-contain"
          />
        </div>

        {/* Modal Footer Info */}
        <div className="px-5 py-2.5 bg-[#090d18] border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>RÉSOLUTION VIDÉO HD // ARCHITECTURE 3D OFFICIELLE</span>
          <span>ÉCHAP POUR FERMER</span>
        </div>

      </div>
    </div>
  );
};
