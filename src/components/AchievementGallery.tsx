import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface AchievementGalleryProps {
  title: string;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function AchievementGallery({
  title,
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}: AchievementGalleryProps) {
  const total = images.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && total > 1) {
        onChangeIndex((currentIndex - 1 + total) % total);
      }
      if (e.key === "ArrowRight" && total > 1) {
        onChangeIndex((currentIndex + 1) % total);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, onChangeIndex, onClose, total]);

  if (total === 0) return null;

  const activeSrc = images[currentIndex] ?? images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111111]/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mb-3 flex w-full max-w-4xl items-center justify-between text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-white/70">
            {currentIndex + 1} / {total}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
          aria-label="Close gallery"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Image */}
      <div
        className="relative flex max-h-[72vh] w-full max-w-4xl items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-black/50"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={activeSrc}
          alt={`${title} — image ${currentIndex + 1}`}
          className="max-h-[72vh] w-auto max-w-full object-contain"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex - 1 + total) % total)}
              className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-black/80"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex + 1) % total)}
              className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-black/80"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {total > 1 && (
        <div
          className="mt-3 flex max-w-4xl gap-2 overflow-x-auto py-1"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                idx === currentIndex
                  ? "border-white opacity-100"
                  : "border-transparent opacity-55 hover:opacity-85"
              }`}
              aria-label={`View image ${idx + 1}`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
