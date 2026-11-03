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
    <div className="pt-24 pb-20 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Asset Stewardship Knowledge Base
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-white">
            Insights & <span className="text-[#F5A623]">Owner Guides</span>
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed font-normal">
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
              className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-neutral-700 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-[#F5A623] font-bold uppercase">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white font-display leading-snug">
                  {article.title}
                </h2>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="space-y-2 pt-2 border-t border-neutral-800/80">
                  <div className="text-[11px] font-mono text-neutral-300 uppercase font-bold">
                    Key Stewardship Takeaways:
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-300">
                    {article.keyTakeaways.map((takeaway, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#F5A623] font-bold">•</span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800">
                <button
                  onClick={() => setSelectedArticle(article.id)}
                  className="w-full py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ChevronRight className="w-4 h-4 text-[#F5A623]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-[#141414] border border-neutral-800 rounded-3xl p-6 sm:p-10 my-8 text-white space-y-6">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800"
            >
              ✕
            </button>

            <div className="space-y-2 border-b border-neutral-800 pb-4">
              <span className="text-xs font-mono text-[#F5A623] uppercase font-bold">
                {activeArticle.category} · {activeArticle.readTime}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display">
                {activeArticle.title}
              </h2>
              <div className="text-xs text-neutral-400 font-mono">
                Published by Bellbray Research · Western Tamil Nadu
              </div>
            </div>

            <div className="text-sm text-neutral-300 leading-relaxed space-y-4">
              <p className="text-base text-white font-medium">{activeArticle.excerpt}</p>
              <p>
                Property ownership across the Coimbatore-Tirupur-Avinashi belt represents immense long-term value, yet physical distance creates operational blind spots. When owners depend on ad-hoc phone calls or informal favors, minor issues compound into severe capital losses.
              </p>
              <p>
                Whether it is invasive thorny bush growth on vacant land, unchecked rainwater leakage across roof terraces, or tenant disputes over wear and tear, structured third-party documentation acts as the ultimate safeguard for your real estate equity.
              </p>
              
              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="font-bold text-[#F5A623] text-xs font-mono uppercase">
                  Actionable Recommendations:
                </div>
                <ul className="space-y-2 text-xs text-neutral-300">
                  {activeArticle.keyTakeaways.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F5A623] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenAssessment();
                }}
                className="px-6 py-2.5 rounded-lg bg-[#F5A623] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer"
              >
                Request Inspection for My Property
              </button>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2.5 rounded-lg bg-neutral-900 text-neutral-300 text-xs"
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
