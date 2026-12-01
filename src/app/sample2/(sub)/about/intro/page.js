// 학회소개 > 학회소개  (/sample2/about/intro)
// 페이지 제목(h2)은 서브 공통 틀에서 자동으로 나와요. 여기에는 내용만 채우세요.
export default function AboutIntroPage() {
  return (
    <div className="space-y-16">
      <section aria-labelledby="intro-vision" className="grid gap-10 lg:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-neutral-100 text-neutral-400">
          [학회 대표 이미지]
        </div>
        <div>
          <h3 id="intro-vision" className="text-2xl font-bold">
            [학회를 소개하는 한 줄 문장]
          </h3>
          <p className="mt-5 leading-relaxed text-neutral-600">
            [학회 설립 목적과 주요 활동을 소개하는 문단입니다. 두세 줄 정도로 학회가 어떤 일을 하는 곳인지 적어주세요.]
          </p>
          <p className="mt-4 leading-relaxed text-neutral-600">[두 번째 문단입니다.]</p>
        </div>
      </section>

      <section aria-labelledby="intro-goals">
        <h3 id="intro-goals" className="mb-6 text-2xl font-bold">
          주요 사업
        </h3>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-xl border border-neutral-200 p-6">
            <p className="font-bold text-[#602AEA]">01</p>
            <p className="mt-2 text-lg font-bold">[학술대회 개최]</p>
            <p className="mt-2 text-neutral-600">[설명]</p>
          </li>
          <li className="rounded-xl border border-neutral-200 p-6">
            <p className="font-bold text-[#602AEA]">02</p>
            <p className="mt-2 text-lg font-bold">[학회지 발간]</p>
            <p className="mt-2 text-neutral-600">[설명]</p>
          </li>
          <li className="rounded-xl border border-neutral-200 p-6">
            <p className="font-bold text-[#602AEA]">03</p>
            <p className="mt-2 text-lg font-bold">[국제 교류]</p>
            <p className="mt-2 text-neutral-600">[설명]</p>
          </li>
          <li className="rounded-xl border border-neutral-200 p-6">
            <p className="font-bold text-[#602AEA]">04</p>
            <p className="mt-2 text-lg font-bold">[연구 지원]</p>
            <p className="mt-2 text-neutral-600">[설명]</p>
          </li>
        </ul>
      </section>
    </div>
  );
}
