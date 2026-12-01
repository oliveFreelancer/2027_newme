"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { findCurrent } from "../_data/menus";

// 서브 탭 + 페이지 제목
// 1줄: 같은 메뉴 안의 묶음(그룹) 탭 → 누르면 그 묶음의 첫 페이지로
// 2줄: 지금 묶음 안의 페이지 탭 (2개 이상일 때만)
export function SubTabs() {
  const pathname = usePathname();
  const current = findCurrent(pathname);
  if (!current) return null;
  const { menu, group, link } = current;

  return (
    <div>
      {menu.groups.length > 1 && (
        <nav aria-label={`${menu.label} 메뉴`} className="overflow-x-auto">
          <ul className="flex min-w-max border-b border-neutral-200">
            {menu.groups.map((g) => {
              const isActive = g === group;
              return (
                <li key={g.title}>
                  <Link
                    href={g.links[0].href}
                    aria-current={isActive ? "true" : undefined}
                    className={`block border-b-2 px-5 py-4 text-lg transition-colors ${
                      isActive
                        ? "border-[#602AEA] font-bold text-[#602AEA]"
                        : "border-transparent text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    {g.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {group && group.links.length > 1 && (
        <nav aria-label={`${group.title} 메뉴`} className="pt-5">
          <ul className="flex flex-wrap gap-2">
            {group.links.map((l) => {
              const isActive = l === link;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-full border px-4 py-1.5 transition-colors ${
                      isActive
                        ? "border-[#602AEA] bg-[#602AEA] text-white"
                        : "border-neutral-300 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {link && (
        <h2 className="pt-10 text-3xl font-bold lg:text-4xl" id="page-title">
          {link.label}
        </h2>
      )}
    </div>
  );
}
