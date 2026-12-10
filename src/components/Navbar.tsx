import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Mail, LogIn, Menu, X } from 'lucide-react';
import { ZeBeyondLogo } from './IconsAndLogos';

export type AppView = 'home' | 'case-studies';

interface NavbarProps {
  currentView: AppView;
  onNavigateView: (view: AppView, sectionId?: string) => void;
  onSelectSolutionTab: (tab: 'concept' | 'pro' | 'benchmarking') => void;
  onOpenQuote: (context?: string) => void;
  onOpenSearch: () => void;
  onOpenLogin: () => void;
}

export function Navbar({
  currentView,
  onNavigateView,
  onSelectSolutionTab,
  onOpenQuote,
  onOpenSearch,
  onOpenLogin,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<'solutions' | 'company' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B100E]/88 backdrop-blur-xl border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left Wordmark */}
        <button
          onClick={() => {
            onNavigateView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className="cursor-pointer focus:outline-none"
          aria-label="ZeBeyond Home"
        >
          <ZeBeyondLogo dark />
        </button>

        {/* Center Navigation Pill */}
        <nav className="hidden md:flex items-center bg-[#121815]/80 border border-white/[0.08] rounded-[8px] p-1 backdrop-blur-md">
          {/* Solutions dropdown */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === 'solutions' ? null : 'solutions')
              }
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer ${
                openDropdown === 'solutions'
                  ? 'bg-white/[0.08] text-white'
                  : 'text-[#C6D1CC] hover:text-white'
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'solutions' ? 'rotate-180 text-[#35E6A0]' : 'text-[#7F8E87]'
                }`}
              />
            </button>

            {openDropdown === 'solutions' && (
              <div className="zb-dropdown-card absolute left-0 mt-2.5 w-[260px] rounded-[10px] bg-[#111815] border border-white/[0.1] shadow-2xl shadow-black/60 p-1.5 z-50">
                {[
                  {
                    id: 'concept' as const,
                    code: '01',
                    label: 'ePOP Concept',
                    desc: 'Rapid architecture & battery sizing',
                  },
                  {
                    id: 'pro' as const,
                    code: '02',
                    label: 'ePOP Pro',
                    desc: 'Detailed speed-torque optimisation',
                  },
                  {
                    id: 'benchmarking' as const,
                    code: '03',
                    label: 'Benchmarking',
                    desc: 'A2MAC1 dynamic XEV library',
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectSolutionTab(item.id);
                      onNavigateView('home', 'solutions');
                      setOpenDropdown(null);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-[7px] hover:bg-white/[0.06] transition-colors flex items-start gap-2.5 cursor-pointer group"
                  >
                    <span className="text-[10px] font-mono text-[#35E6A0] mt-0.5 bg-[#35E6A0]/10 px-1.5 py-0.5 rounded">
                      {item.code}
                    </span>
                    <div>
                      <div className="text-[13px] font-medium text-white group-hover:text-[#35E6A0] transition-colors">
                        {item.label}
                      </div>
                      <div className="text-[11.5px] text-[#83928B] leading-snug mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Case studies direct route */}
          <button
            onClick={() => {
              setOpenDropdown(null);
              onNavigateView('case-studies');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer ${
              currentView === 'case-studies'
                ? 'bg-[#35E6A0]/15 text-[#35E6A0]'
                : 'text-[#C6D1CC] hover:text-white'
            }`}
          >
            Case studies
          </button>

          {/* Company dropdown */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === 'company' ? null : 'company')
              }
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer ${
                openDropdown === 'company'
                  ? 'bg-white/[0.08] text-white'
                  : 'text-[#C6D1CC] hover:text-white'
              }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'company' ? 'rotate-180 text-[#35E6A0]' : 'text-[#7F8E87]'
                }`}
              />
            </button>

            {openDropdown === 'company' && (
              <div className="zb-dropdown-card absolute right-0 mt-2.5 w-[220px] rounded-[10px] bg-[#111815] border border-white/[0.1] shadow-2xl shadow-black/60 p-1.5 z-50">
                {[
                  { label: 'Engineering Workflow', section: 'workflow' },
                  { label: 'Why Choose Us', section: 'why-us' },
                  { label: 'Plans & Pricing', section: 'plans' },
                  { label: 'Engineering Blog', section: 'blog' },
                ].map((item) => (
                  <button
                    key={item.section}
                    onClick={() => {
                      onNavigateView('home', item.section);
                      setOpenDropdown(null);
                    }}
                    className="w-full text-left px-3 py-2 rounded-[7px] text-[13px] text-[#C6D1CC] hover:text-[#35E6A0] hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Icon Buttons + Primary Mint CTA */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1.5 mr-1">
            <button
              onClick={onOpenSearch}
              title="Search ZeBeyond (Ctrl+K)"
              className="w-8 h-8 rounded-[6px] border border-white/[0.09] bg-[#121815]/80 hover:border-[#35E6A0]/40 hover:text-[#35E6A0] text-[#B8C4BE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onOpenQuote('General Inquiry')}
              title="Contact engineering team"
              className="w-8 h-8 rounded-[6px] border border-white/[0.09] bg-[#121815]/80 hover:border-[#35E6A0]/40 hover:text-[#35E6A0] text-[#B8C4BE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onOpenLogin}
              title="ePOP Cloud Portal Login"
              className="w-8 h-8 rounded-[6px] border border-white/[0.09] bg-[#121815]/80 hover:border-[#35E6A0]/40 hover:text-[#35E6A0] text-[#B8C4BE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => onOpenQuote('Request a quote')}
            className="bg-[#35E6A0] hover:bg-[#28D892] active:scale-[0.99] text-[#08140F] font-semibold text-[13px] px-4 py-2 rounded-[6px] transition-all shadow-[0_0_20px_rgba(53,230,160,0.18)] cursor-pointer"
          >
            Request a quote
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-[6px] border border-white/[0.1] bg-[#121815] text-white flex items-center justify-center cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0E1412]/98 backdrop-blur-xl border-b border-white/[0.08] px-5 pb-6 pt-2 space-y-2">
          <div className="text-[11px] uppercase tracking-[0.12em] text-[#788881] pt-2 pb-1">
            Solutions
          </div>
          {[
            { id: 'concept' as const, label: '01 / ePOP Concept' },
            { id: 'pro' as const, label: '02 / ePOP Pro' },
            { id: 'benchmarking' as const, label: '03 / Benchmarking' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                onSelectSolutionTab(tab.id);
                onNavigateView('home', 'solutions');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-[14px] text-[#D8E2DD] hover:text-[#35E6A0]"
            >
              {tab.label}
            </button>
          ))}
          <div className="border-t border-white/[0.07] my-2" />
          <button
            onClick={() => {
              onNavigateView('case-studies');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-[15px] font-medium text-white hover:text-[#35E6A0]"
          >
            Case studies
          </button>
          <button
            onClick={() => {
              onNavigateView('home', 'workflow');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-[14px] text-[#C6D1CC] hover:text-[#35E6A0]"
          >
            Engineering Workflow
          </button>
          <button
            onClick={() => {
              onNavigateView('home', 'plans');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-[14px] text-[#C6D1CC] hover:text-[#35E6A0]"
          >
            Plans & Pricing
          </button>
          <button
            onClick={() => {
              onNavigateView('home', 'blog');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-[14px] text-[#C6D1CC] hover:text-[#35E6A0]"
          >
            Blog
          </button>
          <div className="flex items-center gap-2 pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="flex-1 py-2.5 rounded-[6px] border border-white/[0.1] bg-[#141C18] text-[13px] text-[#C6D1CC] flex items-center justify-center gap-2"
            >
              <Search className="w-3.5 h-3.5" /> Search
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="flex-1 py-2.5 rounded-[6px] border border-white/[0.1] bg-[#141C18] text-[13px] text-[#C6D1CC] flex items-center justify-center gap-2"
            >
              <LogIn className="w-3.5 h-3.5" /> Portal Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
