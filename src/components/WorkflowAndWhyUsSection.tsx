import { useState, type CSSProperties } from 'react';
import {
  RefreshCw,
  BarChart3,
  ArrowLeft,
  ArrowRight,
  Clock,
  GitBranch,
  Coins,
  Hourglass,
  ThumbsUp,
} from 'lucide-react';
import { VMODEL_STAGES, WHY_CHOOSE_US_STATS } from '../data/zebeyondData';
import { useCardReveal } from '../hooks/useCardReveal';

interface WorkflowAndWhyUsSectionProps {
  onBookDemo: () => void;
}

/* Exact SVG polygon geometry for all 9 nodes in the V-Model (matching Image 2) */
const VMODEL_GEOMETRY: Record<
  string,
  { points: string; cx: number; cy: number; anchorTop: [number, number] }
> = {
  'market-study': {
    points: '32,76 196,76 218,136 54,136',
    cx: 125,
    cy: 110,
    anchorTop: [114, 76],
  },
  'concept-exploration': {
    points: '204,76 368,76 390,136 226,136',
    cx: 297,
    cy: 110,
    anchorTop: [286, 76],
  },
  'system-specification': {
    points: '229,144 393,144 415,204 251,204',
    cx: 322,
    cy: 178,
    anchorTop: [311, 144],
  },
  'component-specification': {
    points: '254,212 418,212 440,272 276,272',
    cx: 347,
    cy: 246,
    anchorTop: [336, 212],
  },
  'detailed-design': {
    points: '279,280 721,280 699,340 301,340',
    cx: 500,
    cy: 314,
    anchorTop: [500, 280],
  },
  'component-integration': {
    points: '582,212 746,212 724,272 560,272',
    cx: 653,
    cy: 246,
    anchorTop: [664, 212],
  },
  'system-verification': {
    points: '607,144 771,144 749,204 585,204',
    cx: 678,
    cy: 178,
    anchorTop: [689, 144],
  },
  'acceptance-test': {
    points: '632,76 796,76 774,136 610,136',
    cx: 703,
    cy: 110,
    anchorTop: [714, 76],
  },
  'product-maintenance': {
    points: '804,76 968,76 946,136 782,136',
    cx: 875,
    cy: 110,
    anchorTop: [886, 76],
  },
};

function WhyStatIcon({ type }: { type: 'clock' | 'workflow' | 'co2' | 'hourglass' }) {
  const cls = 'w-5 h-5 text-[#9AA8A1] transition-colors duration-300 group-hover:text-[#35E6A0]';
  switch (type) {
    case 'clock':
      return <Clock className={cls} strokeWidth={1.6} />;
    case 'workflow':
      return <GitBranch className={cls} strokeWidth={1.6} />;
    case 'co2':
      return <Coins className={cls} strokeWidth={1.6} />;
    case 'hourglass':
      return <Hourglass className={cls} strokeWidth={1.6} />;
  }
}

