import { useState, type CSSProperties } from 'react';
import { FileText, Download, Car } from 'lucide-react';
import { CUSTOMER_STORIES, type CustomerStory } from '../data/zebeyondData';
import { PartnerLogo } from './IconsAndLogos';
import { useCardReveal } from '../hooks/useCardReveal';

interface CustomerStoriesSectionProps {
  onDownloadPdf: (story: CustomerStory) => void;
}

export function CustomerStoriesSection({ onDownloadPdf }: CustomerStoriesSectionProps) {
  const [activeId, setActiveId] = useState<string>('stellantis');
  const { ref: cardRef, visible: cardVisible } = useCardReveal<HTMLDivElement>();
  const activeStory =
    CUSTOMER_STORIES.find((s) => s.id === activeId) || CUSTOMER_STORIES[1];

  return (
    <section className="relative bg-[#0B100E] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Overline & Heading */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D8C85]">
            <FileText className="w-3.5 h-3.5 text-[#35E6A0]/80" />
            <span>CASE STUDIES</span>
          </div>
          <h2 className="mt-3 text-[34px] sm:text-[42px] lg:text-[46px] font-medium tracking-[-0.028em] text-white leading-[1.12]">
            Our customer <span className="text-[#35E6A0]">stories</span>
          </h2>
        </div>

        {/* Partner Tabs + Connected Light Card */}
        <div
          ref={cardRef}
          className={`mt-12 lg:mt-14 zb-reveal ${cardVisible ? 'zb-reveal-visible' : ''}`}
        >
          {/* 5 Partner Logo Tabs */}
          <div className="grid grid-cols-3 sm:grid-cols-5 rounded-t-[10px] overflow-hidden border-t border-x border-white/[0.07]">
            {CUSTOMER_STORIES.map((story) => {
              const isActive = story.id === activeId;
              return (
                <button
                  key={story.id}
                  onClick={() => setActiveId(story.id)}
                  className={`relative h-[64px] sm:h-[74px] flex items-center justify-center px-3 transition-all duration-300 ease-out cursor-pointer border-r last:border-r-0 border-white/[0.06] ${
                    isActive
                      ? 'bg-[#EDF1EF] text-[#111815] z-10'
                      : 'bg-[#121815] hover:bg-[#19231E] text-[#9AA6A0]'
                  }`}
                  aria-pressed={isActive}
                >
                  <span
                    className={`absolute top-0 inset-x-0 h-[2.5px] bg-[#35E6A0] transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                  <div className="transition-transform duration-300 hover:scale-105">
                    <PartnerLogo partner={story.partner} active={isActive} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Connected Split Feature Card */}
          <div className="group/story bg-[#EDF1EF] text-[#111916] rounded-b-[10px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[380px] lg:min-h-[420px] shadow-[0_30px_70px_rgba(0,0,0,0.45)] transition-shadow duration-500 hover:shadow-[0_36px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(53,230,160,0.22)]">
            {/* Left Copy */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DCE3E0]">
              <div key={activeStory.id} className="zb-card-swap">
                <span className="inline-flex items-center gap-1.5 bg-[#DAEBE4] text-[#22966B] text-[10.5px] font-semibold uppercase tracking-[0.09em] px-2.5 py-1 rounded-[5px]">
                  <Car className="w-3 h-3" />
                  <span>{activeStory.sector}</span>
                </span>

                <h3 className="mt-5 text-[24px] sm:text-[28px] lg:text-[31px] font-semibold tracking-[-0.025em] text-[#0E1713] leading-[1.2]">
                  {activeStory.title}
                </h3>

                <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#4C5C55] max-w-[490px]">
                  {activeStory.description}
                </p>

                {/* Engineering impact chips */}
                <div className="mt-7 grid grid-cols-3 gap-3 pt-6 border-t border-[#DCE3E0]">
                  {activeStory.highlights.map((item, idx) => (
                    <div
                      key={item.label}
                      style={{ '--zb-delay': `${idx * 70}ms` } as CSSProperties}
                      className="zb-card-enter rounded-[7px] p-2.5 -m-2.5 transition-all duration-300 hover:bg-[#E1ECE7] hover:-translate-y-0.5"
                    >
                      <div className="text-[16px] sm:text-[18px] font-semibold text-[#0E1713] tracking-[-0.02em]">
                        {item.value}
                      </div>
                      <div className="text-[11.5px] text-[#66766F] mt-0.5 leading-snug">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-2">
                <button
                  onClick={() => onDownloadPdf(activeStory)}
                  className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#21A675] hover:text-[#158159] transition-colors cursor-pointer group"
                >
                  <span>Download pdf</span>
                  <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Right 3D Engineering Render */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex items-center justify-center bg-[#EDF1EF] relative overflow-hidden">
              <img
                key={activeStory.id}
                src={activeStory.image}
                alt={activeStory.title}
                className="zb-card-image-swap w-full max-w-[460px] h-[260px] sm:h-[310px] object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/story:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
