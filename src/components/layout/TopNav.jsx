"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Blocks, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/design", label: "쇼케이스", Icon: LayoutGrid },
  { href: "/design/custom", label: "커스텀", Icon: Blocks },
];

export default function TopNav() {
  const pathname = usePathname();

  // 쇼케이스는 컴포넌트별 보기(/design/components/...)에서도 활성으로 표시
  const isActive = (href) =>
    href === "/design"
      ? pathname === "/design" || pathname.startsWith("/design/components")
      : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-neutral-800 bg-neutral-900">
      <nav className="flex h-full items-center gap-1 px-4">
        {/* 소개 페이지(/)로 돌아가기 */}
        <Link
          href="/"
          className="mr-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-neutral-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" />
          소개
        </Link>
        {navItems.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-lg text-neutral-400 bg-neutral-950 border border-neutral-950 transition-colors hover:bg-neutral-800 hover:border-neutral-800 hover:text-white",
              isActive(href) && "bg-neutral-800 text-white border-neutral-700",
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
