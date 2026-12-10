import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SOLUTION_TABS,
  CASE_STUDIES,
  INDUSTRY_BADGE_STYLES,
  type CaseStudyItem,
} from '../data/zebeyondData';
import { IsometricVehicleSvg, MovingCaseStudyVisual } from './IconsAndLogos';
import { useCardReveal } from '../hooks/useCardReveal';

interface SolutionsSectionProps {
  activeTab: 'concept' | 'pro' | 'benchmarking';
  onTabChange: (tab: 'concept' | 'pro' | 'benchmarking') => void;
  onViewAllCaseStudies: () => void;
  onSelectCaseStudy: (item: CaseStudyItem) => void;
}

function CapabilityIcon({
  type,
}: {
  type: 'cycle' | 'library' | 'compare' | 'decision';
}) {
  switch (type) {
    case 'cycle':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
          <circle cx="18" cy="18" r="11" stroke="#6F7F78" strokeWidth="1.5" strokeDasharray="56 12" />
          <path d="M13 21v-4M18 21v-7M23 21v-5" stroke="#26B882" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'library':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
          <rect x="8" y="9" width="20" height="18" rx="3" stroke="#6F7F78" strokeWidth="1.5" />
          <path d="M8 15h20" stroke="#6F7F78" strokeWidth="1.5" />
          <path d="M18 15v12" stroke="#26B882" strokeWidth="1.5" />
          <circle cx="13" cy="12" r="1.2" fill="#26B882" />
        </svg>
      );
    case 'compare':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
          <path d="M9 13h7l4 10h7" stroke="#6F7F78" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 23h7l4-10h7" stroke="#26B882" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 10l3 3-3 3M24 20l3 3-3 3" stroke="#26B882" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'decision':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
          <ellipse cx="18" cy="12" rx="8" ry="3.2" stroke="#6F7F78" strokeWidth="1.5" />
          <path d="M10 12v7c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-7" stroke="#6F7F78" strokeWidth="1.5" />
          <path d="M13 26.5h10M18 22.2v4.3" stroke="#26B882" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SolutionsSection({
  activeTab,
  onTabChange,
  onViewAllCaseStudies,
  onSelectCaseStudy,
}: SolutionsSectionProps) {
  const { ref: capsRef, visible: capsVisible } = useCardReveal<HTMLDivElement>();
  const { ref: casesRef, visible: casesVisible } = useCardReveal<HTMLDivElement>();

  const currentSolution =
    SOLUTION_TABS.find((t) => t.id === activeTab) || SOLUTION_TABS[0];

  const featuredCases = currentSolution.caseStudyIds
    .map((id) => CASE_STUDIES.find((c) => c.id === id))
    .filter((c): c is CaseStudyItem => Boolean(c));

  return (
    <section
      id="solutions"
      className="bg-[#F6F8F7] text-[#111916] py-20 lg:py-28 border-t border-[#DCE3E0]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Segmented Solution Tabs Bar (Matching Image 5 exact expanding active tab) */}
        <div className="flex flex-col sm:flex-row rounded-[8px] border border-[#DCE3E0] bg-white overflow-hidden">
          {SOLUTION_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`text-left px-5 py-3.5 text-[13.5px] transition-all duration-300 cursor-pointer border-b sm:border-b-0 sm:border-r last:border-r-0 last:border-b-0 border-[#DCE3E0] flex items-center justify-between ${
                  isActive
                    ? 'sm:flex-[2.4] bg-[#E5ECE9] text-[#0E1713] font-semibold'
                    : 'sm:flex-1 bg-white hover:bg-[#F2F6F4] text-[#66766F] font-medium'
                }`}
              >
                <span>
                  <span className="font-mono text-[12px] mr-1.5 text-[#229D70]">
                    {tab.code} /
                  </span>
                  {tab.name}
                </span>
                {isActive && (
                  <span className="hidden lg:inline-block text-[11.5px] font-normal text-[#566760] truncate max-w-[320px]">
                    {tab.tagline}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 03 KEY CAPABILITIES */}
        <div className="mt-12">
          <div className="inline-flex items-center gap-2">
            <span className="bg-[#121A17] text-white text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-[4px]">
              03
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#63736C]">
              KEY CAPABILITIES
            </span>
          </div>

          <h2 className="mt-3 text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] text-[#111916]">
            Behind the solution - main functions
          </h2>

          {/* 4-Column Spaced Capability Cards */}
          <div
            ref={capsRef}
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
          >
            {currentSolution.capabilities.map((cap, idx) => (
              <div
                key={`${activeTab}-${cap.title}`}
                style={{ '--zb-delay': `${idx * 75}ms` } as CSSProperties}
                className={`group zb-card-light zb-reveal ${
                  capsVisible ? 'zb-reveal-visible' : ''
                } rounded-[10px] border border-[#DCE3E0] bg-[#EBF0EE] hover:bg-[#E2EAE6] hover:border-[#26B882]/45 p-6 sm:p-7 flex flex-col justify-between min-h-[210px] shadow-[0_10px_28px_rgba(14,32,24,0.04)]`}
              >
                <div className="w-fit transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-translate-y-0.5">
                  <CapabilityIcon type={cap.icon} />
                </div>
                <div className="mt-10">
                  <h3 className="text-[15.5px] font-medium text-[#111916] leading-snug transition-colors duration-300 group-hover:text-[#1A8F63]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.55] text-[#5B6B64] transition-colors duration-300 group-hover:text-[#3C4C45]">
                    {cap.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 04 CASE STUDIES */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2">
                <span className="bg-[#121A17] text-white text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-[4px]">
                  04
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#63736C]">
                  CASE STUDIES
                </span>
              </div>
              <h2 className="mt-3 text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] text-[#111916]">
                Practical examples and proven results
              </h2>
            </div>

            <button
              onClick={onViewAllCaseStudies}
              className="self-start sm:self-auto px-4 py-2.5 rounded-[6px] border border-[#CFD8D4] bg-white hover:border-[#24AD7A] hover:text-[#1A8F63] text-[#1D2823] text-[13px] font-medium transition-colors cursor-pointer"
            >
              View all case studies
            </button>
          </div>

          {/* 4 Dark Case Study Cards (Matching Image 5 bottom row) */}
          <div
            ref={casesRef}
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
          >
            {featuredCases.map((item, idx) => {
              const badge = INDUSTRY_BADGE_STYLES[item.industry];
              return (
                <article
                  key={`${activeTab}-${item.id}`}
                  onClick={() => onSelectCaseStudy(item)}
                  style={{ '--zb-delay': `${idx * 80}ms` } as CSSProperties}
                  className={`group zb-card-dark zb-reveal ${
                    casesVisible ? 'zb-reveal-visible' : ''
                  } rounded-[10px] bg-[#141A17] border border-white/[0.08] hover:border-[#35E6A0]/45 p-5 flex flex-col justify-between cursor-pointer shadow-[0_12px_30px_rgba(10,20,15,0.12)]`}
                >
                  <div className="relative z-10">
                    <div className="h-[118px] flex items-center justify-center overflow-hidden">
                      {item.image ? (
                        <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-translate-y-1">
                          <MovingCaseStudyVisual
                            industry={item.industry}
                            src={item.image}
                            alt={item.title}
                            className="w-[148px] h-[108px]"
                          />
                        </div>
                      ) : (
                        <IsometricVehicleSvg
                          type={item.svgVehicle || 'cv'}
                          className="w-[138px] h-[98px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-translate-y-1"
                        />
                      )}
                    </div>

                    {/* Dual Tool + Industry Badges */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#1E2622] border border-white/[0.06] text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#9AA8A1] transition-colors duration-300 group-hover:border-white/[0.14]">
                        {item.tool}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-[4px] border text-[9.5px] font-semibold uppercase tracking-[0.07em] ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        {item.industryLabel}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[15px] font-medium text-white leading-snug group-hover:text-[#35E6A0] transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>

                  <div className="relative z-10 mt-6 pt-3 border-t border-white/[0.06] inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#35E6A0]">
                    <span>Read case study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
