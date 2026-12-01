"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "./_data/menus";
import { boards } from "./_data/boards";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  FileClock,
  Folder,
  Pause,
  Play,
  Plus,
} from "lucide-react";

const banners = [
  {
    id: 1,
    src: "/images/img17.jpg",
    alt: "",
    title: "5th Global Joint Meeting",
    desc: "2026 D홀 개최 참석 신청",
  },
  {
    id: 2,
    src: "/images/img04.png",
    alt: "",
    title: "FH1 개발 실증 연구 협회",
    desc: "힉술발표회 개최 및 워크샵 진행",
  },
  {
    id: 3,
    src: "/images/img16.jpg",
    alt: "",
    title: "AI 연구 윤리 프로젝트 컨퍼런스",
    desc: "2026 연구 및 회원 윤리 강의 신청",
  },
];
const BANNER_DELAY = 5000;
const posters = [
  {
    id: 1,
    src: "/images/img21.png",
    title: "Korean Journal Newspaper Association Program Posting",
  },
  {
    id: 2,
    src: "/images/img22.png",
    title: "세계 역술 지식 학회 논문",
  },
  {
    id: 3,
    src: "/images/img23.png",
    title: "연구 역술 학회 논문",
  },
];
const POSTER_DELAY = 3000; // 다음 포스터로 넘어가는 시간 (ms)
const boardTabs = Object.entries(boards).map(([id, board]) => ({ id, label: board.label }));

const quickLinks = [
  { label: "학술지 검색", src: "/images/quick-search.png" },
  { label: "논문투고시스템", src: "/images/quick-upload.png" },
  { label: "회원가입", src: "/images/quick-join.png" },
  { label: "초록접수", src: "/images/quick-abstract.png" },
  { label: "연구윤리규정", src: "/images/quick-ethics.png" },
];

const galleries = [
  { title: "제 3회 France-Korea Joint Phisidcal", date: "2026-11-01", src: "/images/img17.jpg"},
  { title: "2026 양평 기술 워크숍", date: "2026-08-26", src:"/images/img19.png"},
  { title: "2026 ICAKKL && DJK 산업협력 학회", date: "2026-06-03", src:"/images/img17.png"},
  { title: "2026 하계 2분기 워크숍", date: "2026-05-10", src:"/images/img24.png"},
];

const journals = [
  { title: "연구 역술 학회 논문", desc: "Journal of ARG Society", src: "/images/img22.png" },
  { title: "세계 역술 지식 학문지", desc: "Global hIS Journal", src: "/images/img23.png" },
  { title: "Korean Journal Newspaper", desc: "Journal of International", src: "/images/img21.png" },
];

const events = [
  { label: "학술답사", Icon: Building2 },
  { label: "세미나", Icon: BookOpen },
  { label: "추계학술대회", Icon: Folder },
  { label: "분과활동", Icon: FileClock },
];

const archives = [
  { label: "초록집", count: "33", unit: "권" },
  { label: "학회지", count: "267", unit: "호" },
  { label: "소식지", count: "66", unit: "호" },
  { label: "가이드북", count: "26", unit: "권" },
];

/* ------------------------------------------------------------------ */

