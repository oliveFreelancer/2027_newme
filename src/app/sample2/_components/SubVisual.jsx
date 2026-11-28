"use client";
import { usePathname } from "next/navigation";
import { findCurrent } from "../_data/menus";
import { Breadcrumb } from "./Breadcrumb";

// 서브 페이지 상단 배너: 1뎁스 메뉴 이름 + 경로 표시
// 배경 이미지를 넣으려면 bg-[url('/images/…')] bg-cover 를 추가하세요.
export function SubVisual() {
  const current = findCurrent(usePathname());

  return (
    <div className="bg-gradient-to-r from-gray-200 to--gray-50">
      <div className="mx-auto flex h-44 max-w-[1200px] flex-col justify-center gap-4 px-5 lg:h-60 lg:px-10">
        <p className="text-3xl font-bold text-neutral-800 lg:text-5xl">{current?.menu.label}</p>
        <Breadcrumb className="text-neutral-500" />
      </div>
    </div>
  );
}
