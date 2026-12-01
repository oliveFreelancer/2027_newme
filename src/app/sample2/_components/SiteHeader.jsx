"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Power, UserRound, X } from "lucide-react";
import {
  SITE,
  getMenuBase,
  getMenuHref,
  menus,
  policyLinks,
} from "../_data/menus";

/*
  sample2 공통 헤더 (메인·서브 모든 페이지)
  - PC: 메뉴에 마우스를 올리면 흰 배경 + 해당 메뉴의 서브메뉴 묶음이 펼쳐짐
  - 햄버거: 왼쪽에서 나오는 전체 메뉴 (모바일 = 전체 화면 / PC = 왼쪽 패널)
  - 지금 보고 있는 페이지가 속한 메뉴에는 밑줄
*/

// 로고 (메가메뉴가 열려 헤더가 흰 배경일 때 안쪽 색이 바뀜)
function Logo({ isActive }) {
  return (
    <svg
      width="48"
      height="102"
      viewBox="0 0 111 102"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="69.2135"
        height="69.5"
        strokeWidth="7"
        stroke={isActive ? "#602AEA" : "#9E9E9E"}
      />
      <rect
        x="17.793"
        y="17.8438"
        width="40.6334"
        height="40.8125"
        strokeWidth="7"
        stroke={isActive ? "#9E9E9E" : "#fff"}
      />
      <rect
        x="37.5"
        y="29"
        width="69.2135"
        height="69.5"
        strokeWidth="7"
        stroke="#E5E5E5"
      />
      <rect
        x="48.293"
        y="39.8438"
        width="47.6334"
        height="47.8125"
        fill={isActive ? "#602AEA" : "#9E9E9E"}
      />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [hoveredMenu, setHoveredMenu] = useState(null); // PC: 마우스 올린 메뉴 id
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // 햄버거 전체 메뉴
  const [openDrawerMenu, setOpenDrawerMenu] = useState(null); // 전체 메뉴에서 펼친 메뉴

  const hamburgerRef = useRef(null);
  const drawerCloseRef = useRef(null);

  const isHeaderActive = hoveredMenu !== null; // 메뉴 펼침 → 헤더 흰 배경
  const hoveredGroups = menus.find((m) => m.id === hoveredMenu)?.groups ?? [];

  // 전체 메뉴: 열리면 뒤 스크롤 막고 닫기 버튼으로 포커스, Esc 로 닫기
  useEffect(() => {
    if (!isDrawerOpen) return;
    document.body.style.overflow = "hidden";
    drawerCloseRef.current?.focus();
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setIsDrawerOpen(false);
      hamburgerRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isDrawerOpen]);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setOpenDrawerMenu(null);
    hamburgerRef.current?.focus();
  };

  // 링크를 눌러 다른 페이지로 갈 때 메뉴들 닫기
  const onNavigate = () => {
    setHoveredMenu(null);
    setIsDrawerOpen(false);
    setOpenDrawerMenu(null);
  };

  // 키보드로 헤더 밖으로 나가면 메가메뉴 닫기
  const onHeaderBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setHoveredMenu(null);
  };

  // 밑줄: 마우스 올린 메뉴 (없으면 지금 페이지가 속한 메뉴)
  const isUnderlined = (menu) =>
    hoveredMenu
      ? hoveredMenu === menu.id
      : pathname.startsWith(getMenuBase(menu));

  return (
    <>
      {/* ============================================================
          헤더
          ============================================================ */}
      <header
        className={`relative z-40 transition-colors duration-300 ${
          isHeaderActive
            ? "bg-white text-neutral-900"
            : "bg-gradient-to-r from-[#602AEA] to-[#454EFF] text-white"
        }`}
        onMouseLeave={() => setHoveredMenu(null)}
        onBlur={onHeaderBlur}
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          {/* 로그인 · 회원가입 (PC) */}
          <div className="hidden justify-end gap-5 pt-3 text-[13px] lg:flex">
            <a href="#" className="hover:underline">
              로그인
            </a>
            <a href="#" className="hover:underline">
              회원가입
            </a>
          </div>

          <div className="flex h-16 items-center lg:h-20">
            {/* 로고 */}
            <h1 className="shrink-0 lg:w-72">
              <Link
                href={SITE.base}
                onClick={onNavigate}
                className="flex items-center gap-2"
              >
                <Logo isActive={isHeaderActive} />
                <span className="leading-tight">
                  <span className="block text-xl font-bold lg:text-2xl">
                    {SITE.name}
                  </span>
                  <span className="block text-[10px] tracking-wide opacity-80">
                    {SITE.nameEn}
                  </span>
                </span>
              </Link>
            </h1>

            {/* PC 메뉴 */}
            <nav aria-label="주메뉴" className="hidden h-full lg:block">
              <ul className="flex h-full">
                {menus.map((menu) => (
                  <li
                    key={menu.id}
                    className="h-full"
                    onMouseEnter={() => setHoveredMenu(menu.id)}
                  >
                    <Link
                      href={getMenuHref(menu)}
                      onFocus={() => setHoveredMenu(menu.id)}
                      onClick={onNavigate}
                      aria-current={
                        pathname.startsWith(getMenuBase(menu))
                          ? "true"
                          : undefined
                      }
                      className="flex h-full w-32 items-center text-lg xl:w-40"
                    >
                      <span
                        className={`border-b-2 pb-1 transition-colors ${
                          isUnderlined(menu)
                            ? "border-current"
                            : "border-transparent"
                        }`}
                      >
                        {menu.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 햄버거 (PC·모바일 공통: 전체 메뉴) */}
            <button
              ref={hamburgerRef}
              type="button"
              aria-label="전체 메뉴 열기"
              aria-expanded={isDrawerOpen}
              aria-controls="drawer-menu"
              onClick={() => setIsDrawerOpen(true)}
              className="ml-auto flex size-11 items-center justify-center"
            >
              <Menu className="size-7" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* PC 메가메뉴: 마우스 올린 메뉴의 서브메뉴 묶음 */}
        {isHeaderActive && (
          <div className="absolute inset-x-0 top-full hidden border-t border-neutral-100 bg-white text-neutral-900 shadow-[0_16px_24px_-16px_rgb(0_0_0/0.2)] lg:block">
            <div className="mx-auto flex max-w-[1440px] px-10 pt-10 pb-14">
              <div className="w-72 shrink-0" />
              <div className="flex">
                {hoveredGroups.map((group) => (
                  <div key={group.title} className="w-32 xl:w-40">
                    <p className="mb-5 text-lg">{group.title}</p>
                    <ul className="space-y-4 text-neutral-500">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={onNavigate}
                            aria-current={
                              pathname === link.href ? "page" : undefined
                            }
                            className={`hover:text-neutral-900 hover:underline ${
                              pathname === link.href
                                ? "font-bold text-neutral-900"
                                : ""
                            }`}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ============================================================
          전체 메뉴 (햄버거): 왼쪽에서 나옴 · 모바일 = 전체 화면 / PC = 왼쪽 패널
          ============================================================ */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50">
          {/* 뒤 배경: 서서히 어두워짐 */}
          <div
            className="absolute inset-0 animate-in bg-black/40 duration-300 fade-in"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <div
            id="drawer-menu"
            role="dialog"
            aria-modal="true"
            aria-label="전체 메뉴"
            // 왼쪽에 붙여서(left-0) 왼쪽에서 밀려 들어오게 (slide-in-from-left: tw-animate-css)
            className="absolute inset-y-0 left-0 flex w-full animate-in flex-col overflow-y-auto bg-white duration-300 ease-out slide-in-from-left sm:w-[420px]"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full border-2 border-neutral-900 text-[9px] font-bold"
                >
                  LOGO
                </span>
                <span className="text-lg font-bold">{SITE.name}</span>
              </span>
              <button
                ref={drawerCloseRef}
                type="button"
                aria-label="전체 메뉴 닫기"
                onClick={closeDrawer}
                className="flex size-10 items-center justify-center"
              >
                <X className="size-7" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 px-5">
              <a
                href="#"
                className="flex items-center justify-center gap-1.5 rounded-lg bg-[#602AEA] py-3 font-bold text-white"
              >
                <Power className="size-4" /> 로그인
              </a>
              <a
                href="#"
                className="flex items-center justify-center gap-1.5 rounded-lg bg-white py-3 font-bold shadow-[0_2px_10px_rgb(0_0_0/0.12)]"
              >
                <UserRound className="size-4" /> 회원가입
              </a>
            </div>

            <nav aria-label="전체 메뉴" className="px-8 pt-8">
              <ul>
                {menus.map((menu) => {
                  const isOpen = openDrawerMenu === menu.id;
                  return (
                    <li key={menu.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`drawer-${menu.id}`}
                        onClick={() =>
                          setOpenDrawerMenu(isOpen ? null : menu.id)
                        }
                        className="flex w-full items-center justify-between py-3 text-left text-2xl"
                      >
                        {menu.label}
                        <ChevronDown
                          className={`size-5 text-neutral-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={`drawer-${menu.id}`}
                          className="mb-3 rounded-lg bg-neutral-50 px-4 py-3"
                        >
                          {menu.groups.map((group) => (
                            <div key={group.title} className="py-1.5">
                              <p className="font-bold">{group.title}</p>
                              <ul className="text-neutral-600">
                                {group.links.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      onClick={onNavigate}
                                      aria-current={
                                        pathname === link.href
                                          ? "page"
                                          : undefined
                                      }
                                      className={`block py-1 ${pathname === link.href ? "font-bold text-[#602AEA]" : ""}`}
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto px-8 pt-6 pb-8">
              <ul className="space-y-3 font-bold text-neutral-400">
                {policyLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
