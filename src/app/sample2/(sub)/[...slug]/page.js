import { notFound, redirect } from "next/navigation";
import { ComingSoon } from "../../_components/ComingSoon";
import { SITE, findLinkByHref, getMenuHref, menus } from "../../_data/menus";

/*
  아직 폴더를 만들지 않은 메뉴 주소를 받아주는 페이지
  - /sample2/about 처럼 1뎁스 주소 → 그 메뉴의 첫 페이지로 이동
  - 메뉴에 있는 주소 → "준비 중" 안내 (서브 배너·탭은 그대로 보임)
  - 메뉴에 없는 주소 → 404
  해당 페이지 폴더(예: about/rules/page.js)를 만들면 그 파일이 먼저 보여요.
*/
export default async function CatchAllPage({ params }) {
  const { slug } = await params;
  const path = `${SITE.base}/${slug.join("/")}`;

  const menu = menus.find((m) => path === `${SITE.base}/${m.id}`);
  if (menu) redirect(getMenuHref(menu));

  if (!findLinkByHref(path)) notFound();
  return <ComingSoon />;
}
