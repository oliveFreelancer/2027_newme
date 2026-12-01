"use client";
import { useCallback, useRef, useState } from "react";

/*
  가로 스크롤 슬라이드용 훅
  - 터치: 브라우저 기본 스와이프 (scroll-snap 으로 한 장씩 멈춤)
  - 마우스: 잡고 끌면 따라 움직이고, 놓으면 끈 방향으로 한 장 넘어감 (조금만 끌면 제자리)
  - 끈 뒤에는 클릭이 실행되지 않게 막음 (카드 안 링크 오작동 방지)

  사용법
    const { ref, isDragging, handlers, scrollByItem } = useDragScroll();
    <ul ref={ref} {...handlers} className={isDragging ? "snap-none" : "snap-x snap-mandatory"}>
*/
const DRAG_THRESHOLD = 60; // 이만큼(px) 이상 끌어야 다음 장으로 넘어감

export function useDragScroll() {
  const ref = useRef(null);
  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    startLeft: 0,
    startIndex: 0,
    dx: 0,
  });
  const [isDragging, setIsDragging] = useState(false);

  // 한 장의 폭 (카드 폭 + 사이 간격)
  const getStep = useCallback(() => {
    const el = ref.current;
    const item = el?.firstElementChild;
    if (!item) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return item.getBoundingClientRect().width + gap;
  }, []);

  const getIndex = useCallback(() => {
    const step = getStep();
    return step ? Math.round(ref.current.scrollLeft / step) : 0;
  }, [getStep]);

  const scrollToIndex = useCallback(
    (index) => {
      const el = ref.current;
      if (!el) return;
      const max = el.children.length - 1;
      const target = Math.min(Math.max(index, 0), max);
      el.scrollTo({ left: target * getStep(), behavior: "smooth" });
    },
    [getStep],
  );

  const scrollByItem = useCallback(
    (dir) => scrollToIndex(getIndex() + dir),
    [getIndex, scrollToIndex],
  );

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return; // 터치는 기본 스크롤 사용
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft: ref.current.scrollLeft,
      startIndex: getIndex(),
      dx: 0,
    };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    d.dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(d.dx) > 5) {
      d.moved = true;
      setIsDragging(true);
      ref.current.setPointerCapture(e.pointerId);
    }
    if (d.moved) ref.current.scrollLeft = d.startLeft - d.dx;
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (!d.moved) return;
    setIsDragging(false);
    // 충분히 끌었으면 끈 방향으로 한 장, 아니면 제자리
    const dir = Math.abs(d.dx) < DRAG_THRESHOLD ? 0 : d.dx < 0 ? 1 : -1;
    scrollToIndex(d.startIndex + dir);
  };

  // 끌기 직후의 클릭은 무시
  const onClickCapture = (e) => {
    if (!drag.current.moved) return;
    e.preventDefault();
    e.stopPropagation();
    drag.current.moved = false;
  };

  return {
    ref,
    isDragging,
    getIndex,
    scrollByItem,
    scrollToIndex,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture,
      onDragStart: (e) => e.preventDefault(), // 이미지 기본 끌기 막기
    },
  };
}
