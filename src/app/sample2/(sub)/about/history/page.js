// 학회소개 > 학회연혁  (/sample2/about/history)
export default function AboutHistoryPage() {
  return (
    <ol className="border-l-2 border-neutral-200">
      <li className="relative pb-12 pl-8">
        <span aria-hidden="true" className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-white bg-[#14463a]" />
        <p className="text-2xl font-bold text-[#14463a]">2026</p>
        <ul className="mt-3 space-y-2 text-neutral-700">
          <li>[11월 · 추계국제학술대회 개최]</li>
          <li>[05월 · 춘계학술대회 개최]</li>
        </ul>
      </li>
      <li className="relative pb-12 pl-8">
        <span aria-hidden="true" className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-white bg-[#14463a]" />
        <p className="text-2xl font-bold text-[#14463a]">2025</p>
        <ul className="mt-3 space-y-2 text-neutral-700">
          <li>[○월 · 연혁 내용]</li>
          <li>[○월 · 연혁 내용]</li>
        </ul>
      </li>
      <li className="relative pl-8">
        <span aria-hidden="true" className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-white bg-neutral-400" />
        <p className="text-2xl font-bold">[설립 연도]</p>
        <ul className="mt-3 space-y-2 text-neutral-700">
          <li>[○월 · 학회 창립]</li>
        </ul>
      </li>
    </ol>
  );
}
