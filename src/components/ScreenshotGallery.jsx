import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export default function ScreenshotGallery({ images, captions = {}, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, images.length]);

  if (!images || images.length === 0) {
    return null;
  }

  const currentImage = images[activeIndex];
  const currentCaption =
    captions[currentImage.name] ||
    currentImage.name.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between gap-4 mb-3">
        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
          {title} Screenshots
        </h4>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
          {activeIndex + 1} / {images.length}
        </span>
      </div>

      {/* Browser-window mockup carousel */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 shadow-xl">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-white/10">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-medium text-slate-200 truncate px-2">
            {currentCaption}
          </span>
          <button
            type="button"
            onClick={() => setLightboxIndex(activeIndex)}
            aria-label={`Open ${currentCaption} in lightbox`}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative bg-slate-950 aspect-video flex items-center justify-center">
          <img
            src={currentImage.src}
            alt={`${title} — ${currentCaption}`}
            loading="lazy"
            onClick={() => setLightboxIndex(activeIndex)}
            className="w-full h-full object-contain cursor-zoom-in"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 text-white border border-white/15 hover:bg-slate-800 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 text-white border border-white/15 hover:bg-slate-800 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {images.map((img, idx) => {
            const label = captions[img.name] || img.name;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  idx === activeIndex
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot lightbox`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <div className="w-full flex items-center justify-between text-white mb-3">
              <span className="text-sm font-medium">
                {captions[images[lightboxIndex].name] || images[lightboxIndex].name} ({lightboxIndex + 1}/{images.length})
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full">
              <img
                src={images[lightboxIndex].src}
                alt={`${title} — ${captions[images[lightboxIndex].name] || images[lightboxIndex].name}`}
                className="w-full max-h-[80vh] object-contain rounded-xl border border-white/15 bg-slate-950"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev - 1 + images.length) % images.length)
                    }
                    aria-label="Previous screenshot in lightbox"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/90 text-white border border-white/20"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % images.length)}
                    aria-label="Next screenshot in lightbox"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/90 text-white border border-white/20"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
