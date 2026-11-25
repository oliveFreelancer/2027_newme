"use client";
import { useCallback, useRef, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";

export function useCarousel(options = {}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, ...options });
  const scrollSnapsRef = useRef([]);

  const subscribe = useCallback(
    (callback) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", callback);
      emblaApi.on("reInit", callback);
      return () => {
        emblaApi.off("select", callback);
        emblaApi.off("reInit", callback);
      };
    },
    [emblaApi],
  );

  const selectedIndex = useSyncExternalStore(
    subscribe,
    () => (emblaApi ? emblaApi.selectedScrollSnap() : 0),
    () => 0,
  );

  const scrollSnaps = useSyncExternalStore(
    subscribe,
    () => {
      if (!emblaApi) return scrollSnapsRef.current;
      const next = emblaApi.scrollSnapList();
      const prev = scrollSnapsRef.current;
      const same =
        prev.length === next.length && prev.every((v, i) => v === next[i]);
      if (!same) scrollSnapsRef.current = next;
      return scrollSnapsRef.current;
    },
    () => scrollSnapsRef.current,
  );

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );
  const scrollTo = useCallback(
    (index) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi],
  );

  return {
    emblaRef,
    selectedIndex,
    scrollSnaps,
    scrollPrev,
    scrollNext,
    scrollTo,
  };
}

export function Carousel({
  slides = [],
  className,
  viewportClassName,
  trackClassName,
  slideClassName,
  showArrows = true,
  prevButtonClassName,
  nextButtonClassName,
  prevLabel = "‹",
  nextLabel = "›",
  showDots = true,
  dotsClassName,
  dotClassName,
  activeDotClassName,
  options,
  ...props
}) {
  const {
    emblaRef,
    selectedIndex,
    scrollSnaps,
    scrollPrev,
    scrollNext,
    scrollTo,
  } = useCarousel(options);

  return (
    <div className={className} {...props}>
      <div
        className={cn("relative overflow-hidden h-full", viewportClassName)}
        ref={emblaRef}
      >
        <div className={cn("flex h-full", trackClassName)}>
          {slides.map((slide, i) => (
            <div
              key={i}
              className={cn("flex-[0_0_100%] h-full", slideClassName)}
            >
              {slide}
            </div>
          ))}
        </div>

        {showArrows && (
          <>
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="이전 슬라이드"
              className={prevButtonClassName}
            >
              {prevLabel}
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="다음 슬라이드"
              className={nextButtonClassName}
            >
              {nextLabel}
            </button>
          </>
        )}
      </div>

      {showDots && (
        <div className={dotsClassName}>
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`${i + 1}번째 슬라이드로 이동`}
              className={
                i === selectedIndex ? activeDotClassName : dotClassName
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
