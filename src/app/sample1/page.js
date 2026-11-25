"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Menu,
  Pause,
  Play,
  Plus,
  Search,
  X,
} from "lucide-react";

// 메인 비주얼 슬라이드
const SLIDE_COUNT = 3; // 슬라이드를 늘리면 이 숫자도 같이 바꿔주세요
const SLIDE_DELAY = 3000; // 다음 장면으로 넘어가는 시간 (ms)

/*
  기업 웹사이트 샘플 레이아웃
  - PC : 상단 GNB에 마우스를 올리면 전체 서브메뉴가 한 번에 내려오는 방식
  - 모바일 : 햄버거 버튼 → 전체 화면 메뉴 (메뉴명 누르면 서브메뉴 펼침)
  - [ ] 로 표시된 텍스트는 직접 채워 넣으세요.
*/

export default function Page() {
  const [isGnbOpen, setIsGnbOpen] = useState(false); // PC 전체 서브메뉴
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // 모바일 전체 메뉴
  const [openMobileDepth, setOpenMobileDepth] = useState(null); // 모바일 메뉴에서 펼친 1뎁스
  const [isSearchOpen, setIsSearchOpen] = useState(false); // 검색창
  const [isLangOpen, setIsLangOpen] = useState(false); // 언어 선택
  const [currentSlide, setCurrentSlide] = useState(0); // 메인 비주얼: 지금 보이는 장면 (0부터)
  const [isPlaying, setIsPlaying] = useState(true); // 메인 비주얼: 자동 재생 중인지
  const [isNewsPaused, setIsNewsPaused] = useState(false); // 뉴스 흐르는 슬라이드: 멈춤 여부

  const hamburgerRef = useRef(null);
  const heroVideoRefs = useRef([]); // 메인 비주얼 배경 동영상들
  const mobileCloseRef = useRef(null);

  // 모바일 메뉴: 열리면 뒤 화면 스크롤 막고 닫기 버튼으로 포커스, Esc 로 닫기
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setIsMobileMenuOpen(false);
      setOpenMobileDepth(null);
      hamburgerRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isMobileMenuOpen]);

  // 메인 비주얼 자동 재생: 일정 시간마다 다음 장면 → 마지막 다음은 처음으로
  // (장면이 바뀔 때마다 타이머를 새로 시작해서, 버튼으로 넘겨도 시간이 다시 계산됨)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDE_COUNT);
    }, SLIDE_DELAY);
    return () => clearTimeout(timer);
  }, [isPlaying, currentSlide]);

  // 배경 동영상: 소리 끄고 재생 (브라우저 자동재생 정책 대비)
  // 정지 버튼을 누르면 슬라이드와 함께 동영상도 멈춤
  useEffect(() => {
    heroVideoRefs.current.forEach((video) => {
      if (!video) return;
      video.muted = true;
      if (isPlaying) video.play().catch(() => {});
      else video.pause();
    });
  }, [isPlaying]);

  const goPrevSlide = () =>
    setCurrentSlide((currentSlide - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  const goNextSlide = () => setCurrentSlide((currentSlide + 1) % SLIDE_COUNT);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileDepth(null);
    hamburgerRef.current?.focus();
  };

  const toggleMobileDepth = (name) => {
    setOpenMobileDepth(openMobileDepth === name ? null : name);
  };

  // PC GNB: 키보드로 메뉴 밖으로 나가면 서브메뉴 닫기
  const onGnbBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setIsGnbOpen(false);
  };

  return (
    <div className="min-h-dvh bg-white text-neutral-900 transition-all ease-in-out">
      {/* 본문 바로가기 (키보드 사용자용) */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        본문 바로가기
      </a>

      {/* ============================================================
          헤더
          ============================================================ */}
      <header
        className="sticky top-0 z-50 border-b border-neutral-200 bg-white"
        onMouseLeave={() => setIsGnbOpen(false)}
        onBlur={onGnbBlur}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:h-20 lg:px-8">
          {/* 로고 */}
          <h1 className="lg:w-48">
            <a
              href="/sample1"
              className="block text-xl font-bold tracking-tight flex items-center gap-2"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.9611 5.27485C19.9611 5.27485 19.95 5.23043 19.9389 5.20822C19.9167 5.13604 19.8889 5.06941 19.85 5.00833C19.8389 4.99167 19.8333 4.97501 19.8222 4.95836C19.7722 4.88062 19.7167 4.81399 19.6556 4.75291C19.6389 4.73626 19.6222 4.72515 19.6056 4.71405C19.55 4.66408 19.4889 4.62521 19.4222 4.58634C19.4111 4.58079 19.4 4.56968 19.3889 4.56413L10.4944 0.116602C10.1833 -0.0388673 9.81667 -0.0388673 9.50556 0.116602L0.611111 4.55858C0.611111 4.55858 0.588889 4.57524 0.577778 4.58079C0.511111 4.61966 0.45 4.65852 0.394444 4.70849C0.377778 4.7196 0.361111 4.73071 0.35 4.74736C0.283333 4.80844 0.227778 4.87507 0.177778 4.9528C0.166667 4.96946 0.161111 4.98612 0.15 5.00278C0.111111 5.06385 0.0833333 5.13048 0.0611111 5.20266C0.0555556 5.22487 0.0444444 5.24708 0.0388889 5.26929C0.0166667 5.35813 0 5.44697 0 5.54692V14.4475C0 14.864 0.238889 15.2471 0.611111 15.4359L9.50556 19.8778C9.50556 19.8778 9.52222 19.8834 9.53333 19.889C9.58333 19.9112 9.63889 19.9334 9.7 19.95C9.72222 19.9556 9.73889 19.9667 9.76111 19.9722C9.83889 19.9889 9.91667 20 10 20C10.0833 20 10.1611 19.9889 10.2389 19.9722C10.2611 19.9722 10.2833 19.9611 10.3 19.95C10.3556 19.9334 10.4111 19.9167 10.4667 19.889C10.4778 19.889 10.4833 19.8834 10.4944 19.8778L19.3889 15.4359C19.7667 15.2471 20 14.864 20 14.4475V5.55247C20 5.45808 19.9833 5.36369 19.9611 5.2804V5.27485ZM10 2.34314L16.4167 5.55247L10 8.7618L3.58333 5.55247L10 2.34314ZM2.21667 7.34037L8.89445 10.6774V17.1016L2.21667 13.7646V7.34037ZM11.1111 17.1016V10.6774L17.7889 7.34037V13.7646L11.1111 17.1016Z"
                  fill="url(#paint0_linear_159_2)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_159_2"
                    x1="5.5"
                    y1="6"
                    x2="14.5"
                    y2="17"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FFFF00" />
                    <stop offset="0.576923" stopColor="#207DC6" />
                    <stop offset="1" stopColor="#209CFF" />
                  </linearGradient>
                </defs>
              </svg>
              <h1 className="text-3xl">NOVA</h1>
            </a>
          </h1>

          {/* PC GNB */}
          <nav
            aria-label="주메뉴"
            className="hidden h-full flex-1 justify-center lg:flex"
          >
            <ul
              className="flex h-full"
              onMouseEnter={() => setIsGnbOpen(true)}
              onFocus={() => setIsGnbOpen(true)}
            >
              <li className="h-full w-36">
                <a
                  href="#"
                  className="flex h-full items-center justify-center text-[17px] font-semibold hover:text-[#209CFF]"
                >
                  회사소개
                </a>
              </li>
              <li className="h-full w-36">
                <a
                  href="#"
                  className="flex h-full items-center justify-center text-[17px] font-semibold hover:text-[#209CFF]"
                >
                  AI 정보
                </a>
              </li>
              <li className="h-full w-36">
                <a
                  href="#"
                  className="flex h-full items-center justify-center text-[17px] font-semibold hover:text-[#209CFF]"
                >
                  미디어
                </a>
              </li>
              <li className="h-full w-36">
                <a
                  href="#"
                  className="flex h-full items-center justify-center text-[17px] font-semibold hover:text-[#209CFF]"
                >
                  제보센터
                </a>
              </li>
              <li className="h-full w-36">
                <a
                  href="#"
                  className="flex h-full items-center justify-center text-[17px] font-semibold hover:text-[#209CFF]"
                >
                  그룹사
                </a>
              </li>
            </ul>
          </nav>

          {/* 유틸 버튼 (검색 / 언어 / 햄버거) */}
          <div className="flex items-center justify-end gap-1 lg:w-48">
            <button
              type="button"
              aria-label="검색"
              aria-expanded={isSearchOpen}
              aria-controls="search-layer"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex size-10 items-center justify-center rounded-full transition-all ease-in hover:bg-[#209CFF] hover:text-white"
            >
              <Search className="size-6" strokeWidth={1.5} />
            </button>

            <div className="relative">
              <button
                type="button"
                aria-label="언어 선택"
                aria-expanded={isLangOpen}
                aria-controls="lang-list"
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex size-10 items-center justify-center rounded-full transition-all ease-in hover:bg-[#FFFF00] hover:text-black"
              >
                <HeartHandshake className="size-6" strokeWidth={1.5} />
              </button>
              {isLangOpen && (
                <ul
                  id="lang-list"
                  className="absolute top-full right-0 mt-2 w-28 overflow-hidden rounded-md border border-neutral-200 bg-white py-1 text-sm shadow-lg"
                >
                  <li className="p-2 hover:bg-[#FFFF00] hover:text-black">
                    협력업체
                  </li>
                  <li className="p-2 hover:bg-[#FFFF00] hover:text-black">
                    파트너
                  </li>
                </ul>
              )}
            </div>

            <button
              ref={hamburgerRef}
              type="button"
              aria-label="전체 메뉴 열기"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex size-10 items-center justify-center rounded-full hover:bg-neutral-100 lg:hidden"
            >
              <Menu className="size-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* PC 전체 서브메뉴 */}
        <div
          className={`absolute inset-x-0 top-full hidden border-b border-neutral-200 bg-white shadow-[0_12px_24px_-12px_rgb(0_0_0/0.15)] lg:block ${
            isGnbOpen ? "visible opacity-100" : "invisible opacity-0"
          } transition-opacity duration-200`}
        >
          <div className="mx-auto flex max-w-7xl px-8 py-8">
            <div className="w-48 shrink-0" />
            <div className="flex flex-1 justify-center">
              <ul className="w-36 space-y-3 text-center text-[15px] text-neutral-600">
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    기업소개
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    투자정보
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    해외법인
                  </a>
                </li>
              </ul>
              <ul className="w-36 space-y-3 text-center text-[15px] text-neutral-600">
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    AI 서비스 상담
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    AI 플랫폼
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    솔루션 플랜
                  </a>
                </li>
              </ul>
              <ul className="w-36 space-y-3 text-center text-[15px] text-neutral-600">
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    뉴스
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    이벤트
                  </a>
                </li>
              </ul>
              <ul className="w-36 space-y-3 text-center text-[15px] text-neutral-600">
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    보도자료
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    공지사항
                  </a>
                </li>
              </ul>
              <ul className="w-36 space-y-3 text-center text-[15px] text-neutral-600">
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    개요
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#209CFF]">
                    생활문화
                  </a>
                </li>
              </ul>
            </div>
            <div className="w-48 shrink-0" />
          </div>
        </div>

        {/* 검색창 */}
        {isSearchOpen && (
          <div
            id="search-layer"
            className="absolute inset-x-0 top-full border-b border-neutral-200 bg-white"
          >
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-6 lg:py-10"
            >
              <label htmlFor="site-search" className="sr-only">
                검색어
              </label>
              <input
                id="site-search"
                type="search"
                placeholder="검색어를 입력하세요"
                className="h-12 flex-1 border-b-2 border-neutral-900 px-1 text-lg outline-none placeholder:text-neutral-400 focus:border-[#209CFF] hover:border-[#209CFF]"
              />
              <button
                type="submit"
                aria-label="검색하기"
                className="flex size-12 items-center justify-center"
              >
                <Search
                  className="size-6 hover:text-[#209CFF]"
                  strokeWidth={1.5}
                />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* ============================================================
          모바일 전체 메뉴 (햄버거)
          ============================================================ */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="전체 메뉴"
          className="fixed inset-0 z-[60] overflow-y-auto bg-white lg:hidden"
        >
          <div className="flex h-16 items-center justify-between px-4">
            <a
              href="/sample1"
              className="font-bold tracking-tight flex items-center gap-1"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.9611 5.27485C19.9611 5.27485 19.95 5.23043 19.9389 5.20822C19.9167 5.13604 19.8889 5.06941 19.85 5.00833C19.8389 4.99167 19.8333 4.97501 19.8222 4.95836C19.7722 4.88062 19.7167 4.81399 19.6556 4.75291C19.6389 4.73626 19.6222 4.72515 19.6056 4.71405C19.55 4.66408 19.4889 4.62521 19.4222 4.58634C19.4111 4.58079 19.4 4.56968 19.3889 4.56413L10.4944 0.116602C10.1833 -0.0388673 9.81667 -0.0388673 9.50556 0.116602L0.611111 4.55858C0.611111 4.55858 0.588889 4.57524 0.577778 4.58079C0.511111 4.61966 0.45 4.65852 0.394444 4.70849C0.377778 4.7196 0.361111 4.73071 0.35 4.74736C0.283333 4.80844 0.227778 4.87507 0.177778 4.9528C0.166667 4.96946 0.161111 4.98612 0.15 5.00278C0.111111 5.06385 0.0833333 5.13048 0.0611111 5.20266C0.0555556 5.22487 0.0444444 5.24708 0.0388889 5.26929C0.0166667 5.35813 0 5.44697 0 5.54692V14.4475C0 14.864 0.238889 15.2471 0.611111 15.4359L9.50556 19.8778C9.50556 19.8778 9.52222 19.8834 9.53333 19.889C9.58333 19.9112 9.63889 19.9334 9.7 19.95C9.72222 19.9556 9.73889 19.9667 9.76111 19.9722C9.83889 19.9889 9.91667 20 10 20C10.0833 20 10.1611 19.9889 10.2389 19.9722C10.2611 19.9722 10.2833 19.9611 10.3 19.95C10.3556 19.9334 10.4111 19.9167 10.4667 19.889C10.4778 19.889 10.4833 19.8834 10.4944 19.8778L19.3889 15.4359C19.7667 15.2471 20 14.864 20 14.4475V5.55247C20 5.45808 19.9833 5.36369 19.9611 5.2804V5.27485ZM10 2.34314L16.4167 5.55247L10 8.7618L3.58333 5.55247L10 2.34314ZM2.21667 7.34037L8.89445 10.6774V17.1016L2.21667 13.7646V7.34037ZM11.1111 17.1016V10.6774L17.7889 7.34037V13.7646L11.1111 17.1016Z"
                  fill="url(#paint0_linear_159_2)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_159_2"
                    x1="5.5"
                    y1="6"
                    x2="14.5"
                    y2="17"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FFFF00" />
                    <stop offset="0.576923" stopColor="#207DC6" />
                    <stop offset="1" stopColor="#209CFF" />
                  </linearGradient>
                </defs>
              </svg>
              <h1 className="text-xl">NOVA</h1>
            </a>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="검색"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="flex size-10 items-center justify-center"
              >
                <Search className="size-6" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="계열사 선택"
                className="flex size-10 items-center justify-center"
              >
                <HeartHandshake className="size-6" strokeWidth={1.5} />
              </button>
              <button
                ref={mobileCloseRef}
                type="button"
                aria-label="전체 메뉴 닫기"
                onClick={closeMobileMenu}
                className="flex size-10 items-center justify-center"
              >
                <X className="size-6" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <nav aria-label="전체 메뉴" className="px-4 pt-2 pb-10">
            <ul>
              <li>
                <button
                  type="button"
                  aria-expanded={openMobileDepth === "business"}
                  aria-controls="m-depth-business"
                  onClick={() => toggleMobileDepth("business")}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-bold"
                >
                  회사소개
                  <ChevronDown
                    className={`size-5 transition-transform ${openMobileDepth === "business" ? "rotate-180" : ""}`}
                    strokeWidth={2.5}
                  />
                </button>
                {openMobileDepth === "business" && (
                  <ul
                    id="m-depth-business"
                    className="mb-2 space-y-1 rounded-md bg-neutral-50 px-4 py-3 text-[15px] text-neutral-600"
                  >
                    <li className="p-1.5">기업소개</li>
                    <li className="p-1.5">투자정보</li>{" "}
                    <li className="p-1.5">해외법인</li>
                  </ul>
                )}
              </li>

              <li>
                <button
                  type="button"
                  aria-expanded={openMobileDepth === "industry"}
                  aria-controls="m-depth-industry"
                  onClick={() => toggleMobileDepth("industry")}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-bold"
                >
                  AI 정보
                  <ChevronDown
                    className={`size-5 transition-transform ${openMobileDepth === "industry" ? "rotate-180" : ""}`}
                    strokeWidth={2.5}
                  />
                </button>
                {openMobileDepth === "industry" && (
                  <ul
                    id="m-depth-industry"
                    className="mb-2 space-y-1 rounded-md bg-neutral-50 px-4 py-3 text-[15px] text-neutral-600"
                  >
                    <li className="p-1.5">AI 서비스 상담</li>
                    <li className="p-1.5">AI 플랫폼</li>
                    <li className="p-1.5">솔루션 플랜</li>
                  </ul>
                )}
              </li>

              <li>
                <button
                  type="button"
                  aria-expanded={openMobileDepth === "archive"}
                  aria-controls="m-depth-archive"
                  onClick={() => toggleMobileDepth("archive")}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-bold"
                >
                  미디어
                  <ChevronDown
                    className={`size-5 transition-transform ${openMobileDepth === "archive" ? "rotate-180" : ""}`}
                    strokeWidth={2.5}
                  />
                </button>
                {openMobileDepth === "archive" && (
                  <ul
                    id="m-depth-archive"
                    className="mb-2 space-y-1 rounded-md bg-neutral-50 px-4 py-3 text-[15px] text-neutral-600"
                  >
                    <li className="p-1.5">뉴스</li>
                    <li className="p-1.5">이벤트</li>
                  </ul>
                )}
              </li>

              <li>
                <button
                  type="button"
                  aria-expanded={openMobileDepth === "media"}
                  aria-controls="m-depth-media"
                  onClick={() => toggleMobileDepth("media")}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-bold"
                >
                  제보센터
                  <ChevronDown
                    className={`size-5 transition-transform ${openMobileDepth === "media" ? "rotate-180" : ""}`}
                    strokeWidth={2.5}
                  />
                </button>
                {openMobileDepth === "media" && (
                  <ul
                    id="m-depth-media"
                    className="mb-2 space-y-1 rounded-md bg-neutral-50 px-4 py-3 text-[15px] text-neutral-600"
                  >
                    <li className="p-1.5">보도자료</li>
                    <li className="p-1.5">공지사항</li>
                  </ul>
                )}
              </li>

              <li>
                <button
                  type="button"
                  aria-expanded={openMobileDepth === "company"}
                  aria-controls="m-depth-company"
                  onClick={() => toggleMobileDepth("company")}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-bold"
                >
                  그룹사
                  <ChevronDown
                    className={`size-5 transition-transform ${openMobileDepth === "company" ? "rotate-180" : ""}`}
                    strokeWidth={2.5}
                  />
                </button>
                {openMobileDepth === "company" && (
                  <ul
                    id="m-depth-company"
                    className="mb-2 space-y-1 rounded-md bg-neutral-50 px-4 py-3 text-[15px] text-neutral-600"
                  >
                    <li className="p-1.5">개요</li>
                    <li className="p-1.5">생활문화</li>
                  </ul>
                )}
              </li>
            </ul>
          </nav>
        </div>
      )}

      <main id="main">
        {/* ============================================================
            메인 비주얼
            ============================================================ */}
        <section
          aria-roledescription="carousel"
          aria-label="메인 비주얼"
          className="relative h-[70svh] min-h-[480px] overflow-hidden bg-neutral-800 text-white lg:h-[80vh]"
        >
          {/* 슬라이드 1 */}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label="1 / 3"
            aria-hidden={currentSlide !== 0}
            inert={currentSlide !== 0}
            className={`absolute inset-0 flex items-end transition-opacity duration-1000 ease-in-out ${
              currentSlide === 0 ? "opacity-100" : "opacity-0"
            }`}
          >
            <video
              ref={(el) => {
                heroVideoRefs.current[0] = el;
              }}
              src="/videos/pixel1_trimmed.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
            {/* 글자가 잘 보이도록 영상 위를 살짝 어둡게 */}
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
            <div className="relative mx-auto w-full max-w-7xl px-4 pb-32 lg:px-8 lg:pb-40">
              <h2 className="text-4xl leading-tight font-bold lg:text-7xl">
                <strong className="text-[#FFFF00]">AI와 데이터</strong>를 연결해
                <br />
                고객의 성과로 연결합니다.
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/80 lg:text-2xl">
                전략 수립부터 지속 가능한 디지털 전환을 약속합니다.
              </p>
              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-sm font-semibold hover:bg-white hover:text-neutral-900"
              >
                WHY USE THIS? <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          {/* 슬라이드 2 */}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label="2 / 3"
            aria-hidden={currentSlide !== 1}
            inert={currentSlide !== 1}
            className={`absolute inset-0 flex items-end transition-opacity duration-1000 ease-in-out ${
              currentSlide === 1 ? "opacity-100" : "opacity-0"
            }`}
          >
            <video
              ref={(el) => {
                heroVideoRefs.current[1] = el;
              }}
              src="/videos/pixel2_trimmed.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
            {/* 글자가 잘 보이도록 영상 위를 살짝 어둡게 */}
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
            <div className="relative mx-auto w-full max-w-7xl px-4 pb-32 lg:px-8 lg:pb-40">
              <h2 className="text-4xl leading-tight font-bold lg:text-7xl">
                <strong className="text-[#FFFF00]">컨설팅</strong>부터
                <strong className="text-[#FFFF00]">운영</strong>까지
                <br />
                기업의 미래를 설계합니다.
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/80 lg:text-2xl">
                기업의 데이터와 업무에 AI를 적용해 더 빠른 판단을 가능하게
                합니다.
              </p>
              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-sm font-semibold hover:bg-white hover:text-neutral-900"
              >
                WHAT WE NEED <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          {/* 슬라이드 3 */}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label="3 / 3"
            aria-hidden={currentSlide !== 2}
            inert={currentSlide !== 2}
            className={`absolute inset-0 flex items-end transition-opacity duration-1000 ease-in-out ${
              currentSlide === 2 ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* 배경 동영상 (소리 없음 · 반복 재생) */}
            <video
              ref={(el) => {
                heroVideoRefs.current[2] = el;
              }}
              src="/videos/pixel3_trimmed.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
            {/* 글자가 잘 보이도록 영상 위를 살짝 어둡게 */}
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
            <div className="relative mx-auto w-full max-w-7xl px-4 pb-32 lg:px-8 lg:pb-40">
              <h2 className="text-4xl leading-tight font-bold lg:text-7xl">
                <strong className="text-[#209CFF]">AI ERP 클라우드</strong>와
                운영 서비스
                <br />
                앞서가는 IT 전 과정을 지원합니다.
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/80 lg:text-2xl">
                최신 소식과 디지털 인사이트를 만나보세요
              </p>
              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-sm font-semibold hover:bg-white hover:text-neutral-900"
              >
                WHAT WE DO <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          {/* 슬라이드 컨트롤: 번호 · 진행 바 · 이전 / 정지·재생 / 다음 */}
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 pb-10 text-sm text-white/80 lg:px-8 lg:pb-14">
              <span aria-live={isPlaying ? "off" : "polite"}>
                <strong className="text-white">
                  {String(currentSlide + 1).padStart(2, "0")}
                </strong>
                {" / "}
                {String(SLIDE_COUNT).padStart(2, "0")}
              </span>
              <span className="h-0.5 w-24 bg-white/30" aria-hidden="true">
                <span
                  className="block h-full bg-white transition-all duration-700"
                  style={{
                    width: `${((currentSlide + 1) / SLIDE_COUNT) * 100}%`,
                  }}
                />
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="이전 장면"
                  onClick={goPrevSlide}
                  className="flex size-9 items-center justify-center rounded-full hover:bg-white/15"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label={isPlaying ? "자동 재생 정지" : "자동 재생 시작"}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex size-9 items-center justify-center rounded-full hover:bg-white/15"
                >
                  {isPlaying ? (
                    <Pause className="size-4" />
                  ) : (
                    <Play className="size-4" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="다음 장면"
                  onClick={goNextSlide}
                  className="flex size-9 items-center justify-center rounded-full hover:bg-white/15"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        <section
          aria-labelledby="about-title"
          className="bg-neutral-50 py-16 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-8 lg:mb-12 text-center">
              <h2
                id="business-title"
                className="text-2xl font-bold lg:text-7xl"
              >
                통합 디지털 혁신 파트너, IT-NOVA
              </h2>
              <p className="pt-6 text-2xl">
                AI, 클라우드, ERP부터 산업 특화 솔루션까지 비즈니스 혁신의 A to
                Z를 완성합니다.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="group relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-500 ease-in-out group-hover:-translate-x-full group-focus-within:-translate-x-full"
                >
                  <Image
                    src="/images/bg1.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative p-6 text-white transition-colors duration-500 group-hover:text-neutral-900 group-focus-within:text-neutral-900 lg:p-8">
                  <strong className="block text-3xl font-bold lg:text-4xl">
                    AI
                  </strong>
                  <p className="mt-4 text-base font-medium lg:text-lg">
                    AI SOLUTION을 통한 비지니스 원스톱
                  </p>
                </div>
              </div>
              <div className="group relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-500 ease-in-out group-hover:-translate-x-full group-focus-within:-translate-x-full"
                >
                  <Image
                    src="/images/bg2.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative p-6 text-white transition-colors duration-500 group-hover:text-neutral-900 group-focus-within:text-neutral-900 lg:p-8">
                  <strong className="block text-3xl font-bold lg:text-4xl">
                    ERP
                  </strong>
                  <p className="mt-4 text-base font-medium lg:text-lg">
                    안정적인 운영과 개발 고도화
                  </p>
                </div>
              </div>
              <div className="group relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-500 ease-in-out group-hover:-translate-x-full group-focus-within:-translate-x-full"
                >
                  <Image
                    src="/images/bg4.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative p-6 text-white transition-colors duration-500 group-hover:text-neutral-900 group-focus-within:text-neutral-900 lg:p-8">
                  <strong className="block text-3xl font-bold lg:text-4xl">
                    CLOUD
                  </strong>
                  <p className="mt-4 text-base font-medium lg:text-lg">
                    세계 시장을 향한 글로벌 클라우드
                  </p>
                </div>
              </div>
              <div className="group relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-500 ease-in-out group-hover:-translate-x-full group-focus-within:-translate-x-full"
                >
                  <Image
                    src="/images/bg3.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative p-6 text-white transition-colors duration-500 group-hover:text-neutral-900 group-focus-within:text-neutral-900 lg:p-8">
                  <strong className="block text-3xl font-bold lg:text-4xl">
                    Global
                  </strong>
                  <p className="mt-4 text-base font-medium lg:text-lg">
                    AWS 관리형 해외 법인 설림
                  </p>
                </div>
              </div>
              <div className="group relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-500 ease-in-out group-hover:-translate-x-full group-focus-within:-translate-x-full"
                >
                  <Image
                    src="/images/bg5.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative p-6 text-white transition-colors duration-500 group-hover:text-neutral-900 group-focus-within:text-neutral-900 lg:p-8">
                  <strong className="block text-3xl font-bold lg:text-4xl">
                    Share
                  </strong>
                  <p className="mt-4 text-base font-medium lg:text-lg">
                    매출 분석 업그레이드 구축
                  </p>
                </div>
              </div>
              <div className="group relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-500 ease-in-out group-hover:-translate-x-full group-focus-within:-translate-x-full"
                >
                  <Image
                    src="/images/bg6.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative p-6 text-white transition-colors duration-500 group-hover:text-neutral-900 group-focus-within:text-neutral-900 lg:p-8">
                  <strong className="block text-3xl font-bold lg:text-4xl">
                    Platform
                  </strong>
                  <p className="mt-4 text-base font-medium lg:text-lg">
                    사용자 친화적인 프로그램 셋팅
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="news-flow-title"
          className="overflow-hidden bg-gradient-to-b from-neutral-200 to-neutral-100 py-16 lg:py-24"
        >
          <style>{`
            @keyframes news-flow {
              from { transform: translateX(0); }
              to { transform: translateX(-50%); }
            }
          `}</style>

          <div className="mx-auto mb-8 flex max-w-7xl items-end justify-between px-4 lg:mb-12 lg:px-8">
            <h2 id="news-flow-title" className="text-2xl font-bold lg:text-4xl">
              Today News
            </h2>
            <button
              type="button"
              aria-label={
                isNewsPaused ? "뉴스 슬라이드 재생" : "뉴스 슬라이드 정지"
              }
              onClick={() => setIsNewsPaused(!isNewsPaused)}
              className="flex size-10 items-center justify-center rounded-full border border-neutral-400 hover:bg-white"
            >
              {isNewsPaused ? (
                <Play className="size-4" />
              ) : (
                <Pause className="size-4" />
              )}
            </button>
          </div>

          <div className="group/flow mx-auto max-w-7xl overflow-hidden px-4 lg:px-8">
            <div
              className="flex w-max animate-[news-flow_40s_linear_infinite] group-hover/flow:[animation-play-state:paused] group-focus-within/flow:[animation-play-state:paused]"
              style={
                isNewsPaused ? { animationPlayState: "paused" } : undefined
              }
            >
              <ul className="flex gap-6 pr-6">
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img01.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2027 현지화된 기능을 통해 안정적 성장을 지원받고 글로벌
                      확장을 추진
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      중견·중소기업 운영에 최적화된 ERI로 파트너로
                      중견중소기업을 위해 강력한 비즈니스 컨설팅을 제공합니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img02.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2026 11월 기업의 성장을 위한 내부시스템은 가볍고 빠르게
                      처리기술 오픈
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      매년 솔루션 업데이트를 여러 번 교체할 필요가 없는 Business
                      One은 다양한 프로세스가 구현될 수 있도록 확장성을
                      보장합니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img03.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      AER 통합데이터 처리 시스템 구축, 이번 달 IT수상 대상
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      스타트업부터 성장하는 기업을 위해 프로세스를 효율적으로
                      관리하고 수익성 있는 기업 혁신을 도모하는 강력한 도구를
                      제공하고 있습니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img04.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2026 통합 마스터 데이터 체계 확립, 일치 프로세스 제공
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      한국에서의 지속적인 성장을 도모하는 기업과 글로벌 확장을
                      모색하여 빠르게 회사를 운영 경쟁력을 확장시켜 글로벌 마진
                      기업으로 성장을 도모하고있습니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img05.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2025 현지화된 기능을 통해 안정적 성장을 지원받고 글로벌
                      확장을 추진
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      중견·중소기업 운영에 최적화된 ERI로 파트너로
                      중견중소기업을 위해 강력한 비즈니스 컨설팅을 제공합니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img06.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      올해 말, 인메모리 컴퓨팅 처리 시스템 구축 선택
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      스타트업부터 성장하는 기업을 위해 프로세스를 효율적으로
                      관리하고 수익성 있는 기업 혁신을 도모하는 강력한 도구를
                      제공하고 있습니다.
                    </p>
                  </div>
                </li>
              </ul>

              {/* 반복 */}
              <ul className="flex gap-6 pr-6">
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img01.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2027 현지화된 기능을 통해 안정적 성장을 지원받고 글로벌
                      확장을 추진
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      중견·중소기업 운영에 최적화된 ERI로 파트너로
                      중견중소기업을 위해 강력한 비즈니스 컨설팅을 제공합니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img02.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2026 11월 기업의 성장을 위한 내부시스템은 가볍고 빠르게
                      처리기술 오픈
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      매년 솔루션 업데이트를 여러 번 교체할 필요가 없는 Business
                      One은 다양한 프로세스가 구현될 수 있도록 확장성을
                      보장합니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img03.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      AER 통합데이터 처리 시스템 구축, 이번 달 IT수상 대상
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      스타트업부터 성장하는 기업을 위해 프로세스를 효율적으로
                      관리하고 수익성 있는 기업 혁신을 도모하는 강력한 도구를
                      제공하고 있습니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img04.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2026 통합 마스터 데이터 체계 확립, 일치 프로세스 제공
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      한국에서의 지속적인 성장을 도모하는 기업과 글로벌 확장을
                      모색하여 빠르게 회사를 운영 경쟁력을 확장시켜 글로벌 마진
                      기업으로 성장을 도모하고있습니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img05.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      2025 현지화된 기능을 통해 안정적 성장을 지원받고 글로벌
                      확장을 추진
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      중견·중소기업 운영에 최적화된 ERI로 파트너로
                      중견중소기업을 위해 강력한 비즈니스 컨설팅을 제공합니다.
                    </p>
                  </div>
                </li>
                <li className="w-72 shrink-0 sm:w-80 lg:w-[380px]">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-neutral-200 text-neutral-400">
                    <Image
                      src="/images/img06.png"
                      alt="뉴스이미지"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold group-hover/news:underline lg:text-xl">
                      올해 말, 인메모리 컴퓨팅 처리 시스템 구축 선택
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      스타트업부터 성장하는 기업을 위해 프로세스를 효율적으로
                      관리하고 수익성 있는 기업 혁신을 도모하는 강력한 도구를
                      제공하고 있습니다.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        <section
          aria-labelledby="business-title"
          className="relative py-16 bg-[url('/images/bg1.png')] bg-cover bg-center bg-no-repeat lg:py-28"
        >
          <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-8 lg:mb-12 text-center text-white">
              <h2
                id="business-title"
                className="text-2xl font-bold lg:text-7xl"
              >
                고객과 함께 성장하는 IT-NOVA
              </h2>
              <p className="pt-6 text-2xl">
                다양한 부문의 기업과 함께 축적한 IT 경험과 책무
              </p>
            </div>

            <ul className="grid grid-cols-4 gap-4">
              <li className="pb-6 flex flex-col justify-center items-center bg-white">
                <Image
                  src="/images/icon1.png"
                  alt="수익 아이콘"
                  width={200}
                  height={200}
                />
                <div className="text-center">
                  <h3 className="text-lg font-bold group-hover:text-blue-700">
                    Ideas
                  </h3>
                  <p className="text-5xl text-[#209CFF]">83</p>
                </div>
              </li>
              <li className="pb-6 flex flex-col justify-center items-center bg-white">
                <Image
                  src="/images/icon2.png"
                  alt="수익 아이콘"
                  width={200}
                  height={200}
                />
                <div className="text-center">
                  <h3 className="text-lg font-bold group-hover:text-blue-700">
                    Clients
                  </h3>
                  <p className="text-5xl text-[#209CFF]">200+</p>
                </div>
              </li>
              <li className="pb-6 flex flex-col justify-center items-center bg-white">
                <Image
                  src="/images/icon3.png"
                  alt="수익 아이콘"
                  width={200}
                  height={200}
                />
                <div className="text-center">
                  <h3 className="text-lg font-bold group-hover:text-blue-700">
                    Solutions
                  </h3>
                  <p className="text-5xl text-[#209CFF]">1,025</p>
                </div>
              </li>
              <li className="pb-6 flex flex-col justify-center items-center bg-white">
                <Image
                  src="/images/icon4.png"
                  alt="수익 아이콘"
                  width={200}
                  height={200}
                />
                <div className="text-center">
                  <h3 className="text-lg font-bold group-hover:text-blue-700">
                    Developments
                  </h3>
                  <p className="text-5xl text-[#209CFF]">51</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* ============================================================ */}
        <section aria-labelledby="media-title" className="py-16 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-8 lg:mb-12">
              <h2 id="media-title" className="text-2xl font-bold lg:text-4xl">
                최신 소식
              </h2>
            </div>

            <div className="grid gap-12 lg:grid-cols-3">
              {/* 뉴스 카드 */}
              <div className="lg:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold">보도자료</h3>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-sm text-neutral-600 hover:text-neutral-900"
                  >
                    더보기 <Plus className="size-4" />
                  </a>
                </div>
                <ul className="grid gap-6 sm:grid-cols-2">
                  <li>
                    <a href="#" className="group block">
                      <div className="relative flex aspect-video items-center justify-center rounded-lg bg-neutral-200 text-neutral-400">
                        <Image
                          src="/images/img15.png"
                          alt="보도자료 이미지"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <p className="mt-3 line-clamp-2 font-semibold group-hover:underline">
                        이하연 이사장 모빌리티 사업 본부장, 자산관리 시장으로
                        사업 확장, 컨설팅 지원 확대{" "}
                        <span className="text-xs font-light text-gray-400">
                          SUI 경제 매거진
                        </span>
                      </p>
                      <time
                        dateTime="2026-01-01"
                        className="mt-2 block text-sm text-neutral-500"
                      >
                        2027.01.11
                      </time>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="group block">
                      <div className="relative flex aspect-video items-center justify-center rounded-lg bg-neutral-200 text-neutral-400">
                        <Image
                          src="/images/img14.png"
                          alt="보도자료 이미지"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <p className="mt-3 line-clamp-2 font-semibold group-hover:underline">
                        IT 기업의 탈바꿈, 클라우드와 AI 서비스 디지털전환
                        사업으로 확장, 2027 기술 혁신 주도{" "}
                        <span className="text-xs font-light text-gray-400">
                          맨허튼 매거진
                        </span>
                      </p>
                      <time
                        dateTime="2026-01-01"
                        className="mt-2 block text-sm text-neutral-500"
                      >
                        2026.09.23
                      </time>
                    </a>
                  </li>
                </ul>
              </div>

              {/* 공지사항 목록 */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold">공지사항</h3>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-sm text-neutral-600 hover:text-neutral-900"
                  >
                    더보기 <Plus className="size-4" />
                  </a>
                </div>
                <ul className="divide-y divide-neutral-200 border-y border-neutral-900">
                  <li>
                    <a
                      href="#"
                      className="flex items-center justify-between gap-4 py-4 hover:bg-neutral-50"
                    >
                      <span className="truncate">
                        AI 클라우드 연구특성화 시스템 등록 소식
                      </span>
                      <time
                        dateTime="2026-01-01"
                        className="shrink-0 text-sm text-neutral-500"
                      >
                        2026.01.01
                      </time>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center justify-between gap-4 py-4 hover:bg-neutral-50"
                    >
                      <span className="truncate">
                        한의대학교 캠퍼스 성장 사다리 구축 협약 체결
                      </span>
                      <time
                        dateTime="2026-01-01"
                        className="shrink-0 text-sm text-neutral-500"
                      >
                        2026.01.01
                      </time>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center justify-between gap-4 py-4 hover:bg-neutral-50"
                    >
                      <span className="truncate">
                        특허 등록 소식, 플랫폼 서비스를 위한 구독형 데이터 성장
                        지원
                      </span>
                      <time
                        dateTime="2026-01-01"
                        className="shrink-0 text-sm text-neutral-500"
                      >
                        2026.01.01
                      </time>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center justify-between gap-4 py-4 hover:bg-neutral-50"
                    >
                      <span className="truncate">
                        2027년도 연구개발특구육성 사업 착수
                      </span>
                      <time
                        dateTime="2026-01-01"
                        className="shrink-0 text-sm text-neutral-500"
                      >
                        2026.01.01
                      </time>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        <section
          aria-labelledby="contact-title"
          className="bg-neutral-900 py-14 text-white lg:py-22"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 lg:flex-row lg:items-center lg:px-8">
            <div>
              <h2 id="contact-title" className="text-xl font-bold lg:text-7xl">
                AI를 연결해
                <br />
                기업의 내일을 설계합니다
              </h2>
              <p className="mt-2 text-white/70 text-2xl">
                고객의 대상 데이터를 실시간으로 검색하고 편리한 시스템 사용
                환경을 이용해보세요!
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 hover:bg-[#FFFF00]"
            >
              문의하기 <ArrowRight className="size-4" />
            </a>
          </div>
        </section>
      </main>

      {/* ============================================================ */}
      <footer className="border-t border-neutral-200 bg-white py-10 text-sm text-neutral-600 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <a href="#" className="font-bold text-neutral-900">
                  개인정보처리방침
                </a>
              </li>
              <li>
                <a href="#">이용약관</a>
              </li>
              <li>
                <a href="#">이메일무단수집거부</a>
              </li>
              <li>
                <a href="#">윤리경영</a>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              <label htmlFor="family-site" className="sr-only">
                패밀리사이트
              </label>
              <select
                id="family-site"
                defaultValue=""
                className="h-10 w-48 rounded-md border border-neutral-300 bg-white px-3"
              >
                <option value="" disabled>
                  FAMILY SITE
                </option>
                <option value="1">계열사 - 생활문화</option>
                <option value="2">계열사 - 의류쇼핑</option>
              </select>
              <button
                type="button"
                className="h-10 rounded-md bg-neutral-900 px-4 font-semibold text-white"
              >
                이동
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-8">
            <div className="font-bold tracking-tight flex items-center gap-2 text-black">
              <svg
                width="40"
                height="40"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.9611 5.27485C19.9611 5.27485 19.95 5.23043 19.9389 5.20822C19.9167 5.13604 19.8889 5.06941 19.85 5.00833C19.8389 4.99167 19.8333 4.97501 19.8222 4.95836C19.7722 4.88062 19.7167 4.81399 19.6556 4.75291C19.6389 4.73626 19.6222 4.72515 19.6056 4.71405C19.55 4.66408 19.4889 4.62521 19.4222 4.58634C19.4111 4.58079 19.4 4.56968 19.3889 4.56413L10.4944 0.116602C10.1833 -0.0388673 9.81667 -0.0388673 9.50556 0.116602L0.611111 4.55858C0.611111 4.55858 0.588889 4.57524 0.577778 4.58079C0.511111 4.61966 0.45 4.65852 0.394444 4.70849C0.377778 4.7196 0.361111 4.73071 0.35 4.74736C0.283333 4.80844 0.227778 4.87507 0.177778 4.9528C0.166667 4.96946 0.161111 4.98612 0.15 5.00278C0.111111 5.06385 0.0833333 5.13048 0.0611111 5.20266C0.0555556 5.22487 0.0444444 5.24708 0.0388889 5.26929C0.0166667 5.35813 0 5.44697 0 5.54692V14.4475C0 14.864 0.238889 15.2471 0.611111 15.4359L9.50556 19.8778C9.50556 19.8778 9.52222 19.8834 9.53333 19.889C9.58333 19.9112 9.63889 19.9334 9.7 19.95C9.72222 19.9556 9.73889 19.9667 9.76111 19.9722C9.83889 19.9889 9.91667 20 10 20C10.0833 20 10.1611 19.9889 10.2389 19.9722C10.2611 19.9722 10.2833 19.9611 10.3 19.95C10.3556 19.9334 10.4111 19.9167 10.4667 19.889C10.4778 19.889 10.4833 19.8834 10.4944 19.8778L19.3889 15.4359C19.7667 15.2471 20 14.864 20 14.4475V5.55247C20 5.45808 19.9833 5.36369 19.9611 5.2804V5.27485ZM10 2.34314L16.4167 5.55247L10 8.7618L3.58333 5.55247L10 2.34314ZM2.21667 7.34037L8.89445 10.6774V17.1016L2.21667 13.7646V7.34037ZM11.1111 17.1016V10.6774L17.7889 7.34037V13.7646L11.1111 17.1016Z"
                  fill="url(#paint0_linear_159_2)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_159_2"
                    x1="5.5"
                    y1="6"
                    x2="14.5"
                    y2="17"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FFFF00" />
                    <stop offset="0.576923" stopColor="#207DC6" />
                    <stop offset="1" stopColor="#209CFF" />
                  </linearGradient>
                </defs>
              </svg>
              <h1 className="text-3xl">NOVA</h1>
            </div>
            <address className="mt-4 space-y-1 leading-relaxed not-italic">
              <p>
                <span>[상호명]</span>
                <span className="mx-2 text-neutral-300">|</span>
                <span>대표이사 [이름]</span>
                <span className="mx-2 text-neutral-300">|</span>
                <span>사업자등록번호 [000-00-00000]</span>
              </p>
              <p>[주소: 서울특별시 00구 00로 00]</p>
              <p>
                <span>TEL [00-0000-0000]</span>
                <span className="mx-2 text-neutral-300">|</span>
                <span>FAX [00-0000-0000]</span>
                <span className="mx-2 text-neutral-300">|</span>
                <span>E-mail [mail@company.com]</span>
              </p>
            </address>
            <p className="mt-6 text-neutral-400">
              © KIMYUMEE PRODUCT WEB 2027. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* 맨 위로 */}
      <a
        href="#main"
        aria-label="맨 위로"
        className="fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg hover:bg-neutral-700 lg:right-8 lg:bottom-8"
      >
        <ArrowUp className="size-5" />
      </a>
    </div>
  );
}
