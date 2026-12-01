import Link from "next/link";
import { SITE } from "../_data/menus";

// 아직 만들지 않은 메뉴 페이지에 보이는 안내
export function ComingSoon() {
  return (
    <div className="rounded-2xl bg-neutral-50 px-6 py-20 text-center">
      <p className="text-xl font-bold">준비 중인 페이지예요.</p>
      <p className="mt-2 text-neutral-500">곧 내용을 채워 넣을게요.</p>
      <Link
        href={SITE.base}
        className="mt-8 inline-block rounded-full bg-[#602AEA] px-6 py-3 font-bold text-white hover:bg-[#4B1FC2]"
      >
        메인으로
      </Link>
    </div>
  );
}
