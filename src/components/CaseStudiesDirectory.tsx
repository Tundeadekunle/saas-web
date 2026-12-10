import { useState, useMemo, type CSSProperties } from 'react';
import { ArrowRight, ChevronDown, Check, X, ArrowLeft } from 'lucide-react';
import {
  CASE_STUDIES,
  INDUSTRIES,
  INDUSTRY_BADGE_STYLES,
  type IndustryId,
  type CaseStudyItem,
} from '../data/zebeyondData';
import { IsometricVehicleSvg, MovingCaseStudyVisual } from './IconsAndLogos';

interface CaseStudiesDirectoryProps {
  initialIndustries: IndustryId[];
  onBackHome: () => void;
  onSelectCaseStudy: (item: CaseStudyItem) => void;
}

type SortMode = 'newest' | 'industry' | 'tool';

export function CaseStudiesDirectory({
  initialIndustries,
  onBackHome,
  onSelectCaseStudy,
}: CaseStudiesDirectoryProps) {
  const [selectedIndustries, setSelectedIndustries] =
    useState<IndustryId[]>(initialIndustries);
  const [sortBy, setSortBy] = useState<SortMode>('newest');
  const [sortOpen, setSortOpen] = useState(false);

  const toggleIndustry = (id: IndustryId) => {
    setSelectedIndustries((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredStudies = useMemo(() => {
    const base =
      selectedIndustries.length === 0
        ? CASE_STUDIES
        : CASE_STUDIES.filter((cs) => selectedIndustries.includes(cs.industry));

    return [...base].sort((a, b) => {
      if (sortBy === 'industry') return a.industryLabel.localeCompare(b.industryLabel);
      if (sortBy === 'tool') return a.tool.localeCompare(b.tool);
      return b.date.localeCompare(a.date);
    });
  }, [selectedIndustries, sortBy]);

  return (
    <section className="relative min-h-screen zb-directory-glow text-white pt-[108px] pb-24 overflow-hidden">
      <div className="absolute inset-0 zb-grid-dark pointer-events-none" />

      {/* Subtle geometric diagonal engineering line matching Image 1 */}
      <svg
        className="pointer-events-none absolute top-0 right-0 w-[680px] h-[420px] opacity-30"
        viewBox="0 0 680 420"
        fill="none"
      >
        <path
          d="M240 0 L120 420 M240 160 L680 160 M160 280 L680 280"
          stroke="rgba(53,230,160,0.22)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Back link */}
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-[#8E9E97] hover:text-[#35E6A0] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to ZeBeyond overview</span>
        </button>

        {/* Page Title & Sort Bar (Matching Image 1 exact header) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-[42px] sm:text-[52px] font-medium tracking-[-0.03em] leading-[1.06] text-white">
              Case <span className="text-[#35E6A0]">studies</span>
            </h1>
            <p className="mt-3.5 text-[15px] text-[#9BA9A2]">
              Discover how we&apos;ve turned ideas into impactful solutions.
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="relative self-start sm:self-end">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#CDD6D2] hover:text-white px-3.5 py-2 rounded-[7px] bg-[#131A17]/90 border border-white/[0.1] cursor-pointer"
            >
              <span>
                Sort by:{' '}
                <span className="text-[#35E6A0] capitalize">{sortBy}</span>
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#8D9C95]" />
            </button>

            {sortOpen && (
              <div className="zb-dropdown-card absolute right-0 mt-2 w-[170px] rounded-[8px] bg-[#121916] border border-white/[0.12] shadow-2xl p-1 z-30">
                {(
                  [
                    { id: 'newest', label: 'Newest first' },
                    { id: 'industry', label: 'Industry (A–Z)' },
                    { id: 'tool', label: 'Solution tool' },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setSortBy(option.id);
                      setSortOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-[6px] text-[12.5px] transition-colors cursor-pointer ${
                      sortBy === option.id
                        ? 'bg-[#35E6A0]/15 text-[#35E6A0]'
                        : 'text-[#C6D1CC] hover:bg-white/[0.06]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Active Filter Chips (Mobile + Quick Clear bar matching Video 1 mobile overlay) */}
        {selectedIndustries.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {selectedIndustries.map((id) => {
              const ind = INDUSTRIES.find((i) => i.id === id);
              return (
                <button
                  key={id}
                  onClick={() => toggleIndustry(id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#15241E] border border-[#35E6A0]/35 text-[12px] text-[#35E6A0] cursor-pointer hover:bg-[#1B3027]"
                >
                  <span>{ind?.label}</span>
                  <X className="w-3 h-3" />
                </button>
              );
            })}
            <button
              onClick={() => setSelectedIndustries([])}
              className="text-[12px] text-[#98A6A0] hover:text-white underline underline-offset-4 ml-1 cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Sidebar + 4x3 Grid Layout (Exact Match to Image 1) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left 12-Industry Filter Sidebar */}
          <aside className="lg:col-span-3 zb-card-enter zb-card-surface rounded-[10px] bg-[#121815]/95 border border-white/[0.08] p-5">
            <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.07]">
              <h2 className="text-[13.5px] font-medium text-[#E5ECE9]">
                Choose industry:
              </h2>
              {selectedIndustries.length > 0 && (
                <button
                  onClick={() => setSelectedIndustries([])}
                  className="text-[11px] text-[#35E6A0] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
              {INDUSTRIES.map((ind) => {
                const checked = selectedIndustries.includes(ind.id);
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => toggleIndustry(ind.id)}
                    className={`flex items-center gap-2.5 px-2 py-1.5 rounded-[6px] text-left transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#35E6A0]/10 text-white'
                        : 'text-[#9BA8A2] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#35E6A0] border-[#35E6A0] text-[#08140F]'
                          : 'border-white/[0.22] bg-transparent'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span className="text-[13px] truncate">{ind.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right 4-Column Case Studies Grid */}
          <div className="lg:col-span-9">
            {filteredStudies.length === 0 ? (
              <div className="zb-card-swap rounded-[10px] border border-white/[0.08] bg-[#121815] p-12 text-center">
                <p className="text-[15px] text-[#9BA9A2]">
                  No published case studies match the selected industry filters yet.
                </p>
                <button
                  onClick={() => setSelectedIndustries([])}
                  className="mt-4 px-4 py-2 rounded-[6px] bg-[#35E6A0] hover:bg-[#28D892] text-[#08140F] text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Show all 12 case studies
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {filteredStudies.map((item, idx) => {
                  const badge = INDUSTRY_BADGE_STYLES[item.industry];
                  return (
                    <article
                      key={`${sortBy}-${item.id}`}
                      onClick={() => onSelectCaseStudy(item)}
                      style={{ '--zb-delay': `${Math.min(idx, 11) * 45}ms` } as CSSProperties}
                      className="group zb-card-dark zb-card-enter rounded-[10px] bg-[#141A17] border border-white/[0.07] hover:border-[#35E6A0]/45 p-4 flex flex-col justify-between cursor-pointer"
                    >
                      <div className="relative z-10">
                        <div className="h-[108px] flex items-center justify-center overflow-hidden">
                          {item.image ? (
                            <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-translate-y-1">
                              <MovingCaseStudyVisual
                                industry={item.industry}
                                src={item.image}
                                alt={item.title}
                                className="w-[140px] h-[102px]"
                              />
                            </div>
                          ) : (
                            <IsometricVehicleSvg
                              type={item.svgVehicle || 'cv'}
                              className="w-[130px] h-[94px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-translate-y-1"
                            />
                          )}
                        </div>

                        {/* Dual Tool + Color-Coded Industry Badge */}
                        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded-[4px] bg-[#1E2622] border border-white/[0.06] text-[9px] font-semibold uppercase tracking-[0.06em] text-[#95A49D] transition-colors duration-300 group-hover:border-white/[0.14]">
                            {item.tool}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded-[4px] border text-[9px] font-semibold uppercase tracking-[0.06em] ${badge.bg} ${badge.text} ${badge.border}`}
                          >
                            {item.industryLabel}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[14px] font-medium text-[#EFF4F2] leading-snug group-hover:text-[#35E6A0] transition-colors duration-300 line-clamp-2">
                          {item.title}
                        </h3>
                      </div>

                      <div className="relative z-10 mt-5 pt-2.5 border-t border-white/[0.06] inline-flex items-center gap-1.5 text-[12px] font-medium text-[#35E6A0]">
                        <span>Read case study</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