export default function Sample2Page() {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isBannerPlaying, setIsBannerPlaying] = useState(true);
  const [activeTab, setActiveTab] = useState("notice");
  const [currentPoster, setCurrentPoster] = useState(0);
  const [isPosterPlaying, setIsPosterPlaying] = useState(true);

  // 배너 자동 재생 (장면이 바뀔 때마다 타이머 새로 시작)
  useEffect(() => {
    if (!isBannerPlaying) return;
    const timer = setTimeout(
      () => setCurrentBanner((prev) => (prev + 1) % banners.length),
      BANNER_DELAY,
    );
    return () => clearTimeout(timer);
  }, [isBannerPlaying, currentBanner]);

  // 포스터 자동 재생 (화살표로 넘겨도 시간 다시 계산)
  useEffect(() => {
    if (!isPosterPlaying) return;
    const timer = setTimeout(
      () => setCurrentPoster((prev) => (prev + 1) % posters.length),
      POSTER_DELAY,
    );
    return () => clearTimeout(timer);
  }, [isPosterPlaying, currentPoster]);

  const goPrevPoster = () =>
    setCurrentPoster((currentPoster - 1 + posters.length) % posters.length);
  const goNextPoster = () =>
    setCurrentPoster((currentPoster + 1) % posters.length);

  return (
    <>
      {/* 메인 배너: 헤더와 같은 어두운 초록 배경 (헤더는 layout 에 있음) */}
      <div className="bg-gradient-to-r from-[#602AEA] to-[#454EFF]">
        {/* ============================================================
            메인 배너: 왼쪽 자동 슬라이드 + 오른쪽 행사 안내
            ============================================================ */}
        <section
          aria-label="메인 배너"
          className="relative pt-6 pb-12 lg:pt-10 lg:pb-0"
        >
          {/* 아래쪽 띠 배경 (이미지처럼 배너 아래 절반에 다른 톤) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 hidden h-[100px] bg-[#602AEA] lg:block"
          />

          <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16 lg:px-10">
            {/* 슬라이드 */}
            <div aria-roledescription="carousel" aria-label="행사 사진">
              <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
                {banners.map((banner, i) => (
                  <div
                    key={banner.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} / ${banners.length}`}
                    aria-hidden={currentBanner !== i}
                    className={`absolute inset-0 bg-neutral-800 transition-opacity duration-700 ${
                      currentBanner === i ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {/* 이미지: 칸을 꽉 채우고 넘치는 부분은 잘림 (object-cover) */}
                    <Image
                      src={banner.src}
                      alt={banner.alt}
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover"
                    />
                    {/* 글씨가 잘 보이도록 아래쪽만 어둡게 */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                    />
                    {/* 왼쪽 아래 문구 */}
                    <div className="absolute bottom-0 left-0 p-4 text-white sm:p-6 lg:p-10">
                      <p className="text-xl leading-snug font-bold sm:text-2xl lg:text-4xl">
                        {banner.title}
                      </p>
                      {banner.desc && (
                        <p className="mt-1 text-white/80 lg:mt-2 lg:text-lg">{banner.desc}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* 점 + 정지 버튼 */}
              <div className="mt-4 flex items-center justify-center gap-3 pb-4 lg:pb-6">
                {banners.map((banner, i) => (
                  <button
                    key={banner.id}
                    type="button"
                    aria-label={`${i + 1}번째 배너 보기`}
                    aria-current={currentBanner === i}
                    onClick={() => setCurrentBanner(i)}
                    className={`size-2.5 rounded-full transition-colors ${
                      currentBanner === i
                        ? "bg-white"
                        : "bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
                <button
                  type="button"
                  aria-label={
                    isBannerPlaying
                      ? "배너 자동 재생 정지"
                      : "배너 자동 재생 시작"
                  }
                  onClick={() => setIsBannerPlaying(!isBannerPlaying)}
                  className="ml-2 flex size-7 items-center justify-center rounded-full text-white/70 hover:text-white"
                >
                  {isBannerPlaying ? (
                    <Pause className="size-4" />
                  ) : (
                    <Play className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {/* 행사 안내 */}
            <div className="flex flex-col text-white">
              <h2 className="text-4xl leading-tight font-bold lg:mt-2 lg:text-5xl xl:text-6xl">
                <span className="block">2026년 5th</span>
                <span className="block">국제 학회</span>
                <span className="block">Joint meeting 개최</span>
              </h2>
              {/* globals.css 의 dl 초기화 때문에 dl 에 mt 를 주면 안 먹어서 div 로 감쌈 */}
              <div className="mt-4">
                <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-0.5">
                  <dt className="text-gray-200">일시</dt>
                  <dd>2026년 11월 1일(일) ~ 3일(화)</dd>
                  <dt className="text-gray-200">장소</dt>
                  <dd>D홀 국제 전시장 E104</dd>
                </dl>
              </div>
              <a
                href="#"
                className="mt-10 flex h-[100px] items-center justify-between bg-white px-6 text-xl text-black hover:text-[#602AEA] lg:mt-auto"
              >
                세부일정보기 <ArrowRight className="size-7" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </section>
      </div>
      
        <section
          aria-labelledby="board-title"
          className="py-16 lg:py-24 lg:flex mx-auto max-w-[1200px]"
        >
          <div className="px-5 lg:px-10 lg:w-2/3">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <h2 id="board-title" className="text-2xl font-bold lg:text-3xl">
              5th Joint Meeting
              </h2>
              <div
                role="tablist"
                aria-label="게시판"
                className="flex flex-wrap items-center gap-2 border rounded-2xl bg-neutral-"
              >
                {boardTabs.map((tab, i) => (
                  <div key={tab.id} className="flex items-center gap-2">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-neutral-400"
                      />
                    )}
                    <button
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={activeTab === tab.id}
                      aria-controls="board-panel"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-2xl px-4 py-2 text-lg font-bold transition-colors ${
                        activeTab === tab.id
                          ? "border-2 border-neutral-900 text-[#602AEA]"
                          : "border-2 border-transparent text-neutral-500 hover:text-neutral-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  </div>
                ))}
              </div>
              <Link
                href={`${SITE.base}/notice/${activeTab}`}
                aria-label={`${boards[activeTab].label} 더보기`}
                className="ml-auto"
              >
                <Plus className="size-7" strokeWidth={1.5} />
              </Link>
            </div>

            {/* 게시물 3개 */}
            <div
              id="board-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="pt-8"
            >
              <ul className="grid gap-8 md:grid-cols-3">
                {boards[activeTab].posts.slice(0, 3).map((post) => (
                  <li key={post.id}>
                    <Link
                      href={`${SITE.base}/notice/${activeTab}/${post.id}`}
                      className="group flex h-full flex-col"
                    >
                      <span className="self-start rounded-full bg-[#602AEA] px-3 py-1 font-bold text-white">
                        {boardTabs.find((t) => t.id === activeTab).label}
                      </span>
                      <span className="mt-4 line-clamp-2 text-lg leading-snug group-hover:underline">
                        {post.title}
                      </span>
                      <span className="mt-4 line-clamp-2 leading-relaxed text-neutral-500">
                        {post.excerpt}
                      </span>
                      <time
                        dateTime={post.date}
                        className="mt-auto pt-6 text-neutral-400"
                      >
                        {post.date}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 바로가기 */}
            <div className="mt-8 rounded-2xl border overflow-hidden">
              <ul className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
                {quickLinks.map(({ label, src }) => (
                  <li key={label}>
                    {/* 컬러 아이콘이 보라 배경에 묻히지 않게 hover 는 연한 보라 + 보라 글씨 */}
                    <a
                      href="#"
                      className="px-4 py-8 group flex flex-col items-center gap-4 transition-colors hover:bg-[#602AEA]/8 hover:text-[#602AEA]"
                    >
                      <Image
                        src={src}
                        alt=""
                        width={52}
                        height={52}
                        className="size-14 transition-transform group-hover:-translate-y-1"
                      />
                      <span className="font-bold">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 px-5 lg:mt-0 lg:w-1/3 lg:px-10">
            <div className="flex items-center gap-2 border-b-2 border-transparent pb-5">
              <h2 id="poster-title" className="text-2xl font-bold lg:text-3xl">
                역대학술대회
              </h2>
              <button
                type="button"
                aria-label={
                  isPosterPlaying
                    ? "포스터 자동 재생 정지"
                    : "포스터 자동 재생 시작"
                }
                onClick={() => setIsPosterPlaying(!isPosterPlaying)}
                className="ml-auto flex size-9 items-center justify-center rounded-full text-neutral-500 hover:text-neutral-900"
              >
                {isPosterPlaying ? (
                  <Pause className="size-5" />
                ) : (
                  <Play className="size-5" />
                )}
              </button>
              <Link href={`${SITE.base}/conference/past`} aria-label="역대학술대회 더보기">
                <Plus className="size-7" strokeWidth={1.5} />
              </Link>
            </div>

            <div
              aria-roledescription="carousel"
              aria-labelledby="poster-title"
              className="relative pt-8"
            >
              {/* 포스터: 겹쳐 두고 지금 것만 보이게 → 페이드인/아웃 */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md">
                {posters.map((poster, i) => (
                  <a
                    key={poster.id}
                    href="#"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} / ${posters.length}: ${poster.title}`}
                    aria-hidden={currentPoster !== i}
                    tabIndex={currentPoster === i ? 0 : -1}
                    className={`absolute inset-0 bg-neutral-100 transition-opacity duration-700 ${
                      currentPoster === i
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  >
                    <Image
                      src={poster.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 320px, 100vw"
                      className="object-cover"
                    />
                  </a>
                ))}
              </div>

              {/* 좌우 화살표 (포스터 가장자리에 반쯤 걸치게) */}
              <button
                type="button"
                aria-label="이전 포스터"
                onClick={goPrevPoster}
                className="absolute top-[calc(50%+1rem)] -left-5 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 shadow-lg hover:bg-[#602AEA] hover:text-white"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                aria-label="다음 포스터"
                onClick={goNextPoster}
                className="absolute top-[calc(50%+1rem)] -right-5 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 shadow-lg hover:bg-[#602AEA] hover:text-white"
              >
                <ChevronRight className="size-6" />
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================
            갤러리
            ============================================================ */}
        <section aria-labelledby="gallery-title" className="pb-16 lg:pb-24">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
            <div className="flex items-center justify-between">
              <h2 id="gallery-title" className="text-2xl font-bold lg:text-3xl">
                신규 갤러리
              </h2>
              <Link href={`${SITE.base}/notice/photo`} aria-label="갤러리 더보기">
                <Plus className="size-7" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="pt-8">
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {galleries.map((item) => (
                  <li key={item.title}>
                    <a href="#" className="group block">
                      <span className="relative block aspect-[3/2] overflow-hidden rounded-lg bg-neutral-200 transition-transform group-hover:scale-[1.02]">
                        <Image
                          src={item.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </span>
                      <span className="mt-4 block group-hover:underline">
                        {item.title}
                      </span>
                      <time
                        dateTime={item.date}
                        className="block text-neutral-500 text-sm"
                      >
                        {item.date}
                      </time>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================
            학술지 · 학술행사 · 학회자료실
            ============================================================ */}
        <section
          aria-label="학술지 · 학술행사 · 학회자료실"
          className="bg-neutral-50 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
            {/* 학술지 */}
            <h2 className="mb-6 text-2xl font-bold lg:text-3xl">학술지</h2>
            <ul className="grid gap-6 lg:grid-cols-3">
              {journals.map((journal) => (
                <li
                  key={journal.title}
                  className="flex gap-6 rounded-lg border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-xl"
                >
                  <span className="relative flex aspect-[3/4] w-24 shrink-0 items-center justify-center bg-neutral-200 text-neutral-400 shadow-[6px_6px_0_rgb(0_0_0/0.12)]">
                  <Image
                          src={journal.src}
                          alt={journal.title}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                  </span>
                  <div className="flex flex-col">
                    <h3 className="text-xl font-bold">{journal.title}</h3>
                    <p className="mt-2 text-neutral-600">{journal.desc}</p>
                    <a
                      href="#"
                      className="mt-auto inline-flex items-center gap-2 self-start rounded-2xl bg-neutral-200 px-4 py-2 text-sm hover:bg-[#602AEA] hover:text-white"
                    >
                      사이트 바로가기 <ChevronRight className="size-4" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-16 grid gap-12 lg:grid-cols-2">
              {/* 학술행사 */}
              <div>
                <h2 className="mb-6 text-2xl font-bold lg:text-3xl">
                  학술행사
                </h2>
                <ul className="grid grid-cols-2 border-t border-l border-neutral-200 bg-white sm:grid-cols-4">
                  {events.map(({ label, Icon }) => (
                    <li
                      key={label}
                      className="flex flex-col items-center gap-4 border-r border-b border-neutral-200 px-3 py-8"
                    >
                      <Icon className="size-10" strokeWidth={1.5} />
                      <span className="text-lg font-bold">{label}</span>
                      <a
                        href="#"
                        className="px-4 py-1.5 rounded-2xl bg-neutral-200 px-4 py-2 text-sm hover:bg-[#602AEA] hover:text-white"
                      >
                        바로가기 <span className="sr-only">: {label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 학회자료실 */}
              <div>
                <h2 className="mb-6 text-2xl font-bold lg:text-3xl">
                  학회자료실
                </h2>
                <ul className="grid grid-cols-2 border-t border-l border-neutral-200 bg-white sm:grid-cols-4">
                  {archives.map((item) => (
                    <li
                      key={item.label}
                      className="border-r border-b border-neutral-200"
                    >
                      <a href="#" className="group block text-center">
                        <span className="flex items-baseline justify-center gap-1 py-10">
                          <span className="text-4xl font-bold">
                            {item.count}
                          </span>
                          <span>{item.unit}</span>
                        </span>
                        <span className="block bg-neutral-100 py-4 text-lg font-bold group-hover:bg-[#602AEA] group-hover:text-white">
                          {item.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
