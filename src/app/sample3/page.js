"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  IdCard,
  Megaphone,
  Pause,
  Play,
  Plus,
  Smartphone,
} from "lucide-react";
import { SITE } from "./_data/site";
import { useDragScroll } from "./_components/useDragScroll";

// 메인 비주얼
const heroSlides = [
  {
    id: 1,
    src: "/images/img25.png",
    label: "메인 이미지 1",
    tone: "from-teal-400 via-emerald-300 to-emerald-500",
  },
  {
    id: 2,
    src: "/images/img26.png",
    label: "메인 이미지 2",
    tone: "from-stone-400 to-amber-200",
  },
  {
    id: 3,
    src: "/images/img27.png",
    label: "메인 이미지 3",
    tone: "from-slate-400 to-teal-300",
  },
  {
    id: 4,
    src: "/images/img25.png",
    label: "메인 이미지 4",
    tone: "from-emerald-600 to-teal-300",
  },
];

const features = [
  {
    no: "01",
    title: "1:1 맞춤 진료",
    desc: "[한 사람에게 맞춘 진료 계획]",
    src: "",
  },
  { no: "02", title: "배아 배양 연구실", desc: "[연구실 설명]", src: "" },
  { no: "03", title: "타임랩스 배양 시스템", desc: "[장비 설명]", src: "" },
  { no: "04", title: "안전한 냉동 보관", desc: "[보관 설비 설명]", src: "" },
  { no: "05", title: "체계적인 진료 기록", desc: "[기록 관리 설명]", src: "" },
];

// 성공사례
const stories = [
  {
    id: 1,
    name: "김OO",
    age: 38,
    text: "[시술 과정과 결과 요약이 들어갑니다. 내용이 길면 여섯 줄까지 보이고 나머지는 말줄임 처리됩니다. 예시 문장을 조금 더 길게 넣어 둔 카드예요. 실제 사례 내용으로 바꿔주세요.]",
    tags: ["[담당의]", "[시술명]", "[키워드]"],
  },
  {
    id: 2,
    name: "유OO",
    age: 42,
    text: "[시술 과정과 결과 요약이 들어갑니다.]",
    tags: ["[담당의]", "[시술명]"],
  },
  {
    id: 3,
    name: "신OO",
    age: 40,
    text: "[시술 과정과 결과 요약이 들어갑니다. 두세 줄 정도 되는 예시 문장입니다.]",
    tags: ["[담당의]", "[시술명]"],
  },
  {
    id: 4,
    name: "류OO",
    age: 34,
    text: "[시술 과정과 결과 요약이 들어갑니다. 두세 줄 정도 되는 예시 문장입니다.]",
    tags: ["[담당의]", "[시술명]", "[키워드]"],
  },
  {
    id: 5,
    name: "최OO",
    age: 43,
    text: "[시술 과정과 결과 요약이 들어갑니다.]",
    tags: ["[담당의]", "[시술명]"],
  },
  {
    id: 6,
    name: "송OO",
    age: 40,
    text: "[시술 과정과 결과 요약이 들어갑니다. 두세 줄 정도 되는 예시 문장입니다.]",
    tags: ["[담당의]", "[시술명]"],
  },
  {
    id: 7,
    name: "이OO",
    age: 37,
    text: "[시술 과정과 결과 요약이 들어갑니다.]",
    tags: ["[담당의]", "[시술명]"],
  },
  {
    id: 8,
    name: "박OO",
    age: 39,
    text: "[시술 과정과 결과 요약이 들어갑니다. 두세 줄 정도 되는 예시 문장입니다.]",
    tags: ["[담당의]", "[시술명]"],
  },
];
const STORY_DELAY = 4000; // 성공사례 자동 넘김 (ms)

// 안내 배너 (페이드)
const notices3 = [
  {
    id: 1,
    title: "신분증을 지참해 주세요.",
    desc: "진료 시 본인 확인 절차가 진행됩니다.",
    Icon: IdCard,
  },
  {
    id: 2,
    title: "진료 시간 안내",
    desc: "평일 [00:00 ~ 00:00] · 토요일 [00:00 ~ 00:00]",
    Icon: Clock,
  },
  {
    id: 3,
    title: "모바일 예약 서비스",
    desc: "[앱에서 진료 예약과 확인을 간편하게 하세요.]",
    Icon: Smartphone,
  },
];
const BANNER_DELAY = 5000;

