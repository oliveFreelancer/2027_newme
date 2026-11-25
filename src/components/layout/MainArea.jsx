"use client";
import { usePathname } from "next/navigation";
import { isShowcasePath } from "@/components/layout/ComponentNav";
import { cn } from "@/lib/utils";

export default function MainArea({ children }) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "min-h-dvh bg-neutral-950 pt-14 pr-60",
        isShowcasePath(pathname) && "pl-52",
      )}
    >
      {children}
    </div>
  );
}
