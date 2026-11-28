"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, House } from "lucide-react";
import { SITE, findCurrent, getMenuHref } from "../_data/menus";

// 경로 표시: 홈 > 학회소개 > 인사말
export function Breadcrumb({ className = "" }) {
  const current = findCurrent(usePathname());
  if (!current) return null;
  const { menu, link } = current;

  return (
    <nav aria-label="현재 위치" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href={SITE.base} className="flex items-center hover:underline">
            <House className="size-4" />
            <span className="sr-only">홈</span>
          </Link>
        </li>
        <li className="flex items-center gap-1.5">
          <ChevronRight aria-hidden="true" className="size-4 opacity-60" />
          <Link href={getMenuHref(menu)} className="hover:underline">
            {menu.label}
          </Link>
        </li>
        {link && (
          <li className="flex items-center gap-1.5">
            <ChevronRight aria-hidden="true" className="size-4 opacity-60" />
            <span aria-current="page">{link.label}</span>
          </li>
        )}
      </ol>
    </nav>
  );
}
