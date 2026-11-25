"use client";
import {
  Accordion as BaseAccordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";

export default function Accordion({ items = [] }) {
  return (
    <BaseAccordion
      type="single"
      collapsible
      className="w-full max-w-md overflow-hidden border-6 border-x-brand-500 border-y-brand-400 text-brand-700 divide-y divide-brand-200"
    >
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger className="w-full flex justify-between items-center p-3 text-sm font-bold text-brand-800 bg-brand-100 [&[data-state=open]>svg]:rotate-180">
            {item.title}
            <svg
              className="w-4 h-4 text-brand-500 transition-transform"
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
          </AccordionTrigger>
          <AccordionContent className="p-3 text-sm text-brand-700">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </BaseAccordion>
  );
}
