import { SITE } from "../../../_data/menus";

// 학회소개 > 회장 인사말  (/sample2/about/greeting)
export default function AboutGreetingPage() {
  return (
    <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
      <div className="flex aspect-[3/4] items-center justify-center rounded-2xl bg-neutral-100 text-neutral-400">
        [회장 사진]
      </div>
      <div>
        <p className="text-2xl leading-snug font-bold lg:text-3xl">
          [인사말 첫 문장 —
          <br />
          핵심 메시지를 한두 줄로]
        </p>
        <div className="mt-8 space-y-5 leading-relaxed text-neutral-600">
          <p>[인사말 본문 첫 문단입니다.]</p>
          <p>[인사말 본문 두 번째 문단입니다.]</p>
          <p>[인사말 본문 세 번째 문단입니다.]</p>
        </div>
        <p className="mt-10 text-right text-lg">
          {SITE.name} 회장 <strong className="ml-2 text-2xl">[이름]</strong>
        </p>
      </div>
    </div>
  );
}
