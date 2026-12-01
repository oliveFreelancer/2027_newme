"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { SITE, branches, pageMenus } from "../_data/site";

/*
  sample3 공통 헤더
  - 왼쪽: 분원 찾기 / 가운데: 로고 / 오른쪽: 전체 메뉴(햄버거)
  - PC(lg 이상): 버튼 아래로 드롭다운
  - 모바일·태블릿: 왼쪽 버튼 → 왼쪽에서 패널, 오른쪽 버튼 → 오른쪽에서 패널
  - Esc · 바깥 클릭으로 닫힘, 닫히면 누른 버튼으로 포커스 복귀
*/

function MenuPanel({ id, side, title, links, onClose }) {
  const isLeft = side === "left";
  return (
    <>
      {/* 모바일 뒤 배경 */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 animate-in bg-black/40 duration-300 fade-in lg:hidden"
      />
      <nav
        id={id}
        aria-label={title}
        className={`fixed inset-y-0 z-50 flex w-[85%] max-w-sm animate-in flex-col overflow-y-auto bg-white duration-300 ease-out ${
          isLeft
            ? "left-0 max-lg:slide-in-from-left"
            : "right-0 max-lg:slide-in-from-right"
        } lg:absolute lg:inset-y-auto lg:top-full lg:mt-3 lg:w-64 lg:max-w-none lg:overflow-visible lg:rounded-xl lg:border lg:border-neutral-200 lg:py-3 lg:shadow-xl lg:duration-200 lg:fade-in lg:slide-in-from-top-2 ${
          isLeft ? "lg:left-0" : "lg:right-0 lg:left-auto"
        }`}
      >
        {/* 모바일 패널 상단: 닫기 버튼 */}
        <div
          className={`flex px-5 py-4 lg:hidden ${isLeft ? "justify-end" : "justify-start"}`}
        >
          <button
            type="button"
            aria-label={`${title} 닫기`}
            onClick={onClose}
            className="flex size-11 items-center justify-center"
          >
            <X className="size-7" strokeWidth={1.25} />
          </button>
        </div>
        <ul className="pb-10 text-center text-lg text-neutral-700 lg:pb-0 lg:text-left lg:text-base">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={onClose}
                className="block px-6 py-3.5 hover:text-[#1d3a36] hover:underline lg:py-2.5 lg:hover:bg-neutral-50 lg:hover:no-underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState(null); // "branch" | "page" | null
  const headerRef = useRef(null);
  const branchBtnRef = useRef(null);
  const pageBtnRef = useRef(null);

  const toggle = (name) => setOpenMenu(openMenu === name ? null : name);

  const close = () => {
    const btn = openMenu === "branch" ? branchBtnRef : pageBtnRef;
    setOpenMenu(null);
    btn.current?.focus();
  };

  useEffect(() => {
    if (!openMenu) return;
    const btn = openMenu === "branch" ? branchBtnRef : pageBtnRef;

    // 모바일 패널일 때만 뒤 스크롤 막기
    const isMobile = !window.matchMedia("(min-width: 1024px)").matches;
    if (isMobile) document.body.style.overflow = "hidden";

    // 열리면 화면에 보이는 첫 항목으로 포커스 (모바일: 닫기 버튼 / PC: 첫 메뉴)
    const focusables =
      document
        .getElementById(`${openMenu}-menu`)
        ?.querySelectorAll("button, a") ?? [];
    [...focusables].find((el) => el.offsetParent !== null)?.focus();

    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      btn.current?.focus();
    };
    const onDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [openMenu]);

  return (
    // backdrop-blur 같은 효과를 주면 안쪽 fixed 패널 위치가 깨지니 단색 배경 유지
    <header ref={headerRef} className="sticky top-0 z-40 bg-white">
      <div className="mx-auto grid h-16 grid-cols-[1fr_auto_1fr] items-center px-5 lg:h-20 lg:px-10">
        {/* 왼쪽: 분원 찾기 */}
        <div className="relative justify-self-start">
          <button
            ref={branchBtnRef}
            type="button"
            aria-expanded={openMenu === "branch"}
            aria-controls="branch-menu"
            onClick={() => toggle("branch")}
            className="flex h-11 items-center gap-1.5 text-neutral-700 hover:text-[#1d3a36]"
          >
            분원찾기
            <ChevronDown
              aria-hidden="true"
              className={`size-4 transition-transform ${openMenu === "branch" ? "rotate-180" : ""}`}
            />
          </button>
          {openMenu === "branch" && (
            <MenuPanel
              id="branch-menu"
              side="left"
              title="분원 목록"
              links={branches}
              onClose={close}
            />
          )}
        </div>

        {/* 가운데: 로고 */}
        <h1>
          <Link
            href={SITE.base}
            className="block text-2xl font-bold text-[#1d3a36] lg:text-3xl"
          >
            {SITE.logo}
            <span className="sr-only"> {SITE.name}</span>
          </Link>
        </h1>

        {/* 오른쪽: 전체 메뉴 */}
        <div className="relative justify-self-end">
          <button
            ref={pageBtnRef}
            type="button"
            aria-label={
              openMenu === "page" ? "전체 메뉴 닫기" : "전체 메뉴 열기"
            }
            aria-expanded={openMenu === "page"}
            aria-controls="page-menu"
            onClick={() => toggle("page")}
            className="flex size-11 items-center justify-center text-neutral-800"
          >
            <Menu className="size-7" strokeWidth={1.5} />
          </button>
          {openMenu === "page" && (
            <MenuPanel
              id="page-menu"
              side="right"
              title="전체 메뉴"
              links={pageMenus}
              onClose={close}
            />
          )}
        </div>
      </div>
    </header>
  );
}