// 공지사항 탭
const newsTabs = [
  {
    id: "notice",
    label: "공지사항",
    posts: [
      {
        id: 1,
        title: "[중요 공지 제목이 들어갑니다]",
        writer: "관리자",
        date: "2026-11-20",
        pinned: true,
      },
      {
        id: 2,
        title: "[2026년 진료 안내 공지]",
        writer: "관리자",
        date: "2026-11-02",
        pinned: true,
      },
      {
        id: 3,
        title: "[앱(APP) 이용 안내]",
        writer: "관리자",
        date: "2026-10-15",
        pinned: true,
      },
      {
        id: 4,
        title:
          "[신규 서비스 도입 안내 — 제목이 길면 한 줄로 말줄임 처리됩니다]",
        writer: "관리자",
        date: "2026-09-21",
      },
      {
        id: 5,
        title: "[분원 공지 제목]",
        writer: "[분원] 관리자",
        date: "2026-09-03",
      },
    ],
  },
  {
    id: "event",
    label: "이벤트안내",
    posts: [
      { id: 1, title: "[이벤트 제목 1]", writer: "관리자", date: "2026-11-10" },
      { id: 2, title: "[이벤트 제목 2]", writer: "관리자", date: "2026-10-28" },
      { id: 3, title: "[이벤트 제목 3]", writer: "관리자", date: "2026-10-01" },
    ],
  },
];

/* ------------------------------------------------------------------ */

// 이미지가 있으면 이미지, 없으면 색 자리 표시
function Visual({
  src,
  label,
  sizes,
  className = "",
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        draggable={false}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br text-white/80 ${className}`}
    >
      {label}
    </div>
  );
}

// 섹션 제목 (작은 영문 + 큰 제목)
function SectionTitle({ id, eyebrow, title }) {
  return (
    <div>
      <p className="font-bold text-neutral-500">{eyebrow}</p>
      <h2
        id={id}
        className="mt-2 text-3xl font-bold text-[#1d3a36] lg:text-5xl"
      >
        {title}
      </h2>
    </div>
  );
}

function MoreLink({ href = "#", label }) {
  return (
    <a
      href={href}
      className="inline-flex shrink-0 items-center gap-1.5 text-lg font-bold hover:underline"
    >
      더보기 <Plus aria-hidden="true" className="size-5" strokeWidth={1.5} />
      <span className="sr-only">{label}</span>
    </a>
  );
}

// 둥근 화살표 버튼
function ArrowButton({ dir, label, onClick, disabled, className = "" }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex size-12 items-center justify-center rounded-full border border-current transition-opacity disabled:opacity-30 ${className}`}
    >
      <Icon className="size-6" strokeWidth={1.25} />
    </button>
  );
}

const hideScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/* ------------------------------------------------------------------ */

