import { useState, useEffect } from 'react';
import { ContentProvider, useContent } from './context/ContentContext';
import { Navbar } from './components/ui/Navbar';
import { HeroSection } from './components/ui/HeroSection';
import { VenturesSection } from './components/ui/VenturesSection';
import { PixelForgeSection } from './components/ui/PixelForgeSection';
import { SynergySection } from './components/ui/SynergySection';
import { CaseStudiesSection } from './components/ui/CaseStudiesSection';
import { MetricsSection } from './components/ui/MetricsSection';
import { FAQSection } from './components/ui/FAQSection';
import { ContactSection } from './components/ui/ContactSection';
import { Footer } from './components/ui/Footer';
import { VideoModal } from './components/ui/VideoModal';
import { LegalModal } from './components/ui/LegalModal';
import type { LegalTab } from './components/ui/LegalModal';
import { AdminModal } from './components/admin/AdminModal';
import { CookieBanner } from './components/ui/CookieBanner';
import { NotFoundPage } from './components/ui/NotFoundPage';
import { Loader } from './components/ui/Loader';

const MainLayout: React.FC = () => {
  const { content } = useContent();

  // Page states
  const [loading, setLoading] = useState(true);
  const [show404, setShow404] = useState(false);

  // Modals state
  const [videoModal, setVideoModal] = useState<{ isOpen: boolean; src: string | null; title: string }>({
    isOpen: false,
    src: null,
    title: '',
  });

  const [legalModal, setLegalModal] = useState<{ isOpen: boolean; activeTab: LegalTab }>({
    isOpen: false,
    activeTab: 'legal',
  });

  // Brief initial loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Update document title dynamically based on content
  useEffect(() => {
    document.title = content.general.siteTitle;
  }, [content.general.siteTitle]);

  const handleOpenVideo = (videoSrc: string, title: string) => {
    setVideoModal({
      isOpen: true,
      src: videoSrc,
      title,
    });
  };

  const handleOpenLegal = (tab: LegalTab) => {
    setLegalModal({
      isOpen: true,
      activeTab: tab,
    });
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-[#060911] text-slate-200 flex flex-col selection:bg-teal-900 selection:text-teal-200">
      {/* Top Navbar */}
      <Navbar onOpenLegal={handleOpenLegal} />

      {/* Main Content View */}
      {show404 ? (
        <main className="flex-grow">
          <NotFoundPage onBackHome={() => setShow404(false)} />
        </main>
      ) : (
        <main className="flex-grow">
          {/* 1. Hero 3D Section */}
          <HeroSection onOpenVideo={handleOpenVideo} />

          {/* 2. Core 4 Ventures (VoxelPrint, VoxelShield, VoxelCipher, VoxelMind) */}
          <VenturesSection onOpenVideo={handleOpenVideo} />

          {/* 3. AI Applications Studio: PixelForge & NousDeux */}
          <PixelForgeSection />

          {/* 4. Architectural Convergence & Synergy */}
          <SynergySection />

          {/* 5. Authentic Case Studies (No fake testimonials) */}
          <CaseStudiesSection />

          {/* 6. High-Tech Performance Metrics */}
          <MetricsSection />

          {/* 7. Technical FAQ */}
          <FAQSection />

          {/* 8. Contact & Delay Promise */}
          <ContactSection />
        </main>
      )}

      {/* Footer */}
      <Footer onOpenLegal={handleOpenLegal} onShow404={() => setShow404(true)} />

      {/* 3D Brand Reveal Video Modal */}
      <VideoModal
        isOpen={videoModal.isOpen}
        videoSrc={videoModal.src}
        title={videoModal.title}
        onClose={() => setVideoModal({ isOpen: false, src: null, title: '' })}
      />

      {/* Comprehensive Legal / Compliance Modal */}
      <LegalModal
        isOpen={legalModal.isOpen}
        activeTab={legalModal.activeTab}
        onSelectTab={(tab) => setLegalModal((prev) => ({ ...prev, activeTab: tab }))}
        onClose={() => setLegalModal((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* No-Code Admin Panel Modal */}
      <AdminModal />

      {/* GDPR Cookie Banner */}
      <CookieBanner onOpenCookiesPolicy={() => handleOpenLegal('cookies')} />
    </div>
  );
};

export function App() {
  return (
    <ContentProvider>
      <MainLayout />
    </ContentProvider>
  );
}

export default App;
