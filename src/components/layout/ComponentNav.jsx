"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { componentList } from "@/components/showcase/componentList";
import { cn } from "@/lib/utils";

// 컴포넌트 nav 를 보여줄 경로: 전체보기(/) 와 /components/...
// 샘플 레이아웃(/homepage/...) 등 나머지 페이지에서는 숨김
export function isShowcasePath(pathname) {
  return pathname === "/design" || pathname.startsWith("/design/components");
}

const navItems = [
  { href: "/design", label: "전체보기" },
  ...componentList.map(({ slug, labelKo, label }) => ({
    href: `/design/components/${slug}`,
    labelKo,
    label,
  })),
];

export default function ComponentNav() {
  const pathname = usePathname();
  if (!isShowcasePath(pathname)) return null;

  return (
    <aside className="fixed top-14 bottom-0 left-0 z-30 w-52 overflow-y-auto border-r border-neutral-800 bg-neutral-900 p-4 text-white">
      <h3 className="mb-3 text-lg">컴포넌트</h3>
      <nav>
        <ul className="flex flex-col gap-1">
          {navItems.map(({ href, labelKo, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex flex-wrap items-baseline gap-x-1.5 rounded-md px-3 py-1.5 text-sm text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white",
                    active && "bg-neutral-800 text-white",
                  )}
                >
                  {labelKo && <span>{labelKo}</span>}
                  <span
                    className={
                      labelKo
                        ? "whitespace-nowrap text-xs text-neutral-500"
                        : undefined
                    }
                  >
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
