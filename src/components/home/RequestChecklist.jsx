"use client";
import { useState } from "react";
import { Check, Mail, RotateCcw } from "lucide-react";

const checklistItems = [
  { id: "responsive", label: "PC · 태블릿 · 휴대폰 모두 맞춰지는 반응형 화면" },
  { id: "domain", label: "인터넷 주소(도메인) 연결과 배포" },
  { id: "search", label: "네이버 · 구글 검색 등록" },
  { id: "contact-button", label: "전화 · 카카오톡 · 이메일 문의 버튼" },
  { id: "contact-form", label: "홈페이지에서 바로 받는 문의 양식" },
  { id: "map", label: "지도 · 오시는 길 안내" },
  { id: "board", label: "공지사항 · 소식 게시판" },
  { id: "gallery", label: "갤러리 · 포트폴리오 · 슬라이드" },
  { id: "language", label: "영어 등 다국어 페이지" },
  { id: "accessibility", label: "웹 접근성 점검 (공공기관 필수)" },
  { id: "maintenance", label: "오픈 후 내용 수정 · 관리" },
  { id: "loading", label: "로딩·빈 데이터·오류 경고 화면" },
];

export function RequestChecklist({ email, subject = "[웹사이트 제작 문의]" }) {
  const [selected, setSelected] = useState([]); // 고른 항목 id 목록

  const total = checklistItems.length;
  const count = selected.length;
  const percent = Math.round((count / total) * 100);

  const toggle = (id) => {
    setSelected(
      selected.includes(id)
        ? selected.filter((v) => v !== id)
        : [...selected, id],
    );
  };

  // 고른 항목이 적힌 문의 메일
  const pickedLabels = checklistItems
    .filter((item) => selected.includes(item.id))
    .map((item) => item.label);
  const mailBody = `안녕하세요, 웹사이트 제작 문의드립니다.

[원하는 항목]
${pickedLabels.map((label) => `- ${label}`).join("\n")}

1. 업체·기관명 (개인이면 성함):
2. 연락처:
3. 원하는 오픈 시기:

※ 기획안 파일(PPT·워드·엑셀·한글·PDF 등)을 첨부해 주세요.`;
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

  return (
    // globals.css 의 fieldset 초기화(border·padding 0) 때문에 카드 모양은 바깥 div 에 줌
    <div className="rounded-2xl border border-white/15 bg-neutral-950 p-6 lg:p-8">
      <fieldset>
        {/* <legend className="float-left text-lg font-bold">만들고 싶은 것 골라보기</legend> */}
        <span aria-live="polite" className="float-right text-neutral-400">
          <span className="sr-only">선택한 항목 </span>
          {count} / {total}
        </span>

        {/* 진행 바 */}
        <div
          role="progressbar"
          aria-label="선택한 항목 비율"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={count}
          aria-valuetext={`${total}개 중 ${count}개 선택`}
          className="clear-both mt-4 h-2 overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full rounded-full bg-white transition-[width] duration-300 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* 체크 목록 */}
        <div className="mt-5 grid gap-x-8 md:grid-cols-2">
          {checklistItems.map((item) => {
            const isChecked = selected.includes(item.id);
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/5"
              >
                {/* 실제 체크박스는 숨기고(키보드·스크린리더용), 동그라미 모양으로 보여줌 */}
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(item.id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex size-12 shrink-0 items-center justify-center rounded-full border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-blue-300 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-neutral-950 ${
                    isChecked ? "border-white" : "border-neutral-500"
                  }`}
                >
                  {isChecked && <span className="font-bold text-2xl">🛍️</span>}
                </span>
                <span className={isChecked ? "text-white" : "text-neutral-300"}>
                  {item.label}
                </span>
              </label>
            );
          })}
        </div>

        {/* 하단 버튼 */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
          <a
            href={count ? mailto : undefined}
            aria-disabled={!count}
            className={`inline-flex items-center gap-1 text-white rounded-full border-2 border-transparent px-4 py-3 [--gradient-angle:135deg] [background:linear-gradient(135deg,#4F46E5,#312E81)_padding-box,linear-gradient(var(--gradient-angle),#FFF7C7,#EAB308,#A16207,#EAB308)_border-box] shadow-[-4px_-2px_16px_0px_rgba(79,70,229,0.35),4px_2px_16px_0px_rgba(79,70,229,0.35)] inset-shadow-[2px_2px_1px_rgba(0,0,0,0.1),-2px_-2px_1px_rgba(255,255,255,0.2)] transition-[--gradient-angle,box-shadow,color] duration-1000 ease-in-out hover:[--gradient-angle:315deg] hover:text-[#FFF7C7] hover:shadow-[-2px_-1px_8px_0px_#ffffff,2px_1px_8px_0px_rgba(79,70,229,0.35)] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 cursor-pointer ${
              count
                ? "bg-white text-neutral-900 hover:bg-blue-50"
                : "pointer-events-none bg-white/10 text-neutral-500"
            }`}
          >
            고른 항목으로 문의하기
          </a>
          <button
            type="button"
            onClick={() =>
              setSelected(
                count === total ? [] : checklistItems.map((item) => item.id),
              )
            }
            className="rounded-full px-4 py-3 text-neutral-400 hover:text-white"
          >
            {count === total ? "모두 해제" : "모두 선택"}
          </button>
          {count > 0 && count < total && (
            <button
              type="button"
              onClick={() => setSelected([])}
              className="inline-flex items-center gap-1 rounded-full px-4 py-3 text-neutral-400 hover:text-white"
            >
              <RotateCcw className="size-4" /> 초기화
            </button>
          )}
          <p className="w-full text-neutral-300">
            잘 모르겠으면 고르지 않아도 괜찮아요. 상담하면서 필요한 것만 함께
            정해 드려요.
          </p>
        </div>
      </fieldset>
    </div>
  );
}
