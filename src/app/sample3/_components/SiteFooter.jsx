import { ArrowUpRight } from "lucide-react";
import { SITE, footerLinks, policyLinks } from "../_data/site";

// SNS 아이콘 (lucide 1.x 에는 브랜드 아이콘이 없어서 간단히 직접 그림)
const sns = [
  {
    label: "블로그",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M4 4h6.5c2.5 0 4 1.3 4 3.3 0 1.3-.7 2.2-1.7 2.6 1.4.4 2.4 1.5 2.4 3.1 0 2.3-1.7 3.8-4.4 3.8H4zm3 2.6v2.9h3c1 0 1.6-.6 1.6-1.5S11 6.6 10 6.6zm0 5.3v3h3.3c1.1 0 1.8-.6 1.8-1.5s-.7-1.5-1.8-1.5z" />
        <circle cx="19" cy="15.5" r="1.8" />
      </svg>
    ),
  },
  {
    label: "유튜브",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15V9l5.2 3z" />
      </svg>
    ),
  },
  {
    label: "인스타그램",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#1e302e] py-14 text-neutral-200 lg:py-16">
      <div className="mx-auto flex flex-col gap-10 px-5 lg:flex-row lg:gap-20 lg:px-10">
        {/* 로고 + 저작권 */}
        <div className="shrink-0">
          <p className="text-5xl tracking-[0.12em] text-[#f4efec] lg:text-6xl">
            {SITE.logo}
          </p>
          <p className="mt-3 text-neutral-400">
            Copyright © 2026 {SITE.nameEn}. All Rights Reserved.
          </p>
        </div>

        {/* 사업자 정보 + SNS */}
        <div className="leading-relaxed">
          <dl className="grid grid-cols-[auto_1fr] gap-x-2">
            <dt className="font-bold text-white">상호 |</dt>
            <dd>{SITE.name}</dd>
            <dt className="font-bold text-white">사업자등록번호 |</dt>
            <dd>[000-00-00000]</dd>
            <dt className="font-bold text-white">대표자 |</dt>
            <dd>[대표자명]</dd>
          </dl>
          <address className="mt-4 not-italic">
            <p>[주소]</p>
            <p>TEL : [00-0000-0000]</p>
          </address>
          <div className="mt-6">
            <ul className="flex gap-5">
              {sns.map((item) => (
                <li key={item.label}>
                  <a
                    href="#"
                    aria-label={item.label}
                    className="block text-white hover:text-[#8fd3c1]"
                  >
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 페이지 링크 */}
        <div className="lg:ml-auto">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-1">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ul className="space-y-3 font-bold text-white">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
