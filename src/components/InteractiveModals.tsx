import React, { useState, useMemo } from 'react';
import {
  X,
  CheckCircle2,
  Search,
  ArrowRight,
  Sliders,
  Zap,
  Battery,
  Gauge,
  Leaf,
  Lock,
} from 'lucide-react';
import {
  CASE_STUDIES,
  BLOG_PAGES,
  INDUSTRY_BADGE_STYLES,
  type CaseStudyItem,
  type BlogArticle,
} from '../data/zebeyondData';
import {
  IsometricVehicleSvg,
  MovingCaseStudyVisual,
  BlogEngineeringScene,
  ZeBeyondLogo,
} from './IconsAndLogos';

/* 1. Request a Quote / Contact / Book Demo Modal */
export function QuoteModal({
  open,
  context,
  onClose,
}: {
  open: boolean;
  context: string;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    sector: 'Automotive',
    notes: '',
  });

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="zb-modal-backdrop fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="zb-modal-card w-full max-w-[500px] rounded-[12px] bg-[#111815] border border-white/[0.12] p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-5 right-5 w-8 h-8 rounded-[6px] bg-white/[0.05] hover:bg-white/[0.1] text-[#98A6A0] hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#35E6A0]/15 text-[#35E6A0] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="mt-4 text-[22px] font-medium text-white">
              Request received
            </h3>
            <p className="mt-2 text-[14px] text-[#96A49E] max-w-[360px] mx-auto">
              A ZeBeyond powertrain simulation engineer will reach out to{' '}
              <span className="text-white">{form.email}</span> within one business
              day with your custom ePOP session.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 px-6 py-2.5 rounded-[7px] bg-[#35E6A0] text-[#08140F] font-semibold text-[13.5px] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="text-[11px] uppercase tracking-[0.14em] text-[#35E6A0] font-semibold">
              {context || 'Request a quote'}
            </div>
            <h3 className="mt-2 text-[24px] font-medium tracking-[-0.02em] text-white">
              Talk with our simulation team
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#8E9D96]">
              Configure ePOP Concept, ePOP Pro, or A2MAC1 Benchmarking for your
              engineering organization.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] text-[#9BA9A2] mb-1.5">
                    Full name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Lindqvist"
                    className="w-full px-3.5 py-2.5 rounded-[7px] bg-[#0B100E] border border-white/[0.1] focus:border-[#35E6A0] focus:outline-none text-[13.5px] text-white"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#9BA9A2] mb-1.5">
                    Work email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@oem-powertrain.com"
                    className="w-full px-3.5 py-2.5 rounded-[7px] bg-[#0B100E] border border-white/[0.1] focus:border-[#35E6A0] focus:outline-none text-[13.5px] text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] text-[#9BA9A2] mb-1.5">
                    Company
                  </label>
                  <input
                    required
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Nordic Mobility OEM"
                    className="w-full px-3.5 py-2.5 rounded-[7px] bg-[#0B100E] border border-white/[0.1] focus:border-[#35E6A0] focus:outline-none text-[13.5px] text-white"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#9BA9A2] mb-1.5">
                    Primary industry
                  </label>
                  <select
                    value={form.sector}
                    onChange={(e) => setForm({ ...form, sector: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[7px] bg-[#0B100E] border border-white/[0.1] focus:border-[#35E6A0] focus:outline-none text-[13.5px] text-white"
                  >
                    {[
                      'Automotive',
                      'Off-Highway',
                      'Commercial Vehicles (CV)',
                      'Defense',
                      'Stationary Storage',
                      'Aerospace',
                      'Marine',
                      'Robotics & AGV',
                    ].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[12px] text-[#9BA9A2] mb-1.5">
                  Project goals (optional)
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Tell us about your powertrain topology, drive cycles, or benchmarking needs..."
                  className="w-full px-3.5 py-2.5 rounded-[7px] bg-[#0B100E] border border-white/[0.1] focus:border-[#35E6A0] focus:outline-none text-[13.5px] text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-[7px] bg-[#35E6A0] hover:bg-[#28D892] text-[#08140F] font-semibold text-[14px] transition-colors cursor-pointer"
              >
                Submit request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* 2. Interactive Live ePOP Simulation Demo Modal */
export function LiveDemoModal({
  open,
  onClose,
  onBookFullDemo,
}: {
  open: boolean;
  onClose: () => void;
  onBookFullDemo: () => void;
}) {
  const [batteryKwh, setBatteryKwh] = useState(82);
  const [motorKw, setMotorKw] = useState(210);
  const [voltage, setVoltage] = useState<'400V' | '800V'>('800V');
  const [cycle, setCycle] = useState<'WLTP' | 'EPA' | 'Highway'>('WLTP');

  const sim = useMemo(() => {
    const vBonus = voltage === '800V' ? 1.038 : 1.0;
    const cycleFactor = cycle === 'WLTP' ? 1.0 : cycle === 'EPA' ? 0.88 : 0.81;
    const sysEff = Math.min(96.4, (91.2 + (voltage === '800V' ? 2.4 : 0) - Math.abs(motorKw - 195) * 0.008));
    const consumption = (15.4 + (batteryKwh - 75) * 0.032 + (motorKw - 180) * 0.009) / vBonus / cycleFactor;
    const rangeKm = Math.round((batteryKwh / consumption) * 100);
    const co2Kg = (4.9 - (voltage === '800V' ? 0.35 : 0) + (batteryKwh - 75) * 0.012).toFixed(2);
    const packCost = Math.round(batteryKwh * (voltage === '800V' ? 114 : 108));
    return {
      sysEff: sysEff.toFixed(1),
      rangeKm,
      consumption: consumption.toFixed(1),
      co2Kg,
      packCost,
    };
  }, [batteryKwh, motorKw, voltage, cycle]);

  if (!open) return null;

  return (
    <div
      className="zb-modal-backdrop fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="zb-modal-card w-full max-w-[780px] rounded-[12px] bg-[#0F1613] border border-[#35E6A0]/25 p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-[6px] bg-white/[0.06] hover:bg-white/[0.12] text-[#98A6A0] hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35E6A0]">
          <Sliders className="w-3.5 h-3.5" />
          <span>INTERACTIVE ePOP CONCEPT SANDBOX</span>
        </div>
        <h3 className="mt-2 text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-white">
          Real-time powertrain architecture simulator
        </h3>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Controls */}
          <div className="md:col-span-6 space-y-5 rounded-[10px] bg-[#141C18] border border-white/[0.07] p-5">
            <div>
              <div className="flex justify-between text-[13px] mb-2">
                <span className="text-[#9BA9A2]">Battery Pack Capacity</span>
                <span className="font-mono text-[#35E6A0] font-semibold">
                  {batteryKwh} kWh
                </span>
              </div>
              <input
                type="range"
                min={45}
                max={120}
                value={batteryKwh}
                onChange={(e) => setBatteryKwh(Number(e.target.value))}
                className="w-full accent-[#35E6A0] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[13px] mb-2">
                <span className="text-[#9BA9A2]">Peak e-Motor Power</span>
                <span className="font-mono text-[#35E6A0] font-semibold">
                  {motorKw} kW
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={420}
                step={5}
                value={motorKw}
                onChange={(e) => setMotorKw(Number(e.target.value))}
                className="w-full accent-[#35E6A0] cursor-pointer"
              />
            </div>

            <div>
              <div className="text-[12.5px] text-[#9BA9A2] mb-2">
                Inverter Bus Voltage
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(['400V', '800V'] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setVoltage(v)}
                    className={`py-2 rounded-[6px] text-[13px] font-medium border transition-colors cursor-pointer ${
                      voltage === v
                        ? 'bg-[#35E6A0]/15 border-[#35E6A0] text-[#35E6A0]'
                        : 'bg-[#0B100E] border-white/[0.08] text-[#9BA9A2]'
                    }`}
                  >
                    {v} {v === '800V' ? 'SiC' : 'IGBT'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[12.5px] text-[#9BA9A2] mb-2">Drive Cycle</div>
              <div className="grid grid-cols-3 gap-2">
                {(['WLTP', 'EPA', 'Highway'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCycle(c)}
                    className={`py-2 rounded-[6px] text-[12.5px] font-medium border transition-colors cursor-pointer ${
                      cycle === c
                        ? 'bg-[#35E6A0]/15 border-[#35E6A0] text-[#35E6A0]'
                        : 'bg-[#0B100E] border-white/[0.08] text-[#9BA9A2]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Telemetry Outputs */}
          <div className="md:col-span-6 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="zb-mini-card rounded-[9px] bg-[#141C18] border border-white/[0.07] p-4">
                <div className="flex items-center gap-1.5 text-[11px] text-[#84938C] uppercase tracking-wider">
                  <Gauge className="w-3.5 h-3.5 text-[#35E6A0]" />
                  <span>{cycle} Range</span>
                </div>
                <div className="mt-2 text-[28px] font-semibold text-white">
                  {sim.rangeKm}{' '}
                  <span className="text-[14px] text-[#84938C] font-normal">km</span>
                </div>
              </div>

              <div className="zb-mini-card rounded-[9px] bg-[#141C18] border border-white/[0.07] p-4">
                <div className="flex items-center gap-1.5 text-[11px] text-[#84938C] uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5 text-[#35E6A0]" />
                  <span>Efficiency</span>
                </div>
                <div className="mt-2 text-[28px] font-semibold text-[#35E6A0]">
                  {sim.sysEff}%
                </div>
              </div>

              <div className="zb-mini-card rounded-[9px] bg-[#141C18] border border-white/[0.07] p-4">
                <div className="flex items-center gap-1.5 text-[11px] text-[#84938C] uppercase tracking-wider">
                  <Battery className="w-3.5 h-3.5 text-[#35E6A0]" />
                  <span>Consumption</span>
                </div>
                <div className="mt-2 text-[22px] font-semibold text-white">
                  {sim.consumption}{' '}
                  <span className="text-[12px] text-[#84938C] font-normal">
                    kWh/100km
                  </span>
                </div>
              </div>

              <div className="zb-mini-card rounded-[9px] bg-[#141C18] border border-white/[0.07] p-4">
                <div className="flex items-center gap-1.5 text-[11px] text-[#84938C] uppercase tracking-wider">
                  <Leaf className="w-3.5 h-3.5 text-[#35E6A0]" />
                  <span>Material CO₂e</span>
                </div>
                <div className="mt-2 text-[22px] font-semibold text-white">
                  {sim.co2Kg}{' '}
                  <span className="text-[12px] text-[#84938C] font-normal">
                    kg/kg
                  </span>
                </div>
              </div>
            </div>

            <div className="zb-mini-card rounded-[9px] bg-[#10261D] border border-[#35E6A0]/25 p-4 flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#35E6A0]">
                  Estimated Battery BOM
                </div>
                <div className="text-[20px] font-semibold text-white mt-0.5">
                  €{sim.packCost.toLocaleString()}
                </div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onBookFullDemo();
                }}
                className="px-4 py-2.5 rounded-[6px] bg-[#35E6A0] hover:bg-[#28D892] text-[#08140F] font-semibold text-[13px] cursor-pointer"
              >
                Book live walkthrough
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Quick Search Overlay */
export function SearchModal({
  open,
  onClose,
  onSelectCaseStudy,
  onSelectArticle,
}: {
  open: boolean;
  onClose: () => void;
  onSelectCaseStudy: (item: CaseStudyItem) => void;
  onSelectArticle: (article: BlogArticle) => void;
}) {
  const [query, setQuery] = useState('');

  const allArticles = useMemo(() => BLOG_PAGES.flat(), []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const studies = CASE_STUDIES.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.industryLabel.toLowerCase().includes(q) ||
        c.tool.toLowerCase().includes(q)
    ).slice(0, 4);
    const articles = allArticles
      .filter(
        (a) =>
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      )
      .slice(0, 3);
    return { studies, articles };
  }, [query, allArticles]);

  if (!open) return null;

  return (
    <div
      className="zb-modal-backdrop fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] p-4"
      onClick={onClose}
    >
      <div
        className="zb-modal-card w-full max-w-[580px] rounded-[12px] bg-[#111815] border border-white/[0.12] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
          <Search className="w-4 h-4 text-[#35E6A0]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case studies, industries, ePOP solutions, or blog..."
            className="flex-1 bg-transparent text-[14px] text-white placeholder:text-[#6D7D76] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="text-[11px] text-[#7D8C85] hover:text-white px-2 py-1 rounded bg-white/[0.06] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-5">
          <div>
            <div className="text-[10.5px] uppercase tracking-[0.12em] text-[#7D8C85] mb-2 px-2">
              Case Studies
            </div>
            <div className="space-y-1">
              {results.studies.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectCaseStudy(item);
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-[7px] hover:bg-white/[0.06] flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-[13.5px] text-white font-medium">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#83928B]">
                      {item.tool} &middot; {item.industryLabel}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#35E6A0]" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10.5px] uppercase tracking-[0.12em] text-[#7D8C85] mb-2 px-2">
              Engineering Blog
            </div>
            <div className="space-y-1">
              {results.articles.map((art) => (
                <button
                  key={art.id}
                  onClick={() => {
                    onSelectArticle(art);
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-[7px] hover:bg-white/[0.06] flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-[13.5px] text-white font-medium">
                      {art.title}
                    </div>
                    <div className="text-[11px] text-[#83928B]">
                      {art.category} &middot; {art.date}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#35E6A0]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. Case Study Detail Modal */
export function CaseStudyDetailModal({
  item,
  onClose,
  onRequestQuote,
}: {
  item: CaseStudyItem | null;
  onClose: () => void;
  onRequestQuote: (ctx: string) => void;
}) {
  if (!item) return null;
  const badge = INDUSTRY_BADGE_STYLES[item.industry];

  return (
    <div
      className="zb-modal-backdrop fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="zb-modal-card w-full max-w-[620px] rounded-[12px] bg-[#121916] border border-white/[0.12] overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-[6px] bg-black/40 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="h-[200px] bg-[#141A17] border-b border-white/[0.08] flex items-center justify-center p-6 overflow-hidden">
          {item.image ? (
            <MovingCaseStudyVisual
              industry={item.industry}
              src={item.image}
              alt={item.title}
              className="w-[220px] h-[160px]"
            />
          ) : (
            <IsometricVehicleSvg
              type={item.svgVehicle || 'cv'}
              className="w-[200px] h-[145px]"
            />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-[4px] bg-[#1E2622] text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9AA8A1]">
              {item.tool}
            </span>
            <span
              className={`px-2 py-0.5 rounded-[4px] border text-[10px] font-semibold uppercase tracking-[0.08em] ${badge.bg} ${badge.text} ${badge.border}`}
            >
              {item.industryLabel}
            </span>
          </div>

          <h3 className="mt-4 text-[24px] font-medium tracking-[-0.02em] text-white">
            {item.title}
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#9CA9A3]">
            {item.summary}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3 p-4 rounded-[9px] bg-[#0B100E] border border-white/[0.07]">
            {item.results.map((r) => (
              <div
                key={r.metric}
                className="zb-mini-card rounded-[7px] p-2.5 -m-1 border border-transparent hover:bg-[#131C18]"
              >
                <div className="text-[20px] font-semibold text-[#35E6A0]">
                  {r.value}
                </div>
                <div className="text-[11.5px] text-[#7D8C85] mt-0.5">
                  {r.metric}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-[7px] border border-white/[0.12] text-[13px] text-[#C6D1CC] hover:text-white cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onRequestQuote(`Case Study Inquiry: ${item.industryLabel}`);
              }}
              className="px-5 py-2.5 rounded-[7px] bg-[#35E6A0] hover:bg-[#28D892] text-[#08140F] font-semibold text-[13px] cursor-pointer"
            >
              Simulate a similar platform
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. Blog Article Reader Modal */
export function BlogReaderModal({
  article,
  onClose,
}: {
  article: BlogArticle | null;
  onClose: () => void;
}) {
  if (!article) return null;

  return (
    <div
      className="zb-modal-backdrop fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="zb-modal-card w-full max-w-[680px] max-h-[88vh] overflow-y-auto rounded-[12px] bg-[#F4F7F6] text-[#111916] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-[6px] bg-black/50 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="h-[240px] sm:h-[280px] overflow-hidden">
          {article.image ? (
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <BlogEngineeringScene
              type={article.sceneType || 'off-highway'}
              className="w-full h-full"
            />
          )}
        </div>

        <div className="p-6 sm:p-9">
          <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#DCE8E3] text-[#218D65] text-[10.5px] font-semibold uppercase tracking-[0.09em]">
            {article.category}
          </span>
          <h3 className="mt-4 text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#0E1713]">
            {article.title}
          </h3>
          <div className="mt-2 text-[13px] text-[#66766F]">
            {article.date} &middot; {article.readTime} &middot; ZeBeyond Engineering
          </div>

          <div className="mt-6 space-y-4 text-[15px] leading-[1.72] text-[#2D3B35]">
            {article.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. Portal Login Modal */
export function PortalLoginModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState(false);

  if (!open) return null;

  return (
    <div
      className="zb-modal-backdrop fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="zb-modal-card w-full max-w-[400px] rounded-[12px] bg-[#111815] border border-white/[0.12] p-7 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => {
            setNotice(false);
            onClose();
          }}
          className="absolute top-4 right-4 w-8 h-8 rounded-[6px] bg-white/[0.06] text-[#98A6A0] hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <ZeBeyondLogo dark />
        <h3 className="mt-5 text-[20px] font-medium text-white">
          Sign in to ePOP Cloud
        </h3>
        <p className="mt-1 text-[13px] text-[#8E9D96]">
          Access your organization&apos;s simulation workspaces &amp; A2MAC1 library.
        </p>

        {notice ? (
          <div className="mt-5 p-4 rounded-[8px] bg-[#35E6A0]/10 border border-[#35E6A0]/30 text-[13px] text-[#D8F6EA]">
            SSO sign-in link sent to <span className="font-semibold">{email}</span>.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setNotice(true);
            }}
            className="mt-5 space-y-3.5"
          >
            <div>
              <label className="block text-[12px] text-[#9BA9A2] mb-1.5">
                Enterprise email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer@company.com"
                className="w-full px-3.5 py-2.5 rounded-[7px] bg-[#0B100E] border border-white/[0.1] focus:border-[#35E6A0] focus:outline-none text-[13.5px] text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-[7px] bg-[#35E6A0] hover:bg-[#28D892] text-[#08140F] font-semibold text-[13.5px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Continue with SSO</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
