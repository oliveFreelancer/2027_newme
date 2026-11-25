"use client";
import { useCarousel } from "@/components/ui/Carousel";
import { cn } from "@/lib/utils";

// iOS 위젯처럼: 둥근 카드 + 유리 느낌 화살표 + 페이지 점(현재 페이지는 길쭉하게)
export default function Carousel({ slides = [] }) {
  const {
    emblaRef,
    selectedIndex,
    scrollSnaps,
    scrollPrev,
    scrollNext,
    scrollTo,
  } = useCarousel();

  const arrow =
    "absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-lg text-brand-900 shadow-md backdrop-blur-md transition-all hover:bg-white/90 active:scale-95";

  return (
    <div className="w-full">
      <div
        className="relative overflow-hidden rounded-3xl bg-brand-100 text-brand-700 shadow-[0_8px_30px_rgb(0_0_0/0.08)] ring-1 ring-black/5"
        ref={emblaRef}
      >
        <div className="flex">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="flex h-40 flex-[0_0_100%] items-center justify-center text-[17px] font-medium"
            >
              {slide}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollPrev}
          aria-label="이전 슬라이드"
          className={cn(arrow, "left-3")}
        >
          ‹
        </button>
        <button
          type="button"
          onClick={scrollNext}
          aria-label="다음 슬라이드"
          className={cn(arrow, "right-3")}
        >
          ›
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-1.5">
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollTo(i)}
            aria-label={`${i + 1}번째 슬라이드로 이동`}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === selectedIndex ? "w-5 bg-brand-600" : "w-2 bg-brand-300",
            )}
          />
        ))}
      </div>
    </div>
  );
}
