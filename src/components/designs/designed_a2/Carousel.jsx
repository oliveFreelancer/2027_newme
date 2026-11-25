"use client";
import { useCarousel } from "@/components/ui/Carousel";

export default function Carousel({ slides = [] }) {
  const {
    emblaRef,
    selectedIndex,
    scrollSnaps,
    scrollPrev,
    scrollNext,
    scrollTo,
  } = useCarousel();

  return (
    <div className="w-full">
      <div
        className="relative overflow-hidden border-6 border-x-brand-500 border-y-brand-400 text-brand-700 bg-brand-100"
        ref={emblaRef}
      >
        <div className="flex">
          {slides.map((slide, i) => (
            <div key={i} className="flex-[0_0_100%]">
              {slide}
            </div>
          ))}
        </div>

        <button
          onClick={scrollPrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-600 border-6 border-x-brand-500 border-y-brand-400 text-brand-on hover:bg-brand-700 flex items-center justify-center"
        >
          ‹
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-600 border-6 border-x-brand-500 border-y-brand-400 text-brand-on hover:bg-brand-700 flex items-center justify-center"
        >
          ›
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`w-2 h-2 transition-colors ${
              i === selectedIndex ? "bg-brand-600" : "bg-brand-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
