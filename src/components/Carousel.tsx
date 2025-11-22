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

interface CarouselProps {
  images: string[];
  projectName: string;
}

export function Carousel({ images, projectName }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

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
    <div className="relative">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
        <img
          src={images[currentIndex]}
          alt={`${projectName} screenshot ${currentIndex + 1}`}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-zinc-900/10 dark:ring-white/10 rounded-xl" />

        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2  shadow-lg backdrop-blur-sm transition hover:bg-white/90 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-800/90"
              aria-label="Previous image"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2  shadow-lg backdrop-blur-sm transition hover:bg-white/90 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-800/90"
              aria-label="Next image"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex justify-center space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={clsx(
                "h-2 w-2 rounded-full transition-colors",
                index === currentIndex
                  ? "bg-teal-500 dark:bg-teal-400"
                  : "bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-600 dark:hover:bg-zinc-500"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      <p className="mt-4 text-xs text-zinc-500 ">
        Screenshots placeholder - Replace with actual project images
      </p>
    </div>
  );
}