export default function Sample3Page() {
  /* 메인 비주얼: 드래그 슬라이드 */
  const {
    ref: heroRef,
    isDragging: isHeroDragging,
    handlers: heroHandlers,
    getIndex: getHeroIndex,
    scrollByItem: scrollHero,
  } = useDragScroll();
  const [heroIndex, setHeroIndex] = useState(0);

  /* 성공사례: 자동 + 드래그 슬라이드 */
  const {
    ref: storyRef,
    isDragging: isStoryDragging,
    handlers: storyHandlers,
    scrollByItem: scrollStory,
    scrollToIndex: scrollStoryTo,
  } = useDragScroll();
  const [isStoryPlaying, setIsStoryPlaying] = useState(true);
  const [isStoryHovered, setIsStoryHovered] = useState(false); // 마우스·포커스가 있으면 잠깐 멈춤

  useEffect(() => {
    if (!isStoryPlaying || isStoryHovered || isStoryDragging) return;
    const timer = setInterval(() => {
      const el = storyRef.current;
      if (!el) return;
      const isEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if (isEnd) scrollStoryTo(0);
      else scrollStory(1);
    }, STORY_DELAY);
    return () => clearInterval(timer);
  }, [
    isStoryPlaying,
    isStoryHovered,
    isStoryDragging,
    storyRef,
    scrollStory,
    scrollStoryTo,
  ]);

  /* 안내 배너: 페이드 */
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isBannerPlaying, setIsBannerPlaying] = useState(true);
  useEffect(() => {
    if (!isBannerPlaying) return;
    const timer = setTimeout(
      () => setCurrentBanner((prev) => (prev + 1) % notices3.length),
      BANNER_DELAY,
    );
    return () => clearTimeout(timer);
  }, [isBannerPlaying, currentBanner]);
  const goBanner = (dir) =>
    setCurrentBanner((currentBanner + dir + notices3.length) % notices3.length);

  /* 공지사항 탭 */
  const [activeTab, setActiveTab] = useState(newsTabs[0].id);
  const activePosts = newsTabs.find((tab) => tab.id === activeTab).posts;

  return (
    <>
      {/* ============================================================
          메인 비주얼: 병원명 + 문구 / 큰 이미지 드래그 슬라이드
          ============================================================ */}
      <section
        aria-label="메인 비주얼"
        className="pt-10 pb-16 lg:pt-24 lg:pb-28"
      >
        <div className="mx-auto flex flex-col gap-4 px-5 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="flex items-end gap-4">
            <p className="text-5xl leading-none text-[#1d3a36] lg:text-8xl">
              {SITE.logo}
            </p>
            <p className="pb-1 text-lg leading-tight font-bold text-[#1d3a36] lg:text-2xl">
              {SITE.name}
              <span className="block">{SITE.nameEn}</span>
            </p>
          </div>
          <p className="text-3xl font-light text-[#1d3a36] lg:text-7xl">
            언제나 함께합니다
          </p>
        </div>

        <div
          aria-roledescription="carousel"
          aria-label="병원 사진"
          className="relative mt-10 lg:mt-14"
        >
          <ul
            ref={heroRef}
            {...heroHandlers}
            onScroll={() => setHeroIndex(getHeroIndex())}
            className={`flex gap-4 overflow-x-auto px-5 lg:gap-6 lg:px-10 ${hideScrollbar} ${
              isHeroDragging
                ? "cursor-grabbing snap-none select-none"
                : "cursor-grab scroll-px-5 snap-x snap-mandatory lg:scroll-px-10"
            }`}
          >
            {heroSlides.map((slide, i) => (
              <li
                key={slide.id}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${heroSlides.length}`}
                className="w-[88%] shrink-0 snap-start lg:w-[80%]"
              >
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[16/7]">
                  <Visual
                    src={slide.src}
                    label={slide.label}
                    tone={slide.tone}
                    sizes="80vw"
                  />
                </div>
              </li>
            ))}
          </ul>

          {/* 양쪽 화살표 */}
          <ArrowButton
            dir="prev"
            label="이전 사진"
            onClick={() => scrollHero(-1)}
            disabled={heroIndex === 0}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 text-[#1d3a36] backdrop-blur-sm lg:left-5"
          />
          <ArrowButton
            dir="next"
            label="다음 사진"
            onClick={() => scrollHero(1)}
            disabled={heroIndex === heroSlides.length - 1}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 text-[#1d3a36] backdrop-blur-sm lg:right-5"
          />

          {/* 진행 표시 */}
          <div className="mx-auto mt-6 flex max-w-[1440px] items-center gap-4 px-5 lg:px-10">
            <p className="shrink-0 tabular-nums text-neutral-500">
              <span className="font-bold text-[#1d3a36]">
                {String(heroIndex + 1).padStart(2, "0")}
              </span>{" "}
              / {String(heroSlides.length).padStart(2, "0")}
            </p>
            <div aria-hidden="true" className="h-0.5 flex-1 bg-neutral-200">
              <div
                className="h-full bg-[#1d3a36] transition-[width] duration-300"
                style={{
                  width: `${((heroIndex + 1) / heroSlides.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          차별화된 진료 (모바일: 세로로 쌓임)
          ============================================================ */}
      <section aria-labelledby="feature-title" className="pb-20 lg:pb-32">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              id="feature-title"
              eyebrow="연구 [00]년"
              title={`${SITE.name}만의 차별화된 진료`}
            />
            <div className="flex flex-col gap-4 lg:items-end lg:text-right">
              <MoreLink label="차별화된 진료" />
              <p className="leading-relaxed text-neutral-600">
                [진료의 목적과 철학을 소개하는 문장이 들어갑니다.]
                <br className="hidden lg:block" /> [병원이 제공하는 5가지
                차별화된 진료를 안내합니다.]
              </p>
            </div>
          </div>

          {/* globals.css 의 ul 초기화 때문에 margin 은 감싼 div 에 */}
          <div className="mt-10 lg:mt-14">
            <ul className="grid gap-4 lg:grid-cols-5">
              {features.map((item) => (
                <li
                  key={item.no}
                  className="group relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[1/2]"
                >
                  <Visual
                    src={item.src}
                    label={`[${item.title} 이미지]`}
                    tone="from-neutral-300 via-neutral-400 to-[#2f4d48]"
                    sizes="(min-width: 1024px) 20vw, 100vw"
                    className="grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#10211f]/85 to-transparent p-6 pt-16 text-white">
                    <p className="font-bold text-[#8fd3c1]">{item.no}</p>
                    <h3 className="mt-1 text-xl font-bold lg:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-white/80">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="story-title"
        className="bg-[#f3f3f3] py-20 lg:py-28"
      >
        <div className="mx-auto flex flex-wrap items-end justify-between gap-6 px-5 lg:px-10">
          <SectionTitle
            id="story-title"
            eyebrow="Success Story"
            title="성공사례"
          />
          <div className="flex items-center gap-2 text-[#1d3a36]">
            <button
              type="button"
              aria-label={
                isStoryPlaying
                  ? "성공사례 자동 넘김 정지"
                  : "성공사례 자동 넘김 시작"
              }
              onClick={() => setIsStoryPlaying(!isStoryPlaying)}
              className="flex size-12 items-center justify-center"
            >
              {isStoryPlaying ? (
                <Pause className="size-5" />
              ) : (
                <Play className="size-5" />
              )}
            </button>
            <ArrowButton
              dir="prev"
              label="이전 사례"
              onClick={() => scrollStory(-1)}
            />
            <ArrowButton
              dir="next"
              label="다음 사례"
              onClick={() => scrollStory(1)}
            />
            <span className="ml-4">
              <MoreLink label="성공사례" />
            </span>
          </div>
        </div>

        <div
          aria-roledescription="carousel"
          aria-labelledby="story-title"
          onMouseEnter={() => setIsStoryHovered(true)}
          onMouseLeave={() => setIsStoryHovered(false)}
          onFocus={() => setIsStoryHovered(true)}
          onBlur={(e) =>
            !e.currentTarget.contains(e.relatedTarget) &&
            setIsStoryHovered(false)
          }
          className="mt-10 lg:mt-14"
        >
          <ul
            ref={storyRef}
            {...storyHandlers}
            className={`flex gap-4 overflow-x-auto px-5 pb-2 lg:px-10 ${hideScrollbar} ${
              isStoryDragging
                ? "cursor-grabbing snap-none select-none"
                : "cursor-grab scroll-px-5 snap-x snap-mandatory lg:scroll-px-10"
            }`}
          >
            {stories.map((story, i) => (
              <li
                key={story.id}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${stories.length}`}
                className="w-[85%] shrink-0 snap-start sm:w-[340px] lg:w-[380px]"
              >
                <a
                  href="#"
                  draggable={false}
                  className="flex h-full min-h-[420px] flex-col bg-white p-8 transition-shadow hover:shadow-lg lg:p-9"
                >
                  <p className="text-2xl lg:text-3xl">축하드립니다.</p>
                  <p className="mt-1 text-2xl font-bold text-[#1d3a36] lg:text-3xl">
                    {story.name}님{" "}
                    <span className="text-base font-normal text-neutral-500">
                      {story.age}세
                    </span>
                  </p>
                  <p className="mt-6 line-clamp-6 leading-relaxed text-neutral-600">
                    {story.text}
                  </p>
                  <div className="mt-auto pt-8">
                    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-neutral-500">
                      {story.tags.map((tag) => (
                        <li key={tag}>#{tag}</li>
                      ))}
                    </ul>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================================
          안내 배너: 페이드 인/아웃
          ============================================================ */}
      <section
        aria-roledescription="carousel"
        aria-label="안내 배너"
        className="relative overflow-hidden bg-[#1c3532] text-white"
      >
        <div className="relative mx-auto h-[360px] max-w-[1440px] lg:h-[420px]">
          {notices3.map((item, i) => {
            const { Icon } = item;
            const isActive = currentBanner === i;
            return (
              <div
                key={item.id}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${notices3.length}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 flex items-center px-16 transition-opacity duration-700 lg:px-36 ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {/* 오른쪽 큰 장식 아이콘 */}
                <Icon
                  aria-hidden="true"
                  strokeWidth={1}
                  className="absolute top-1/2 right-0 size-[420px] -translate-y-1/2 text-white/[0.06] lg:right-24 lg:size-[520px]"
                />
                <div className="relative">
                  <p className="text-3xl font-bold lg:text-5xl">{item.title}</p>
                  <p className="mt-4 text-lg text-white/85 lg:text-2xl">
                    {item.desc}
                  </p>
                  <a
                    href="#"
                    tabIndex={isActive ? 0 : -1}
                    className="group mt-8 inline-flex items-center gap-3 hover:underline"
                  >
                    자세히 보기
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1}
                      className="size-6 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            );
          })}

          {/* 양쪽 화살표 */}
          <ArrowButton
            dir="prev"
            label="이전 안내"
            onClick={() => goBanner(-1)}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-white/80 hover:text-white lg:left-10"
          />
          <ArrowButton
            dir="next"
            label="다음 안내"
            onClick={() => goBanner(1)}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-white/80 hover:text-white lg:right-10"
          />

          {/* 점 + 정지 */}
          <div className="absolute bottom-6 left-16 flex items-center gap-3 lg:bottom-10 lg:left-36">
            {notices3.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`${i + 1}번째 안내 보기`}
                aria-current={currentBanner === i}
                onClick={() => setCurrentBanner(i)}
                className={`h-1 rounded-full transition-all ${
                  currentBanner === i
                    ? "w-8 bg-white"
                    : "w-4 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
            <button
              type="button"
              aria-label={
                isBannerPlaying ? "배너 자동 넘김 정지" : "배너 자동 넘김 시작"
              }
              onClick={() => setIsBannerPlaying(!isBannerPlaying)}
              className="ml-2 flex size-8 items-center justify-center text-white/70 hover:text-white"
            >
              {isBannerPlaying ? (
                <Pause className="size-4" />
              ) : (
                <Play className="size-4" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          공지사항: 탭 (공지사항 · 이벤트안내)
          ============================================================ */}
      <section
        aria-labelledby="news-title"
        className="bg-[#f4efec] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle id="news-title" eyebrow="Our News" title="Notice" />
            <div
              role="tablist"
              aria-label="소식 종류"
              className="flex gap-8 text-lg"
            >
              {newsTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`news-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="news-panel"
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 pb-1 ${
                      isActive
                        ? "border-[#1d3a36] font-bold text-[#1d3a36]"
                        : "border-transparent text-neutral-600 hover:text-[#1d3a36]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="news-panel"
            role="tabpanel"
            aria-labelledby={`news-tab-${activeTab}`}
            className="mt-10 lg:mt-14"
          >
            <ul className="space-y-8">
              {activePosts.map((post) => (
                <li key={post.id}>
                  <a
                    href="#"
                    className="group flex items-center gap-2 text-lg lg:text-xl"
                  >
                    {post.pinned && (
                      <>
                        <Megaphone
                          aria-hidden="true"
                          className="size-5 shrink-0 text-[#1d3a36]"
                        />
                        <span className="sr-only">중요</span>
                      </>
                    )}
                    <span className="truncate group-hover:underline">
                      {post.title}
                    </span>
                  </a>
                  <p className="mt-1.5 text-neutral-600">
                    {post.writer}
                    <time
                      dateTime={post.date}
                      className="ml-3 text-neutral-400"
                    >
                      {post.date.replaceAll("-", ".")}
                    </time>
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <MoreLink
                label={newsTabs.find((tab) => tab.id === activeTab).label}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
