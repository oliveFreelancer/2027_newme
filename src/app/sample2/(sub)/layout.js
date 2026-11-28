import { SubVisual } from "../_components/SubVisual";
import { SubTabs } from "../_components/SubTabs";

/*
  서브 페이지 공통 틀 (메인에는 적용되지 않음)
  (sub) 처럼 괄호로 감싼 폴더는 주소에 나타나지 않아요. → /sample2/about/intro
  상단 배너(메뉴 이름 + 경로) → 탭 → 페이지 제목 → 각 페이지 내용
*/
export default function SubLayout({ children }) {
  return (
    <>
      <SubVisual />
      <div className="mx-auto max-w-[1200px] px-5 pb-20 lg:px-10 lg:pb-28">
        <SubTabs />
        <div className="pt-8 lg:pt-10">{children}</div>
      </div>
    </>
  );
}
