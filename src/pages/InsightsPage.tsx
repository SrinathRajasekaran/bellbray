import React, { useState } from 'react';
import { Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '../data/bellbrayData';

interface InsightsPageProps {
  onOpenAssessment: () => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onOpenAssessment }) => {
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

  const activeArticle = INSIGHTS_ARTICLES.find((a) => a.id === selectedArticle) || null;

  return (
    <div className="pt-16 pb-20 space-y-20 bg-white text-neutral-900">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Asset Stewardship Knowledge Base
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-neutral-950">
            Insights & <span className="text-[#F5A623]">Owner Guides</span>
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed font-normal">
            Operational perspectives, risk mitigation strategies, and practical checklists for property owners, overseas families, and real estate investors in Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSIGHTS_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-neutral-300 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span className="px-2.5 py-1 rounded bg-neutral-100 border border-neutral-200 text-[#E09618] font-bold uppercase">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-neutral-950 font-display leading-snug">
                  {article.title}
                </h2>

                <p className="text-xs text-neutral-600 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="space-y-2 pt-2 border-t border-neutral-100">
                  <div className="text-[11px] font-mono text-neutral-900 uppercase font-bold">
                    Key Stewardship Takeaways:
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-700">
                    {article.keyTakeaways.map((takeaway, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#E09618] font-bold">•</span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100">
                <button
                  onClick={() => setSelectedArticle(article.id)}
                  className="w-full py-2.5 rounded-xl bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-neutral-900 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ChevronRight className="w-4 h-4 text-[#E09618]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-white border border-neutral-200 rounded-3xl p-6 sm:p-10 my-8 text-neutral-900 space-y-6 shadow-2xl">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer"
            >
              ✕
            </button>

            <div className="space-y-2 border-b border-neutral-200 pb-4">
              <span className="text-xs font-mono text-[#E09618] uppercase font-bold">
                {activeArticle.category} · {activeArticle.readTime}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-neutral-950">
                {activeArticle.title}
              </h2>
              <div className="text-xs text-neutral-500 font-mono">
                Published by Bellbray Research · Tirupur & Coimbatore Corridor
              </div>
            </div>

            <div className="text-sm text-neutral-700 leading-relaxed space-y-4">
              <p className="text-base text-neutral-950 font-semibold">{activeArticle.excerpt}</p>
              <p>
                Property ownership across the Coimbatore-Tirupur industrial corridor represents immense long-term value, yet physical distance creates operational blind spots. When owners depend on ad-hoc phone calls or informal favors, minor issues compound into severe capital losses.
              </p>
              <p>
                Whether it is invasive thorny bush growth on vacant land, unchecked rainwater leakage across roof terraces, or tenant disputes over wear and tear, structured third-party documentation acts as the ultimate safeguard for your real estate equity.
              </p>
              
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="font-bold text-[#E09618] text-xs font-mono uppercase">
                  Actionable Recommendations:
                </div>
                <ul className="space-y-2 text-xs text-neutral-700">
                  {activeArticle.keyTakeaways.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E09618] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenAssessment();
                }}
                className="px-6 py-2.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
              >
                Request Inspection for My Property
              </button>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
