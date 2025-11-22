import { useState } from "react";
import clsx from "clsx";

function ChevronLeftIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ExpandIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8" />
      <path d="M3 16.2V21m0 0h4.8M3 21l6-6" />
      <path d="M21 7.8V3m0 0h-4.8M21 3l-6 6" />
      <path d="M3 7.8V3m0 0h4.8M3 3l6 6" />
    </svg>
  );
}

interface ImageGalleryProps {
  images: string[];
  projectName: string;
}

export function ImageGallery({ images, projectName }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (images.length === 0) {
    return null;
  }

  return (
    <>
      <div className="space-y-6">
        {/* Main Image Display */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 group z-30">
          <img
            src={images[currentIndex]}
            alt={`${projectName} screenshot ${currentIndex + 1}`}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-300 cursor-pointer hover:scale-105"
            loading="lazy"
            onClick={(e) => {
              e.stopPropagation();
              setIsModalOpen(true);
            }}
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-zinc-900/10 dark:ring-white/10 rounded-xl" />

          {/* Expand button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsModalOpen(true);
            }}
            className="absolute top-3 right-3 rounded-full bg-white/80 p-2  shadow-lg backdrop-blur-sm transition hover:bg-white/90 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-800/90 opacity-0 group-hover:opacity-100 z-40"
            aria-label="View fullscreen"
          >
            <ExpandIcon className="h-4 w-4" />
          </button>

          {/* Navigation arrows for main image */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2  shadow-lg backdrop-blur-sm transition hover:bg-white/90 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-800/90 opacity-0 group-hover:opacity-100 z-40"
                aria-label="Previous image"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2  shadow-lg backdrop-blur-sm transition hover:bg-white/90 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-800/90 opacity-0 group-hover:opacity-100 z-40"
                aria-label="Next image"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Grid */}
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.slice(0, 8).map((image, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide(index);
                }}
                className={clsx(
                  "relative aspect-video overflow-hidden rounded-lg transition-all z-30",
                  index === currentIndex
                    ? "ring-2 ring-teal-500 dark:ring-teal-400"
                    : "ring-1 ring-zinc-200 hover:ring-zinc-300 dark:ring-zinc-700 dark:hover:ring-zinc-600"
                )}
              >
                <img
                  src={image}
                  alt={`${projectName} thumbnail ${index + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                {index === currentIndex && (
                  <div className="absolute inset-0 bg-teal-500/10 dark:bg-teal-400/10" />
                )}
              </button>
            ))}
            {images.length > 8 && (
              <div className="relative aspect-video overflow-hidden rounded-lg ring-1 ring-zinc-200 dark:ring-zinc-700 bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center">
                <span className="text-sm font-medium  ">
                  +{images.length - 8}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Image counter */}
        <div className="flex justify-between items-center text-sm text-zinc-500 ">
          <span>
            {currentIndex + 1} of {images.length} screenshots
          </span>
          <span className="text-xs">Click image to view fullscreen</span>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          {/* Header with close button */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent">
            <div className="text-white text-sm font-medium">
              {currentIndex + 1} of {images.length} - {projectName}
            </div>
            <button
              onClick={() => setIsModalOpen(false)}
              className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
              aria-label="Close fullscreen"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Main scrollable container */}
          <div className="h-full w-full overflow-auto">
            <div className="min-h-full w-full flex items-center justify-center p-4 pt-20 pb-20">
              <div className="relative w-full max-w-6xl">
                <img
                  src={images[currentIndex]}
                  alt={`${projectName} screenshot ${currentIndex + 1}`}
                  className="w-full h-auto max-h-none rounded-lg shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                  style={{ maxWidth: '100%' }}
                />
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/20 p-3 text-white hover:bg-black/40 transition-colors backdrop-blur-sm"
                aria-label="Previous image"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/20 p-3 text-white hover:bg-black/40 transition-colors backdrop-blur-sm"
                aria-label="Next image"
              >
                <ChevronRightIcon className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Bottom thumbnail strip for easy navigation */}
          {images.length > 1 && (
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/50 to-transparent">
              <div className="overflow-x-auto p-4">
                <div className="flex gap-2 justify-center min-w-max">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToSlide(index);
                      }}
                      className={clsx(
                        "relative w-16 h-12 overflow-hidden rounded transition-all flex-shrink-0",
                        index === currentIndex
                          ? "ring-2 ring-white opacity-100"
                          : "ring-1 ring-white/30 opacity-60 hover:opacity-80"
                      )}
                    >
                      <img
                        src={image}
                        alt={`${projectName} thumbnail ${index + 1}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
