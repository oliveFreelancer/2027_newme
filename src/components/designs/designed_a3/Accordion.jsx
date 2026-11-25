"use client";
import {
  Accordion as BaseAccordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";

// iOS 설정 앱의 그룹 리스트처럼: 둥근 묶음 + 얇은 구분선 + 오른쪽 꺾쇠
export default function Accordion({ items = [] }) {
  return (
    <BaseAccordion
      type="single"
      collapsible
      className="w-full max-w-md overflow-hidden rounded-2xl bg-brand-100 shadow-[0_4px_20px_rgb(0_0_0/0.06)] ring-1 ring-black/5"
    >
      {items.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          className="relative after:absolute after:right-0 after:bottom-0 after:left-4 after:h-px after:bg-brand-300/60 last:after:hidden"
        >
          <AccordionTrigger className="flex w-full items-center justify-between px-4 py-3.5 text-left text-[17px] text-brand-900 transition-colors active:bg-brand-200 [&[data-state=open]>svg]:rotate-90">
            {item.title}
            <svg
              className="size-4 text-brand-500 transition-transform duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-[15px] leading-relaxed text-brand-600">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </BaseAccordion>
  );
}
