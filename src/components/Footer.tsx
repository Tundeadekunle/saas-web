import { ZeBeyondLogo } from './IconsAndLogos';
import type { AppView } from './Navbar';

interface FooterProps {
  onNavigateView: (view: AppView, sectionId?: string) => void;
  onSelectSolutionTab: (tab: 'concept' | 'pro' | 'benchmarking') => void;
  onOpenQuote: (context?: string) => void;
}

export function Footer({
  onNavigateView,
  onSelectSolutionTab,
  onOpenQuote,
}: FooterProps) {
  return (
    <footer className="bg-[#080C0A] border-t border-white/[0.07] text-[#8E9D96]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          <div className="md:col-span-5">
            <ZeBeyondLogo dark />
            <p className="mt-4 text-[13.5px] leading-[1.65] max-w-[340px] text-[#7F8F88]">
              Advanced physics-based powertrain simulation platform connecting
              material properties with system-level performance across electric,
              hybrid, and conventional architectures.
            </p>
            <button
              onClick={() => onOpenQuote('Request a quote')}
              className="mt-6 bg-[#35E6A0] hover:bg-[#28D892] text-[#08140F] font-semibold text-[13px] px-5 py-2.5 rounded-[6px] transition-colors cursor-pointer"
            >
              Request a quote
            </button>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Solutions
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <button
                  onClick={() => {
                    onSelectSolutionTab('concept');
                    onNavigateView('home', 'solutions');
                  }}
                  className="hover:text-[#35E6A0] transition-colors cursor-pointer"
                >
                  ePOP Concept
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectSolutionTab('pro');
                    onNavigateView('home', 'solutions');
                  }}
                  className="hover:text-[#35E6A0] transition-colors cursor-pointer"
                >
                  ePOP Pro
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectSolutionTab('benchmarking');
                    onNavigateView('home', 'solutions');
                  }}
                  className="hover:text-[#35E6A0] transition-colors cursor-pointer"
                >
                  Benchmarking
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Platform
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <button
                  onClick={() => {
                    onNavigateView('case-studies');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#35E6A0] transition-colors cursor-pointer"
                >
                  Case studies
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('home', 'workflow')}
                  className="hover:text-[#35E6A0] transition-colors cursor-pointer"
                >
                  The Concept Phase
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('home', 'plans')}
                  className="hover:text-[#35E6A0] transition-colors cursor-pointer"
                >
                  Plans &amp; Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('home', 'blog')}
                  className="hover:text-[#35E6A0] transition-colors cursor-pointer"
                >
                  Engineering Blog
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Standards &amp; Trust
            </h4>
            <div className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#35E6A0]" />
                <span>ISO Certified Quality Standards</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#35E6A0]" />
                <span>Tier-1 OEM Validated Models</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#35E6A0]" />
                <span>A2MAC1 XEV Benchmarking Partner</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#66766F]">
          <div>&copy; {new Date().getFullYear()} ZeBeyond. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <span>Privacy Policy</span>
            <span>Security</span>
            <span>ISO Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
