import { useState, type CSSProperties } from 'react';
import { HERO_SECTORS, type IndustryId } from '../data/zebeyondData';
import { useCardReveal } from '../hooks/useCardReveal';

interface HeroSectionProps {
  onContactClick: () => void;
  onViewDemoClick: () => void;
  onSectorClick: (industry: IndustryId) => void;
}

const HERO_NODES = [
  {
    id: 'market',
    label: 'Market study,\nBenchmarking',
    metric: '180+ benchmarked XEV baselines',
  },
  {
    id: 'concept',
    label: 'Concept\nexploration',
    metric: '100+ architectures evaluated in <30 min',
  },
  {
    id: 'system',
    label: 'System\nspecification',
    metric: 'Balanced range, TCO & thermal envelopes',
  },
  {
    id: 'component',
    label: 'Component\nspecification',
    metric: 'Physics-validated Tier-1 supplier targets',
  },
];

export function HeroSection({
  onContactClick,
  onViewDemoClick,
  onSectorClick,
}: HeroSectionProps) {
  const [activeNode, setActiveNode] = useState<string>('concept');
  const { ref: sectorStripRef, visible: sectorsVisible } = useCardReveal<HTMLDivElement>({
    threshold: 0.05,
    rootMargin: '0px',
  });

  const activeInfo = HERO_NODES.find((n) => n.id === activeNode) || HERO_NODES[1];

  return (
    <section className="relative overflow-hidden zb-hero-glow pt-[92px] pb-14 lg:pt-[118px] lg:pb-16">
      {/* Architectural grid overlay */}
      <div className="absolute inset-0 zb-grid-dark pointer-events-none" />

      {/* Ambient emerald bloom behind hero V-model */}
      <div
        className="pointer-events-none absolute right-[6%] top-[12%] w-[520px] h-[440px] rounded-full blur-[110px] opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(53,230,160,0.42) 0%, rgba(16,95,65,0.22) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[430px] lg:min-h-[470px]">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-6">
            <h1 className="text-[42px] sm:text-[54px] lg:text-[62px] font-medium tracking-[-0.03em] leading-[1.06] text-white">
              Size and{' '}
              <span className="text-[#35E6A0]">simulate</span>
              <br />
              <span className="text-[#35E6A0]">power</span> systems fast
            </h1>

            <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#A2B1AA] max-w-[465px] font-normal">
              Generate application-specific answers and demonstrate performance with
              unprecedented speed and fidelity.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                onClick={onContactClick}
                className="bg-[#35E6A0] hover:bg-[#28D892] active:scale-[0.99] text-[#08140F] font-semibold text-[14px] px-7 py-3.5 rounded-[7px] transition-all shadow-[0_0_28px_rgba(53,230,160,0.22)] cursor-pointer"
              >
                Contact us
              </button>
              <button
                onClick={onViewDemoClick}
                className="bg-[#121916]/85 hover:bg-[#19241F] border border-white/[0.15] hover:border-[#35E6A0]/40 text-white font-medium text-[14px] px-7 py-3.5 rounded-[7px] transition-all cursor-pointer"
              >
                View demo
              </button>
            </div>
          </div>

          {/* Right Interactive Glowing Isometric V-Model Diagram */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full max-w-[600px] ml-auto">
              <svg
                viewBox="0 0 580 350"
                className="w-full h-auto overflow-visible select-none"
                fill="none"
              >
                <defs>
                  <linearGradient id="heroActiveFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#35E6A0" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#14734E" stopOpacity="0.18" />
                  </linearGradient>
                  <linearGradient id="heroIdleFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.045" />
                    <stop offset="100%" stopColor="#35E6A0" stopOpacity="0.02" />
                  </linearGradient>
                  <filter id="emeraldGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Faint right ascending V-arm wireframe blocks (matching Dribbble hero right edge) */}
                <g opacity="0.52">
                  <polygon
                    points="385,200 505,200 526,262 406,262"
                    fill="url(#heroIdleFill)"
                    stroke="rgba(53,230,160,0.18)"
                    strokeWidth="1"
                  />
                  <polygon
                    points="415,134 535,134 556,196 436,196"
                    fill="url(#heroIdleFill)"
                    stroke="rgba(53,230,160,0.16)"
                    strokeWidth="1"
                  />
                  <polygon
                    points="445,68 565,68 586,130 466,130"
                    fill="url(#heroIdleFill)"
                    stroke="rgba(53,230,160,0.14)"
                    strokeWidth="1"
                  />
                </g>

                {/* Bottom V-apex connecting block */}
                <polygon
                  points="232,266 490,266 470,324 252,324"
                  fill="url(#heroIdleFill)"
                  stroke="rgba(53,230,160,0.22)"
                  strokeWidth="1"
                />

                {/* Horizontal subtle connector guidelines */}
                <line
                  x1="312"
                  y1="164"
                  x2="424"
                  y2="164"
                  stroke="rgba(53,230,160,0.14)"
                  strokeDasharray="3 4"
                />
                <line
                  x1="342"
                  y1="230"
                  x2="394"
                  y2="230"
                  stroke="rgba(53,230,160,0.14)"
                  strokeDasharray="3 4"
                />

                {/* 1. Market study, Benchmarking (Top-Left Parallelogram) */}
                <g
                  onClick={() => setActiveNode('market')}
                  onMouseEnter={() => setActiveNode('market')}
                  className="cursor-pointer transition-all duration-300"
                >
                  <polygon
                    points="18,68 172,68 194,130 40,130"
                    fill={activeNode === 'market' ? 'url(#heroActiveFill)' : 'url(#heroIdleFill)'}
                    stroke={activeNode === 'market' ? '#35E6A0' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={activeNode === 'market' ? '1.6' : '1'}
                    filter={activeNode === 'market' ? 'url(#emeraldGlow)' : undefined}
                  />
                  <text
                    x="105"
                    y="96"
                    textAnchor="middle"
                    fill={activeNode === 'market' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="12.5"
                    fontWeight="500"
                    fontFamily="Inter, sans-serif"
                  >
                    Market study,
                  </text>
                  <text
                    x="105"
                    y="113"
                    textAnchor="middle"
                    fill={activeNode === 'market' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="12.5"
                    fontWeight="500"
                    fontFamily="Inter, sans-serif"
                  >
                    Benchmarking
                  </text>
                </g>

                {/* 2. Concept exploration (Top-Right Active Glowing Emerald Parallelogram) */}
                <g
                  onClick={() => setActiveNode('concept')}
                  onMouseEnter={() => setActiveNode('concept')}
                  className="cursor-pointer transition-all duration-300"
                >
                  <polygon
                    points="178,68 332,68 354,130 200,130"
                    fill={activeNode === 'concept' ? 'url(#heroActiveFill)' : 'url(#heroIdleFill)'}
                    stroke={activeNode === 'concept' ? '#35E6A0' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={activeNode === 'concept' ? '1.8' : '1'}
                    filter={activeNode === 'concept' ? 'url(#emeraldGlow)' : undefined}
                  />
                  <text
                    x="266"
                    y="96"
                    textAnchor="middle"
                    fill={activeNode === 'concept' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    Concept
                  </text>
                  <text
                    x="266"
                    y="113"
                    textAnchor="middle"
                    fill={activeNode === 'concept' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    exploration
                  </text>
                </g>

                {/* 3. System specification */}
                <g
                  onClick={() => setActiveNode('system')}
                  onMouseEnter={() => setActiveNode('system')}
                  className="cursor-pointer transition-all duration-300"
                >
                  <polygon
                    points="202,134 356,134 378,196 224,196"
                    fill={activeNode === 'system' ? 'url(#heroActiveFill)' : 'url(#heroIdleFill)'}
                    stroke={activeNode === 'system' ? '#35E6A0' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={activeNode === 'system' ? '1.6' : '1'}
                    filter={activeNode === 'system' ? 'url(#emeraldGlow)' : undefined}
                  />
                  <text
                    x="290"
                    y="162"
                    textAnchor="middle"
                    fill={activeNode === 'system' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="12.5"
                    fontWeight="500"
                    fontFamily="Inter, sans-serif"
                  >
                    System
                  </text>
                  <text
                    x="290"
                    y="179"
                    textAnchor="middle"
                    fill={activeNode === 'system' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="12.5"
                    fontWeight="500"
                    fontFamily="Inter, sans-serif"
                  >
                    specification
                  </text>
                </g>

                {/* 4. Component specification */}
                <g
                  onClick={() => setActiveNode('component')}
                  onMouseEnter={() => setActiveNode('component')}
                  className="cursor-pointer transition-all duration-300"
                >
                  <polygon
                    points="226,200 380,200 402,262 248,262"
                    fill={
                      activeNode === 'component' ? 'url(#heroActiveFill)' : 'url(#heroIdleFill)'
                    }
                    stroke={activeNode === 'component' ? '#35E6A0' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={activeNode === 'component' ? '1.6' : '1'}
                    filter={activeNode === 'component' ? 'url(#emeraldGlow)' : undefined}
                  />
                  <text
                    x="314"
                    y="228"
                    textAnchor="middle"
                    fill={activeNode === 'component' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="12.5"
                    fontWeight="500"
                    fontFamily="Inter, sans-serif"
                  >
                    Component
                  </text>
                  <text
                    x="314"
                    y="245"
                    textAnchor="middle"
                    fill={activeNode === 'component' ? '#FFFFFF' : '#B7C4BE'}
                    fontSize="12.5"
                    fontWeight="500"
                    fontFamily="Inter, sans-serif"
                  >
                    specification
                  </text>
                </g>
              </svg>

              {/* Subtle live telemetry pill reflecting hovered V-model block */}
              <div className="mt-1 flex justify-end">
                <div
                  key={activeNode}
                  className="zb-card-swap inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111A16]/90 border border-[#35E6A0]/25 text-[11.5px] text-[#B8CBC2] shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#35E6A0] shadow-[0_0_8px_#35E6A0] animate-pulse" />
                  <span>{activeInfo.metric}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 6-Column Sector Strip */}
        <div
          ref={sectorStripRef}
          className="mt-12 lg:mt-16 rounded-[10px] border border-white/[0.08] bg-[#141A17] overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 divide-x divide-white/[0.06] shadow-[0_24px_60px_rgba(0,0,0,0.45)] zb-card-surface"
        >
          {HERO_SECTORS.map((sector, idx) => (
            <button
              key={sector.id}
              onClick={() => onSectorClick(sector.id)}
              style={{ '--zb-delay': `${idx * 65}ms` } as CSSProperties}
              className={`group zb-card-cell-dark zb-reveal ${
                sectorsVisible ? 'zb-reveal-visible' : ''
              } relative flex flex-col justify-between p-4 pt-5 pb-4 text-left bg-[#141A17] hover:bg-[#19221E] cursor-pointer`}
            >
              <div className="h-[104px] flex items-center justify-center overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.label}
                  className="w-[132px] h-[98px] object-contain mix-blend-lighten zb-soft-vignette transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-translate-y-1"
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#CDD6D2] group-hover:text-[#35E6A0] transition-colors duration-300">
                  {sector.label}
                </span>
                <span className="text-[11px] text-[#35E6A0] opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
