import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { Navbar, type AppView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CustomerStoriesSection } from './components/CustomerStoriesSection';
import { PainPointsAndProvingGround } from './components/PainPointsAndProvingGround';
import { WorkflowAndWhyUsSection } from './components/WorkflowAndWhyUsSection';
import { SolutionsSection } from './components/SolutionsSection';
import { PlansAndBlogSection } from './components/PlansAndBlogSection';
import { CaseStudiesDirectory } from './components/CaseStudiesDirectory';
import { Footer } from './components/Footer';
import {
  QuoteModal,
  LiveDemoModal,
  SearchModal,
  CaseStudyDetailModal,
  BlogReaderModal,
  PortalLoginModal,
} from './components/InteractiveModals';
import type {
  IndustryId,
  CaseStudyItem,
  BlogArticle,
  CustomerStory,
} from './data/zebeyondData';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [directoryInitialIndustries, setDirectoryInitialIndustries] = useState<
    IndustryId[]
  >([]);
  const [solutionTab, setSolutionTab] = useState<
    'concept' | 'pro' | 'benchmarking'
  >('concept');

  // Modals & toast state
  const [quoteModal, setQuoteModal] = useState<{ open: boolean; context: string }>({
    open: false,
    context: 'Request a quote',
  });
  const [demoOpen, setDemoOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] =
    useState<CaseStudyItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null
  );
  const [toast, setToast] = useState<string | null>(null);

  // Keyboard shortcut Ctrl+K / Cmd+K for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDemoOpen(false);
        setLoginOpen(false);
        setSelectedCaseStudy(null);
        setSelectedArticle(null);
        setQuoteModal((q) => ({ ...q, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 3600);
  };

  const handleNavigateView = (targetView: AppView, sectionId?: string) => {
    if (targetView === 'case-studies') {
      setDirectoryInitialIndustries([]);
      setView('case-studies');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setView('home');
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  };

  const handleSectorClick = (industry: IndustryId) => {
    setDirectoryInitialIndustries([industry]);
    setView('case-studies');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPdf = (story: CustomerStory) => {
    showToast(`Preparing ${story.pdfName}…`);
  };

  return (
    <div className="min-h-screen bg-[#0B100E] text-white">
      <Navbar
        currentView={view}
        onNavigateView={handleNavigateView}
        onSelectSolutionTab={(tab) => setSolutionTab(tab)}
        onOpenQuote={(ctx) =>
          setQuoteModal({ open: true, context: ctx || 'Request a quote' })
        }
        onOpenSearch={() => setSearchOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main>
        {view === 'home' ? (
          <>
            <HeroSection
              onContactClick={() =>
                setQuoteModal({ open: true, context: 'Contact ZeBeyond' })
              }
              onViewDemoClick={() => setDemoOpen(true)}
              onSectorClick={handleSectorClick}
            />

            <CustomerStoriesSection onDownloadPdf={handleDownloadPdf} />

            <PainPointsAndProvingGround
              onContactClick={() =>
                setQuoteModal({
                  open: true,
                  context: 'Automotive & Cross-Sector Electrification',
                })
              }
            />

            <WorkflowAndWhyUsSection
              onBookDemo={() =>
                setQuoteModal({ open: true, context: 'Book an ePOP Demo' })
              }
            />

            <SolutionsSection
              activeTab={solutionTab}
              onTabChange={setSolutionTab}
              onViewAllCaseStudies={() => {
                setDirectoryInitialIndustries([]);
                setView('case-studies');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectCaseStudy={(item) => setSelectedCaseStudy(item)}
            />

            <PlansAndBlogSection
              onSelectPlan={(planName, billing) =>
                setQuoteModal({
                  open: true,
                  context: `${planName} Plan (${billing})`,
                })
              }
              onReadArticle={(article) => setSelectedArticle(article)}
            />
          </>
        ) : (
          <CaseStudiesDirectory
            key={directoryInitialIndustries.join(',') || 'all'}
            initialIndustries={directoryInitialIndustries}
            onBackHome={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectCaseStudy={(item) => setSelectedCaseStudy(item)}
          />
        )}
      </main>

      <Footer
        onNavigateView={handleNavigateView}
        onSelectSolutionTab={setSolutionTab}
        onOpenQuote={(ctx) =>
          setQuoteModal({ open: true, context: ctx || 'Request a quote' })
        }
      />

      {/* Interactive Modals */}
      <QuoteModal
        open={quoteModal.open}
        context={quoteModal.context}
        onClose={() => setQuoteModal({ ...quoteModal, open: false })}
      />

      <LiveDemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onBookFullDemo={() =>
          setQuoteModal({ open: true, context: 'Live ePOP Engineering Walkthrough' })
        }
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCaseStudy={(item) => setSelectedCaseStudy(item)}
        onSelectArticle={(article) => setSelectedArticle(article)}
      />

      <CaseStudyDetailModal
        item={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onRequestQuote={(ctx) => setQuoteModal({ open: true, context: ctx })}
      />

      <BlogReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <PortalLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />

      {/* Subtle Bottom-Right Toast for PDF Download */}
      {toast && (
        <div className="zb-toast-card fixed bottom-6 right-6 z-[80] flex items-center gap-2.5 px-4 py-3 rounded-[9px] bg-[#121D18] border border-[#35E6A0]/40 text-[13px] text-white shadow-2xl">
          <Download className="w-4 h-4 text-[#35E6A0]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
