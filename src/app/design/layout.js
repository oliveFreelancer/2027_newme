import { DesignProvider } from "@/components/design-system/DesignProvider";
import StudioShell from "@/components/layout/StudioShell";

// /design 아래 페이지(쇼케이스·컴포넌트별 보기·커스텀) 공통 틀
// 상단 nav + 왼쪽 컴포넌트 nav + 오른쪽 디자인/컬러 필터
export default function DesignLayout({ children }) {
  return (
    <DesignProvider>
      <StudioShell>{children}</StudioShell>
    </DesignProvider>
  );
}
