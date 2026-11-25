"use client";
import {
  DropdownMenu as BaseDropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/DropdownMenu";

// iOS 컨텍스트 메뉴처럼: 반투명 블러 + 둥근 메뉴 + 항목 사이 얇은 구분선
export default function DropdownMenu({ trigger, items = [] }) {
  return (
    <BaseDropdownMenu>
      <DropdownMenuTrigger className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-600 px-5 text-[15px] font-semibold text-brand-on shadow-sm transition-all duration-150 outline-none hover:bg-brand-700 focus-visible:ring-3 focus-visible:ring-brand-400/60 active:scale-[0.97]">
        {trigger}
        <svg
          className="size-3.5 opacity-80"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="z-50 min-w-[14rem] overflow-hidden rounded-2xl bg-brand-100/85 shadow-[0_12px_40px_rgb(0_0_0/0.18)] ring-1 ring-black/5 backdrop-blur-xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
      >
        {items.map((item) => (
          <DropdownMenuItem
            key={item.label}
            onSelect={item.onSelect}
            className="cursor-pointer border-b border-brand-300/50 px-4 py-3 text-[15px] text-brand-900 outline-none last:border-b-0 data-[highlighted]:bg-brand-200"
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </BaseDropdownMenu>
  );
}
