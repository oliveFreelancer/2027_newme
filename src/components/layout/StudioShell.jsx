"use client";
import { usePathname } from "next/navigation";
import TopNav from "@/components/layout/TopNav";
import ComponentNav from "@/components/layout/ComponentNav";
import MainArea from "@/components/layout/MainArea";
import SwitchButton from "@/components/design-system/SwitchButton";
import ColorSwitchButton from "@/components/design-system/ColorSwitchButton";

export function isStandalonePath(pathname) {
  return pathname.startsWith("/sample");
}

export default function StudioShell({ children }) {
  const pathname = usePathname();

  // 홈페이지
  if (isStandalonePath(pathname)) return children;

  return (
    <>
      {/* 상단 nav */}
      <TopNav />

      {/* 왼쪽: 컴포넌트 nav */}
      <ComponentNav />

      {/* 오른쪽: 필터 */}
      <aside className="fixed top-14 bottom-0 right-0 z-30 flex w-60 flex-col gap-4 overflow-y-auto border-l border-neutral-800 bg-neutral-900 p-4 text-white">
        <h3 className="text-lg">필터</h3>
        {/* 디자인 스위치 버튼 */}
        <SwitchButton />
        {/* 색상 스위치 버튼 */}
        <ColorSwitchButton />
      </aside>

      {/* 가운데: 양옆 패널 너비만큼 비움 (컴포넌트 nav 가 없는 페이지는 왼쪽 여백 없음) */}
      <MainArea>{children}</MainArea>
    </>
  );
}
