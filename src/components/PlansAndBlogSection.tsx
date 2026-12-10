import { useState, type CSSProperties } from 'react';
import { Hexagon, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { PRICING_PLANS, BLOG_PAGES, type BlogArticle } from '../data/zebeyondData';
import { BlogEngineeringScene } from './IconsAndLogos';
import { useCardReveal } from '../hooks/useCardReveal';

interface PlansAndBlogSectionProps {
  onSelectPlan: (planName: string, billing: 'monthly' | 'yearly') => void;
  onReadArticle: (article: BlogArticle) => void;
}

export function PlansAndBlogSection({
  onSelectPlan,
  onReadArticle,
}: PlansAndBlogSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [blogPage, setBlogPage] = useState<number>(0);
  const { ref: plansRef, visible: plansVisible } = useCardReveal<HTMLDivElement>();
  const { ref: blogRef, visible: blogVisible } = useCardReveal<HTMLDivElement>();

  const currentArticles = BLOG_PAGES[blogPage] || BLOG_PAGES[0];
  const featuredArticle = currentArticles[0];
  const sideArticles = currentArticles.slice(1, 4);

  return (
    <div className="bg-[#0B100E] text-white">
      {/* 1. PLANS / PRICING SECTION (Matching Mobile Image 4 + Full Desktop Scale) */}
      <section
        id="plans"
        className="relative py-20 lg:py-28 border-t border-white/[0.06] overflow-hidden"
      >
        <div className="absolute inset-0 zb-grid-dark pointer-events-none" />
        <div
          className="pointer-events-none absolute left-1/2 top-[15%] -translate-x-1/2 w-[680px] h-[300px] rounded-full blur-[130px] opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(53,230,160,0.4) 0%, transparent 75%)',
          }}
        />

        <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-[640px] mx-auto">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D8C85]">
              <Hexagon className="w-3.5 h-3.5 text-[#35E6A0]/80" />
              <span>PLANS</span>
            </div>

            <h2 className="mt-4 text-[34px] sm:text-[42px] lg:text-[46px] font-medium tracking-[-0.028em] leading-[1.12] text-white">
              Choose the <span className="text-[#35E6A0]">right plan</span> for your
              setup
            </h2>

            {/* Monthly / Yearly Toggle matching Image 4 */}
            <div className="mt-8 inline-flex items-center p-1 rounded-[9px] bg-[#141B18] border border-white/[0.08]">
              <button
                onClick={() => setBilling('monthly')}
                className={`px-5 py-2 rounded-[6px] text-[13px] font-medium transition-all cursor-pointer ${
                  billing === 'monthly'
                    ? 'bg-white text-[#0E1713] shadow-sm'
                    : 'text-[#9BA8A2] hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling('yearly')}
                className={`px-4 py-2 rounded-[6px] text-[13px] font-medium transition-all flex items-center gap-2 cursor-pointer ${
                  billing === 'yearly'
                    ? 'bg-white text-[#0E1713] shadow-sm'
                    : 'text-[#9BA8A2] hover:text-white'
                }`}
              >
                <span>Yearly</span>
                <span className="bg-[#23A978] text-white text-[10px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5 rounded-[4px]">
                  SAVE UP TO 25%
                </span>
              </button>
            </div>
          </div>

          {/* 3-Column Pricing Cards (Center Pro card matches Image 4 verbatim!) */}
          <div
            ref={plansRef}
            className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
          >
            {PRICING_PLANS.map((plan, idx) => {
              const price =
                billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;

              if (plan.popular) {
                return (
                  <div
                    key={plan.id}
                    style={{ '--zb-delay': `${idx * 95}ms` } as CSSProperties}
                    className={`zb-card-light zb-reveal ${
                      plansVisible ? 'zb-reveal-visible' : ''
                    } rounded-[12px] overflow-hidden bg-[#ECF1EF] text-[#111916] shadow-[0_28px_70px_rgba(0,0,0,0.5)] flex flex-col border border-[#35E6A0]/40`}
                  >
                    <div className="bg-[#2CC48C] text-[#08150F] text-center py-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                      MOST POPULAR
                    </div>
                    <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1713]">
                          {plan.name}
                        </h3>
                        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#4C5C55]">
                          {plan.description}
                        </p>

                        <div className="mt-7 pt-6 border-t border-[#D6DFDB]">
                          <div
                            key={`${plan.id}-${billing}`}
                            className="zb-price-swap text-[32px] font-semibold tracking-[-0.025em] text-[#0E1713]"
                          >
                            {price}
                          </div>
                          <div className="mt-1 text-[12.5px] text-[#63726B]">
                            {plan.priceSubtext}
                          </div>
                        </div>

                        <button
                          onClick={() => onSelectPlan(plan.name, billing)}
                          className="mt-6 w-full py-3 rounded-[7px] border border-[#C6D2CD] bg-[#E3EAE7] hover:bg-[#35E6A0] hover:border-[#35E6A0] active:scale-[0.985] text-[#0E1713] font-semibold text-[13.5px] transition-all duration-200 cursor-pointer"
                        >
                          {plan.cta}
                        </button>

                        <div className="mt-7 pt-6 border-t border-[#D6DFDB]">
                          <div className="text-[13px] font-semibold text-[#15201B]">
                            {plan.featureIntro}
                          </div>
                          <ul className="mt-3.5 space-y-3">
                            {plan.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#3B4A43]"
                              >
                                <span className="mt-1 w-4 h-4 rounded-full bg-[#D3EDE2] text-[#1D9468] flex items-center justify-center shrink-0">
                                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                                </span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={plan.id}
                  style={{ '--zb-delay': `${idx * 95}ms` } as CSSProperties}
                  className={`zb-card-dark zb-reveal ${
                    plansVisible ? 'zb-reveal-visible' : ''
                  } rounded-[12px] bg-[#131A17] border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between hover:border-[#35E6A0]/35`}
                >
                  <div className="relative z-10">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#8E9D96]">
                      {plan.description}
                    </p>

                    <div className="mt-7 pt-6 border-t border-white/[0.07]">
                      <div
                        key={`${plan.id}-${billing}`}
                        className="zb-price-swap text-[32px] font-semibold tracking-[-0.025em] text-white"
                      >
                        {price}
                      </div>
                      <div className="mt-1 text-[12.5px] text-[#7D8D86]">
                        {plan.id === 'concept'
                          ? `${plan.priceSubtext} ${billing === 'yearly' ? 'annually' : 'monthly'}`
                          : plan.priceSubtext}
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectPlan(plan.name, billing)}
                      className="mt-6 w-full py-3 rounded-[7px] border border-white/[0.14] bg-[#1A231F] hover:border-[#35E6A0]/60 hover:text-[#35E6A0] active:scale-[0.985] text-white font-medium text-[13.5px] transition-all duration-200 cursor-pointer"
                    >
                      {plan.cta}
                    </button>

                    <div className="mt-7 pt-6 border-t border-white/[0.07]">
                      <div className="text-[13px] font-semibold text-[#D6E0DC]">
                        {plan.featureIntro}
                      </div>
                      <ul className="mt-3.5 space-y-3">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#98A6A0]"
                          >
                            <span className="mt-1 w-4 h-4 rounded-full bg-[#35E6A0]/15 text-[#35E6A0] flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5" strokeWidth={3} />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ENGINEERING BLOG SECTION (Matching Image 3 Asymmetric Light Bento Grid) */}
      <section
        id="blog"
        className="relative py-20 lg:py-28 border-t border-white/[0.06] overflow-hidden"
      >
        <div className="absolute inset-0 zb-grid-dark pointer-events-none" />
        <div
          className="pointer-events-none absolute left-[-8%] bottom-[-10%] w-[520px] h-[380px] rounded-full blur-[120px] opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(53,230,160,0.45) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
          {/* Header */}
          <div>
            <h2 className="text-[40px] sm:text-[48px] font-medium tracking-[-0.03em] text-[#35E6A0] leading-none">
              Blog
            </h2>
            <p className="mt-3.5 text-[15px] text-[#9BA9A2]">
              Latest insights, updates, and stories from ZeBeyond.
            </p>
          </div>

          {/* Exact Asymmetric 4-Card Light Bento Grid */}
          <div
            ref={blogRef}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5"
          >
            {/* Left Large Featured Vertical Card */}
            <article
              key={`${blogPage}-${featuredArticle.id}`}
              onClick={() => onReadArticle(featuredArticle)}
              style={{ '--zb-delay': '0ms' } as CSSProperties}
              className={`lg:col-span-6 zb-card-light zb-reveal ${
                blogVisible ? 'zb-reveal-visible' : ''
              } rounded-[10px] overflow-hidden bg-[#F1F5F3] text-[#111916] flex flex-col cursor-pointer group shadow-[0_24px_60px_rgba(0,0,0,0.4)]`}
            >
              <div className="h-[270px] sm:h-[340px] lg:h-[365px] overflow-hidden bg-[#DDE5E1]">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#E0E8E4] text-[#4E5E57] text-[10px] font-semibold uppercase tracking-[0.09em] transition-colors duration-300 group-hover:bg-[#D2EAE0] group-hover:text-[#1B8D63]">
                    {featuredArticle.category}
                  </span>
                  <h3 className="mt-4 text-[22px] sm:text-[25px] font-medium tracking-[-0.02em] leading-[1.24] text-[#0E1713] group-hover:text-[#1D966A] transition-colors duration-300">
                    {featuredArticle.title}
                  </h3>
                  <div className="mt-2.5 text-[12.5px] text-[#6A7972]">
                    {featuredArticle.date} &middot; {featuredArticle.readTime}
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#22A877]">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                </div>
              </div>
            </article>

            {/* Right Column: 3 Stacked Horizontal Cards */}
            <div className="lg:col-span-6 flex flex-col gap-3.5">
              {sideArticles.map((article, idx) => (
                <article
                  key={`${blogPage}-${article.id}`}
                  onClick={() => onReadArticle(article)}
                  style={{ '--zb-delay': `${85 + idx * 80}ms` } as CSSProperties}
                  className={`flex-1 zb-card-light zb-reveal ${
                    blogVisible ? 'zb-reveal-visible' : ''
                  } rounded-[10px] overflow-hidden bg-[#F1F5F3] text-[#111916] grid grid-cols-12 cursor-pointer group shadow-[0_18px_45px_rgba(0,0,0,0.32)]`}
                >
                  <div className="col-span-5 overflow-hidden min-h-[156px]">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      />
                    ) : (
                      <BlogEngineeringScene
                        type={article.sceneType || 'off-highway'}
                        className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    )}
                  </div>

                  <div className="col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#E0E8E4] text-[#4E5E57] text-[9.5px] font-semibold uppercase tracking-[0.09em] transition-colors duration-300 group-hover:bg-[#D2EAE0] group-hover:text-[#1B8D63]">
                        {article.category}
                      </span>
                      <h3 className="mt-2.5 text-[16px] sm:text-[18px] font-medium tracking-[-0.018em] leading-[1.28] text-[#0E1713] group-hover:text-[#1D966A] transition-colors duration-300 line-clamp-2">
                        {article.title}
                      </h3>
                      <div className="mt-2 text-[11.5px] text-[#6A7972]">
                        {article.date} &middot; {article.readTime}
                      </div>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#22A877]">
                      <span>Read article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom Carousel Indicators & Arrows (Matching Image 3) */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {BLOG_PAGES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setBlogPage(idx)}
                  aria-label={`Blog page ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    blogPage === idx
                      ? 'w-7 bg-[#35E6A0]'
                      : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
              <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setBlogPage((prev) =>
                    prev === 0 ? BLOG_PAGES.length - 1 : prev - 1
                  )
                }
                aria-label="Previous blog page"
                className="w-9 h-9 rounded-[6px] border border-white/[0.1] bg-[#131A17] hover:border-[#35E6A0]/50 hover:text-[#35E6A0] text-[#9AA8A1] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setBlogPage((prev) =>
                    prev === BLOG_PAGES.length - 1 ? 0 : prev + 1
                  )
                }
                aria-label="Next blog page"
                className="w-9 h-9 rounded-[6px] border border-white/[0.1] bg-[#131A17] hover:border-[#35E6A0]/50 hover:text-[#35E6A0] text-[#9AA8A1] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