export function WorkflowAndWhyUsSection({
  onBookDemo,
}: WorkflowAndWhyUsSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(1); // Default: Concept exploration
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { ref: calloutRef, visible: calloutVisible } = useCardReveal<HTMLDivElement>();
  const { ref: whyUsRef, visible: whyUsVisible } = useCardReveal<HTMLDivElement>();
  const activeStage = VMODEL_STAGES[activeIndex];
  const activeGeom = VMODEL_GEOMETRY[activeStage.id];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? VMODEL_STAGES.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev === VMODEL_STAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="workflow"
      className="relative bg-[#0B100E] text-white py-20 lg:py-28 overflow-hidden"
    >
      {/* Architectural grid */}
      <div className="absolute inset-0 zb-grid-dark pointer-events-none" />

      {/* Subtle emerald atmospheric bloom */}
      <div
        className="pointer-events-none absolute left-1/2 top-[28%] -translate-x-1/2 w-[780px] h-[340px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(53,230,160,0.45) 0%, rgba(16,90,62,0.2) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* THE CONCEPT PHASE Heading */}
        <div className="text-center max-w-[760px] mx-auto">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D8C85]">
            <RefreshCw className="w-3.5 h-3.5 text-[#35E6A0]/80" />
            <span>THE CONCEPT PHASE</span>
          </div>

          <h2 className="mt-4 text-[30px] sm:text-[40px] lg:text-[46px] font-medium tracking-[-0.028em] leading-[1.15] text-white">
            Use ePOP in <span className="text-[#35E6A0]">engineering</span> - from
            concept exploration to{' '}
            <span className="text-[#35E6A0]">component</span> specification
          </h2>
        </div>

        {/* Interactive Step Controls + Callout Card (Matching Image 2 & Mobile Image 4) */}
        <div className="mt-10 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-5">
            <button
              onClick={handlePrev}
              aria-label="Previous engineering phase"
              className="w-8 h-8 rounded-[6px] border border-white/[0.1] bg-[#131A17] hover:border-[#35E6A0]/50 hover:text-[#35E6A0] text-[#9AA8A1] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[12px] font-mono text-[#9AA8A1] min-w-[44px] text-center">
              {activeStage.step}–{VMODEL_STAGES.length}
            </span>
            <button
              onClick={handleNext}
              aria-label="Next engineering phase"
              className="w-8 h-8 rounded-[6px] border border-white/[0.1] bg-[#131A17] hover:border-[#35E6A0]/50 hover:text-[#35E6A0] text-[#9AA8A1] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            ref={calloutRef}
            className={`zb-reveal ${
              calloutVisible ? 'zb-reveal-visible' : ''
            } zb-card-dark w-full max-w-[540px] rounded-[10px] border border-white/[0.1] bg-[#121916]/90 backdrop-blur-md p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)]`}
          >
            <div key={activeStage.id} className="zb-card-swap relative z-10">
              <div className="flex items-center justify-between gap-3">
                <div className="w-9 h-9 rounded-[7px] border border-white/[0.12] bg-[#18211D] flex items-center justify-center text-[#35E6A0]">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-medium text-[#35E6A0] bg-[#35E6A0]/10 border border-[#35E6A0]/25 px-2.5 py-1 rounded-full">
                  {activeStage.metric}
                </span>
              </div>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.62] text-[#D7E0DC]">
                {activeStage.calloutText}
              </p>
            </div>
          </div>
        </div>

        {/* Full 9-Node Interactive V-Model Diagram */}
        <div className="mt-4 overflow-x-auto pb-2">
          <div className="min-w-[820px] max-w-[1120px] mx-auto">
            <svg viewBox="0 0 1000 365" className="w-full h-auto select-none" fill="none">
              <defs>
                <linearGradient id="vnodeActiveGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#35E6A0" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#14734E" stopOpacity="0.24" />
                </linearGradient>
                <linearGradient id="vnodeIdleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#17201C" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#101714" stopOpacity="0.88" />
                </linearGradient>
                <filter id="vnodeGlow" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="7" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Glowing connector line from top callout card to active node */}
              <line
                x1="500"
                y1="0"
                x2={activeGeom.anchorTop[0]}
                y2={activeGeom.anchorTop[1]}
                stroke="#35E6A0"
                strokeWidth="1.2"
                strokeOpacity="0.7"
              />
              <circle
                cx={activeGeom.anchorTop[0]}
                cy={activeGeom.anchorTop[1]}
                r="3.5"
                fill="#35E6A0"
              />

              {/* Subtle dashed verification links across left & right V arms */}
              <line
                x1="395"
                y1="106"
                x2="605"
                y2="106"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 5"
              />
              <line
                x1="420"
                y1="174"
                x2="580"
                y2="174"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 5"
              />
              <line
                x1="445"
                y1="242"
                x2="555"
                y2="242"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 5"
              />

              {/* Render all 9 V-Model Nodes */}
              {VMODEL_STAGES.map((stage, idx) => {
                const geom = VMODEL_GEOMETRY[stage.id];
                const isActive = idx === activeIndex;
                const isHighlighted = isActive || hoveredIndex === idx;
                return (
                  <g
                    key={stage.id}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="cursor-pointer group zb-vmodel-node"
                  >
                    <polygon
                      points={geom.points}
                      fill={isHighlighted ? 'url(#vnodeActiveGrad)' : 'url(#vnodeIdleGrad)'}
                      stroke={isHighlighted ? '#35E6A0' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={isHighlighted ? '1.8' : '1'}
                      filter={isHighlighted ? 'url(#vnodeGlow)' : undefined}
                    />
                    <text
                      x={geom.cx}
                      y={geom.cy}
                      textAnchor="middle"
                      fill={isHighlighted ? '#FFFFFF' : '#9AA8A1'}
                      fontSize="12.5"
                      fontWeight={isHighlighted ? '600' : '400'}
                      fontFamily="Inter, sans-serif"
                    >
                      {stage.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* WHY CHOOSE US Hairline-Divided Dark Bento Box (Matching Image 2 bottom half) */}
        <div
          id="why-us"
          ref={whyUsRef}
          className={`zb-reveal ${
            whyUsVisible ? 'zb-reveal-visible' : ''
          } zb-card-surface mt-20 lg:mt-24 rounded-[12px] border border-white/[0.08] bg-[#121815] overflow-hidden grid grid-cols-1 lg:grid-cols-12`}
        >
          {/* Left Narrative Cell */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.07]">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D8C85]">
                <ThumbsUp className="w-3.5 h-3.5 text-[#35E6A0]/80" />
                <span>WHY CHOOSE US</span>
              </div>

              <h3 className="mt-4 text-[30px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.15] text-white">
                Accelerate electrification{' '}
                <span className="text-[#35E6A0]">with confidence</span>
              </h3>

              <p className="mt-5 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#98A6A0] max-w-[390px]">
                ePOP helps engineering teams save time, cut costs, and optimize
                power systems with physics-based tools and data-driven
                optimization.
              </p>
            </div>

            <div className="mt-10">
              <button
                onClick={onBookDemo}
                className="bg-[#35E6A0] hover:bg-[#28D892] active:scale-[0.98] text-[#08140F] font-semibold text-[13.5px] px-6 py-3 rounded-[6px] transition-all duration-200 cursor-pointer shadow-[0_0_24px_rgba(53,230,160,0.18)]"
              >
                Book a demo
              </button>
            </div>
          </div>

          {/* Right 2x2 Stats Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2">
            {WHY_CHOOSE_US_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                style={{ '--zb-delay': `${90 + idx * 85}ms` } as CSSProperties}
                className={`group zb-card-cell-dark zb-reveal ${
                  whyUsVisible ? 'zb-reveal-visible' : ''
                } p-8 sm:p-10 flex flex-col justify-between min-h-[210px] hover:bg-[#161F1B] ${
                  idx % 2 === 0 ? 'sm:border-r border-white/[0.07]' : ''
                } ${idx < 2 ? 'border-b border-white/[0.07]' : ''} ${
                  idx === 2 ? 'border-b sm:border-b-0 border-white/[0.07]' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-[8px] border border-white/[0.08] bg-[#161E1B] flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#35E6A0]/45 group-hover:bg-[#1A2A23] group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_22px_rgba(53,230,160,0.16)]">
                  <WhyStatIcon type={stat.icon} />
                </div>

                <div className="mt-10">
                  <div className="text-[22px] sm:text-[25px] font-medium tracking-[-0.02em] text-white leading-snug transition-all duration-300 group-hover:text-[#35E6A0] group-hover:translate-x-0.5">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#84938C] transition-colors duration-300 group-hover:text-[#A5B4AD]">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
