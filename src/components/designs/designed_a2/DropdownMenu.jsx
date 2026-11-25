"use client";
import {
  DropdownMenu as BaseDropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/DropdownMenu";

export default function DropdownMenu({ trigger, items = [] }) {
  return (
    <BaseDropdownMenu>
      <DropdownMenuTrigger className="px-6 py-1 bg-brand-600 border-6 border-x-brand-500 border-y-brand-400 text-brand-on inline-flex items-center gap-2 transition-colors hover:bg-brand-700">
        {trigger}
        <svg
          className="w-3.5 h-3.5 text-brand-200"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={6}
        className="min-w-[10rem] border-6 border-x-brand-500 border-y-brand-400 bg-brand-100 overflow-hidden"
      >
        {items.map((item) => (
          <DropdownMenuItem
            key={item.label}
            onSelect={item.onSelect}
            className="px-3 py-2 text-sm text-brand-600 cursor-pointer outline-none data-[highlighted]:bg-brand-100"
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </BaseDropdownMenu>
  );
}
