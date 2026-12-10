import { useState, type CSSProperties } from 'react';
import { Lightbulb, Car, Square } from 'lucide-react';
import {
  PAIN_POINTS,
  PROVING_GROUND_KPIS,
  SCURVE_POINTS,
  type SCurvePoint,
} from '../data/zebeyondData';
import { IsometricVehicleSvg } from './IconsAndLogos';
import { useCardReveal } from '../hooks/useCardReveal';

interface PainPointsAndProvingGroundProps {
  onContactClick: () => void;
}

function PainPointIcon({ type }: { type: 'battery' | 'nodes' | 'speech' }) {
  if (type === 'battery') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
        <rect x="11" y="8" width="14" height="22" rx="3" stroke="#7A8982" strokeWidth="1.6" />
        <path d="M15 5.5h6" stroke="#7A8982" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="14" y="19" width="8" height="4" rx="1" fill="#32C98D" />
        <rect x="14" y="24.5" width="8" height="2.8" rx="1" fill="#32C98D" />
        <rect x="14" y="13.5" width="8" height="3.5" rx="1" stroke="#32C98D" strokeWidth="1.3" />
      </svg>
    );
  }
  if (type === 'nodes') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
        <circle cx="18" cy="18" r="10" stroke="#7A8982" strokeWidth="1.5" strokeDasharray="3.5 3.5" />
        <circle cx="12" cy="14" r="3.2" stroke="#32C98D" strokeWidth="1.6" fill="#EBF0EE" />
        <circle cx="24" cy="15" r="3.2" stroke="#7A8982" strokeWidth="1.6" fill="#EBF0EE" />
        <circle cx="18" cy="24" r="3.2" stroke="#32C98D" strokeWidth="1.6" fill="#EBF0EE" />
        <path d="M14.8 15.2l6.2 0.2M13.8 16.8l3 4.8M22.2 17.6l-2.8 4" stroke="#7A8982" strokeWidth="1.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
      <path
        d="M9 17.5C9 12.25 13.03 8 18 8s9 4.25 9 9.5c0 2.02-.6 3.89-1.62 5.42L27 27l-4.4-1.35A8.7 8.7 0 0 1 18 27c-4.97 0-9-4.25-9-9.5Z"
        stroke="#7A8982"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M21 21l5 5M26 21l-5 5" stroke="#32C98D" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PainPointsAndProvingGround({
  onContactClick,
}: PainPointsAndProvingGroundProps) {
  const [hoveredPoint, setHoveredPoint] = useState<SCurvePoint | null>(null);
  const { ref: painPointsRef, visible: painPointsVisible } = useCardReveal<HTMLDivElement>();
  const { ref: provingGroundRef, visible: provingGroundVisible } = useCardReveal<HTMLDivElement>();

  return (
    <div className="bg-[#F6F8F7] text-[#111916]">
      {/* 1. PAIN POINTS */}
      <section className="relative zb-grid-light py-20 lg:py-28">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-[820px] mx-auto">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D8C85]">
              <Square className="w-3 h-3 text-[#2EB884]" />
              <span>PAIN POINTS</span>
            </div>

            <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[44px] font-medium tracking-[-0.028em] leading-[1.16] text-[#111916]">
              You&apos;re expected to{' '}
              <span className="text-[#2CB682]">deliver fast, accurate answers,</span>{' '}
              but traditional tools can&apos;t keep up with electrification demands
            </h2>
          </div>

          {/* 3-Column Problem Cards */}
          <div
            ref={painPointsRef}
            className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
          >
            {PAIN_POINTS.map((item, idx) => (
              <div
                key={item.id}
                style={{ '--zb-delay': `${idx * 90}ms` } as CSSProperties}
                className={`group zb-card-light zb-reveal ${
                  painPointsVisible ? 'zb-reveal-visible' : ''
                } rounded-[10px] border border-[#DCE3E0] bg-[#EBF0EE] hover:bg-[#E4ECE9] hover:border-[#2CB682]/45 p-7 sm:p-9 flex flex-col justify-between min-h-[210px] shadow-[0_10px_28px_rgba(14,32,24,0.04)]`}
              >
                <div className="w-fit transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-translate-y-0.5">
                  <PainPointIcon type={item.icon} />
                </div>
                <p className="mt-10 text-[15px] leading-[1.58] text-[#28352F] font-normal transition-transform duration-300 group-hover:translate-x-0.5">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR RESPONSE MINT-WASH BANNER */}
      <section className="relative zb-mint-wash border-y border-[#CDE6DC] py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 zb-grid-light opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-[880px] mx-auto px-5 sm:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5D756B]">
            <Lightbulb className="w-3.5 h-3.5 text-[#25A978]" />
            <span>OUR RESPONSE</span>
          </div>

          <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[44px] font-medium tracking-[-0.028em] leading-[1.16] text-[#101A16]">
            ePOP gives you{' '}
            <span className="text-[#23A977]">
              all the power of a team of simulation experts,
            </span>{' '}
            so you can deliver quicker than ever
          </h2>
        </div>
      </section>

      {/* 3. AUTOMOTIVE PROVING GROUND + 2x2 KPI GRID + S-CURVE CHART */}
      <section className="py-16 lg:py-24 bg-[#F6F8F7]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div
            ref={provingGroundRef}
            className={`zb-reveal ${
              provingGroundVisible ? 'zb-reveal-visible' : ''
            } rounded-[10px] border border-[#DCE3E0] bg-[#EFF4F2] overflow-hidden shadow-[0_12px_40px_rgba(14,32,24,0.04)] transition-shadow duration-500 hover:shadow-[0_22px_54px_rgba(14,32,24,0.09)]`}
          >
            {/* Top Bento Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#DCE3E0]">
              {/* Left Narrative Cell */}
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-11 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DCE3E0] bg-[#F3F7F5] transition-colors duration-300 hover:bg-[#F6FAF8]">
                <div>
                  <span className="inline-flex items-center gap-1.5 bg-[#DCF0E7] text-[#22966B] text-[10.5px] font-semibold uppercase tracking-[0.09em] px-2.5 py-1 rounded-[5px]">
                    <Car className="w-3 h-3" />
                    <span>AUTOMOTIVE</span>
                  </span>

                  <p className="mt-5 text-[15px] sm:text-[15.5px] leading-[1.68] text-[#2C3A34] max-w-[520px]">
                    Automotive electrification was our proving ground. As OEMs and
                    Tier-1 tackled powertrain challenges, we built and refined ePOP
                    under the industry&apos;s toughest standards for range, efficiency,
                    and scale — experience now driving faster progress across other
                    sectors.
                  </p>
                </div>

                <div className="mt-9">
                  <button
                    onClick={onContactClick}
                    className="bg-[#35E6A0] hover:bg-[#28D892] active:scale-[0.98] text-[#08140F] font-semibold text-[13.5px] px-6 py-3 rounded-[6px] transition-all duration-200 cursor-pointer"
                  >
                    Contact us
                  </button>
                </div>
              </div>

              {/* Right 2x2 KPI Grid */}
              <div className="lg:col-span-6 grid grid-cols-2 grid-rows-2 bg-[#EEF3F1]">
                {PROVING_GROUND_KPIS.map((kpi, idx) => (
                  <div
                    key={kpi.value}
                    style={{ '--zb-delay': `${100 + idx * 80}ms` } as CSSProperties}
                    className={`group zb-card-cell-light zb-reveal ${
                      provingGroundVisible ? 'zb-reveal-visible' : ''
                    } p-7 sm:p-9 flex flex-col justify-center hover:bg-[#E6EFEA] ${
                      idx % 2 === 0 ? 'border-r border-[#DCE3E0]' : ''
                    } ${idx < 2 ? 'border-b border-[#DCE3E0]' : ''}`}
                  >
                    <div className="text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] text-[#101915] leading-tight transition-all duration-300 group-hover:text-[#1D9468] group-hover:translate-x-0.5">
                      {kpi.value}
                    </div>
                    <div className="mt-2 text-[13px] text-[#63726B] transition-colors duration-300 group-hover:text-[#3A4A43]">
                      {kpi.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom S-Curve Chart Cell */}
            <div className="grid grid-cols-[44px_1fr] bg-[#EFF4F2]">
              {/* Left Vertical Y-Axis */}
              <div className="border-r border-[#DCE3E0] flex flex-col justify-between items-center py-6 select-none bg-[#F3F7F5]">
                <span className="text-[10px] font-medium tracking-[0.14em] text-[#7D8C85] [writing-mode:vertical-rl] rotate-180">
                  HIGH
                </span>
                <span className="text-[10px] font-semibold tracking-[0.16em] text-[#5B6B64] [writing-mode:vertical-rl] rotate-180">
                  SYSTEM EFFICIENCY
                </span>
                <span className="text-[10px] font-medium tracking-[0.14em] text-[#7D8C85] [writing-mode:vertical-rl] rotate-180">
                  LOW
                </span>
              </div>

              {/* Main Interactive S-Curve Canvas */}
              <div className="relative h-[320px] sm:h-[370px] overflow-x-auto overflow-y-hidden">
                <div className="relative min-w-[740px] w-full h-full">
                  {/* Subtle grid lines */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-60"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(16,28,22,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,28,22,0.04) 1px, transparent 1px)',
                      backgroundSize: '12.5% 25%',
                    }}
                  />

                  {/* Smooth SVG S-Curve & Mint Area Wash */}
                  <svg
                    viewBox="0 0 1000 360"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <defs>
                      <linearGradient id="scurveArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#35E6A0" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#35E6A0" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 20 338 C 210 336, 300 285, 420 205 C 540 125, 670 98, 985 92 L 985 360 L 20 360 Z"
                      fill="url(#scurveArea)"
                    />
                    <path
                      d="M 20 338 C 210 336, 300 285, 420 205 C 540 125, 670 98, 985 92"
                      fill="none"
                      stroke="#34CF94"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* 9 Positioned Sector Icons along the S-Curve */}
                  {SCURVE_POINTS.map((point) => {
                    const isHovered = hoveredPoint?.id === point.id;
                    return (
                      <button
                        key={point.id}
                        type="button"
                        onMouseEnter={() => setHoveredPoint(point)}
                        onMouseLeave={() => setHoveredPoint(null)}
                        onFocus={() => setHoveredPoint(point)}
                        onBlur={() => setHoveredPoint(null)}
                        style={{
                          left: `${point.x}%`,
                          top: `${point.y}%`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer focus:outline-none z-10"
                      >
                        <div
                          className={`transition-transform duration-200 ${
                            isHovered ? 'scale-115 -translate-y-1' : 'group-hover:scale-110'
                          }`}
                        >
                          <IsometricVehicleSvg
                            type={point.iconType}
                            className="w-[62px] h-[46px] sm:w-[74px] sm:h-[54px] drop-shadow-[0_6px_10px_rgba(15,30,24,0.12)]"
                          />
                        </div>
                        <span
                          className={`mt-1 text-[11px] sm:text-[11.5px] font-medium whitespace-nowrap transition-colors ${
                            isHovered ? 'text-[#1A9367] font-semibold' : 'text-[#4D5D56]'
                          }`}
                        >
                          {point.label}
                        </span>
                      </button>
                    );
                  })}

                  {/* Hover Tooltip Card */}
                  {hoveredPoint && (
                    <div
                      key={hoveredPoint.id}
                      style={{
                        left: `${Math.min(Math.max(hoveredPoint.x, 18), 80)}%`,
                        top: `${Math.max(hoveredPoint.y - 24, 14)}%`,
                      }}
                      className="zb-tooltip-card pointer-events-none absolute -translate-x-1/2 -translate-y-full z-30 bg-[#0E1613] text-white px-3.5 py-2.5 rounded-[8px] border border-[#35E6A0]/35 shadow-xl min-w-[185px]"
                    >
                      <div className="text-[12px] font-semibold text-[#35E6A0]">
                        {hoveredPoint.label}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-[#C5D1CB] gap-3">
                        <span>Efficiency:</span>
                        <span className="font-medium text-white">
                          {hoveredPoint.efficiency}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[10.5px] text-[#83948C]">
                        {hoveredPoint.platforms}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Horizontal X-Axis */}
              <div className="col-span-2 border-t border-[#DCE3E0] grid grid-cols-[44px_1fr] bg-[#F3F7F5] select-none">
                <div className="border-r border-[#DCE3E0]" />
                <div className="px-6 py-3 flex items-center justify-between text-[10px] font-medium tracking-[0.15em] text-[#7D8C85]">
                  <span>FEW</span>
                  <span className="font-semibold text-[#5B6B64]">
                    NUMBER OF PLATFORMS
                  </span>
                  <span>MANY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
