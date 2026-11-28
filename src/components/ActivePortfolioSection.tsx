import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Expand, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ACTIVE_PORTFOLIO_CASES, type ActivePortfolioCase, type PortfolioPhoto } from '../data/bellbrayData';

interface ActivePortfolioSectionProps {
  onOpenAssessment?: (assetType?: string) => void;
  compact?: boolean;
}

export const ActivePortfolioSection: React.FC<ActivePortfolioSectionProps> = ({
  onOpenAssessment,
  compact = false,
}) => {
  const [selectedPhotoIdxByCase, setSelectedPhotoIdxByCase] = useState<Record<string, number>>({
    'farmland-care': 0,
    'rental-home-care': 0,
    'nri-home-construction': 0,
  });

  const [lightboxState, setLightboxState] = useState<{
    item: ActivePortfolioCase;
    photoIdx: number;
  } | null>(null);

  const selectPhoto = (caseId: string, idx: number) => {
    setSelectedPhotoIdxByCase((prev) => ({ ...prev, [caseId]: idx }));
  };

  const stepLightbox = (dir: -1 | 1) => {
    if (!lightboxState) return;
    const total = lightboxState.item.photos.length;
    const nextIdx = (lightboxState.photoIdx + dir + total) % total;
    setLightboxState({ ...lightboxState, photoIdx: nextIdx });
  };

  return (
    <section className={`${compact ? 'py-16 md:py-20' : 'py-14'} bg-neutral-50 border-t border-neutral-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="yellow-rule" />
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#E09618]">
              <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
              10+ Active Assets Under Care · Real Site Photos
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
              Live Assets We Care For
            </h2>
            <p className="text-sm font-subheading text-neutral-600 leading-relaxed">
              From coconut farmlands and rental homes to NRI houses under construction, here are real properties currently looked after by our team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-xs font-mono font-bold text-neutral-800 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#E09618]" />
              <span>10+ Managed Properties</span>
            </div>
            {compact && (
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs font-subheading font-bold text-neutral-950 uppercase tracking-wider hover:text-[#E09618] transition-colors"
              >
                <span>Open Our Portfolio</span>
                <ArrowRight className="w-4 h-4 text-[#F5A623]" />
              </Link>
            )}
          </div>
        </div>

        {/* 3 Real Portfolio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACTIVE_PORTFOLIO_CASES.map((item) => {
            const activeIdx = selectedPhotoIdxByCase[item.id] ?? 0;
            const activePhoto: PortfolioPhoto = item.photos[activeIdx] || item.photos[0];
            const isPortrait = activePhoto.orientation === 'portrait';

            return (
              <article
                key={item.id}
                className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm hover:border-neutral-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Main Image Frame */}
                  <div className="relative aspect-[4/3] bg-neutral-950 overflow-hidden group">
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        isPortrait ? 'object-contain bg-neutral-900' : 'object-cover'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 pointer-events-none" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#F5A623] text-black font-mono font-bold text-[10px] uppercase tracking-wider shadow-sm">
                        {item.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxState({ item, photoIdx: activeIdx })}
                      className="absolute top-3 right-3 p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm transition-colors cursor-pointer"
                      aria-label={`Expand ${activePhoto.caption}`}
                      title="View full photo"
                    >
                      <Expand className="w-3.5 h-3.5" />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                      <span className="text-[11px] font-medium leading-tight drop-shadow">
                        {activePhoto.caption}
                      </span>
                      <span className="text-[10px] font-mono bg-black/60 px-2 py-0.5 rounded flex-shrink-0">
                        {activeIdx + 1}/{item.photos.length}
                      </span>
                    </div>
                  </div>

                  {/* Thumbnail Switcher */}
                  <div className="px-5 pt-4 flex items-center gap-2">
                    {item.photos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => selectPhoto(item.id, idx)}
                        className={`relative h-12 flex-1 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          idx === activeIdx
                            ? 'border-[#F5A623] ring-2 ring-[#F5A623]/25'
                            : 'border-neutral-200 opacity-70 hover:opacity-100'
                        }`}
                        aria-label={`Show ${photo.caption}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  {/* Card Details */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#E09618]" />
                        {item.location}
                      </span>
                      <span className="text-[#E09618] font-bold">{item.careLevel}</span>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-950 font-subheading leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {item.summary}
                    </p>

                    <ul className="space-y-1.5 pt-2 border-t border-neutral-100 text-xs text-neutral-700">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-1.5">
                          <span className="text-[#E09618] font-bold">✓</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {onOpenAssessment && (
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => onOpenAssessment(item.category)}
                      className="w-full py-2.5 rounded-xl bg-neutral-100 hover:bg-[#F5A623] text-neutral-900 hover:text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Care Similar Asset
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Photo Lightbox */}
      {lightboxState && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxState(null);
          }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="relative max-w-4xl w-full flex flex-col items-center space-y-3">
            <div className="w-full flex items-center justify-between text-white">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#F5A623] font-bold">
                  {lightboxState.item.category} · {lightboxState.photoIdx + 1} of {lightboxState.item.photos.length}
                </div>
                <div className="text-sm sm:text-base font-subheading font-semibold">
                  {lightboxState.item.photos[lightboxState.photoIdx].caption}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center bg-neutral-950 rounded-2xl overflow-hidden border border-white/10">
              <img
                src={lightboxState.item.photos[lightboxState.photoIdx].src}
                alt={lightboxState.item.photos[lightboxState.photoIdx].alt}
                className="max-h-[75vh] w-auto object-contain"
              />

              {lightboxState.item.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    className="absolute left-3 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    className="absolute right-3 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
