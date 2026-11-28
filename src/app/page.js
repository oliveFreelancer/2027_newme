import Link from "next/link";
import localFont from "next/font/local";
import { RequestChecklist } from "@/components/home/RequestChecklist";
import { ArrowRight, Check } from "lucide-react";

const monaFont = localFont({
  src: [
    {
      path: "../../public/font/MonaS10x12.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/font/MonaS10x12-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/font/Mona12ColorEmoji.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["Pretendard", "sans-serif"],
});

// 이메일 문의 버튼: 받는 주소와 메일 본문 양식 (본문은 미리 채워져서 열림)
const CONTACT_EMAIL = "[이메일 주소]";
const MAIL_SUBJECT = "[웹사이트 제작 문의]";
const MAIL_BODY = `안녕하세요, 웹사이트 제작 문의드립니다.

1. 업체·기관명 (개인이면 성함):
2. 연락처:
3. 만들고 싶은 사이트 (예: 회사 소개, 가게 소개, 서비스 소개):
4. 원하는 오픈 시기:
5. 예상 예산 (모르면 비워두셔도 됩니다):

※ 기획안 파일(PPT·워드·엑셀·한글·PDF 등)을 이 메일에 첨부해 주세요.
※ 로고·사진이 있으면 함께 보내주세요. 없어도 괜찮습니다.`;
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(MAIL_BODY)}`;

export default function HomePage() {
  // break-keep: 한글이 단어 중간에서 줄바꿈되지 않게
  return (
    <div
      className={`${monaFont.className} min-h-dvh break-keep bg-white text-neutral-900 transition-all ease-in-out`}
    >
      {/* 본문 바로가기 (키보드 사용자용) */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        본문 바로가기
      </a>

      {/* ============================================================
          헤더
          ============================================================ */}
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex gap-6 h-16 items-center px-5 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-1 text-2xl font-bold tracking-tight"
          >
            <span className="block -scale-x-100">🪽</span>YMMM<span>🪽</span>
          </a>
          <nav aria-label="주메뉴" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-10 font-bold">
              <li>
                <a href="#for-who">이런 분께</a>
              </li>
              <li>
                <a href="#process">진행 방법</a>
              </li>
              <li>
                <a href="#price">비용</a>
              </li>
              <li>
                <a href="#works">작업 예시</a>
              </li>
              <li>
                <a href="#faq">자주 묻는 질문</a>
              </li>
            </ul>
          </nav>
          <a
            href="https://open.kakao.com/o/senOqzpb"
            target="_blank"
            className="ml-auto flex items-center gap-2 text-white font-bold rounded-full border-2 border-transparent px-10 py-1.5 [--gradient-angle:135deg] [background:linear-gradient(135deg,#4F46E5,#312E81)_padding-box,linear-gradient(var(--gradient-angle),#FFF7C7,#EAB308,#A16207,#EAB308)_border-box] shadow-[-4px_-2px_16px_0px_#ffffff,4px_2px_16px_0px_rgba(79,70,229,0.35)] inset-shadow-[2px_2px_1px_rgba(0,0,0,0.1),-2px_-2px_1px_rgba(255,255,255,0.2)] transition-[--gradient-angle,box-shadow,color] duration-1000 ease-in-out hover:[--gradient-angle:315deg] hover:text-[#FFF7C7] hover:shadow-[-2px_-1px_8px_0px_#ffffff,2px_1px_8px_0px_rgba(79,70,229,0.35)] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 cursor-pointer"
          >
            무료 상담 <span className="text-3xl">✉️</span>
          </a>
        </div>
      </header>

      <main id="main">
        <div className="flex">
          <div className="w-full lg:w-2/3">
            <section id="top" className="overflow-hidden">
              <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-20 lg:grid-cols-2 lg:px-8 lg:pt-24 lg:pb-28">
                <div>
                  <p className="mb-3 flex items-center gap-2">
                    코딩 · 디자인 몰라도 괜찮아요!
                    <span className="font-bold text-2xl">❤️</span>
                  </p>
                  <h1 className="text-4xl leading-tight tracking-tight lg:text-7xl">
                    그림판·메모장·PPT·워드·엑셀로 만든 기획안 그대로,
                    <br />
                    <span className="text-amber-400">
                      <strong className="tracking-tight">당신의</strong>
                      <strong className="tracking-tight">브랜드</strong>를 담은
                      공간을 만들어드려요
                    </span>
                  </h1>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-black">
                    평소 쓰시는 문서로 원하는 내용을 정리해서 보내주세요.
                    <br className="hidden sm:block" />
                    디자인 · 제작 · 인터넷 주소 연결(배포)까지 맡기실 수 있어요.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      className="flex items-center gap-2 text-white rounded-full border-2 border-transparent px-10 py-2 [--gradient-angle:135deg] [background:linear-gradient(135deg,#4F46E5,#312E81)_padding-box,linear-gradient(var(--gradient-angle),#FFF7C7,#EAB308,#A16207,#EAB308)_border-box] shadow-[-4px_-2px_16px_0px_#ffffff,4px_2px_16px_0px_rgba(79,70,229,0.35)] inset-shadow-[2px_2px_1px_rgba(0,0,0,0.1),-2px_-2px_1px_rgba(255,255,255,0.2)] transition-[--gradient-angle,box-shadow,color] duration-1000 ease-in-out hover:[--gradient-angle:315deg] hover:text-[#FFF7C7] hover:shadow-[-2px_-1px_8px_0px_#ffffff,2px_1px_8px_0px_rgba(79,70,229,0.35)] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 cursor-pointer"
                    >
                      기획안 보내고 무료 상담{" "}
                      <span className="font-bold text-2xl">🤫</span>
                    </a>
                    <a
                      href="#process"
                      className="flex text-white rounded-full border-2 border-transparent px-10 py-2 [--gradient-angle:135deg] [background:linear-gradient(135deg,#4F46E5,#312E81)_padding-box,linear-gradient(var(--gradient-angle),#FFF7C7,#EAB308,#A16207,#EAB308)_border-box] shadow-[-4px_-2px_16px_0px_#ffffff,4px_2px_16px_0px_rgba(79,70,229,0.35)] inset-shadow-[2px_2px_1px_rgba(0,0,0,0.1),-2px_-2px_1px_rgba(255,255,255,0.2)] transition-[--gradient-angle,box-shadow,color] duration-1000 ease-in-out hover:[--gradient-angle:315deg] hover:text-[#FFF7C7] hover:shadow-[-2px_-1px_8px_0px_#ffffff,2px_1px_8px_0px_rgba(79,70,229,0.35)] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 cursor-pointer"
                    >
                      진행 방법 보기
                    </a>
                  </div>
                  <p className="mt-5 text-neutral-500">
                    상담 · 견적은 무료이고, 영업일 기준 1~2일 안에 답장드려요.
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="relative mx-auto w-full max-w-md"
                >
                  <div className="flex justify-center gap-3">
                    <div className="flex w-24 flex-col items-center gap-2 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-neutral-200">
                      <span className="text-4xl">📊</span>
                      <span className="font-bold text-neutral-600">PPT</span>
                    </div>
                    <div className="flex w-24 flex-col items-center gap-2 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-neutral-200">
                      <span className="text-4xl">📋</span>
                      <span className="font-bold text-neutral-600">
                        워드 · 한글
                      </span>
                    </div>
                    <div className="flex w-24 flex-col items-center gap-2 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-neutral-200">
                      <span className="text-4xl">📗</span>
                      <span className="font-bold text-neutral-600">엑셀</span>
                    </div>
                  </div>

                  <div className="my-4 flex justify-center">
                    <span className="flex size-10 items-center justify-center rounded-full bg-amber-400 text-white">
                      <ArrowRight className="size-5 rotate-90" />
                    </span>
                  </div>

                  {/* 브라우저 */}
                  <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-neutral-200">
                    <div className="flex items-center gap-1.5 border-b border-neutral-100 px-4 py-3">
                      <span className="size-2.5 rounded-full bg-red-400" />
                      <span className="size-2.5 rounded-full bg-yellow-400" />
                      <span className="size-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 flex-1 rounded-full bg-neutral-100 px-3 py-1 text-neutral-500">
                        www.우리브랜드.com
                      </span>
                    </div>
                    <div className="space-y-3 p-5">
                      <div className="h-24 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-200" />
                      <div className="h-3 w-2/3 rounded bg-neutral-200" />
                      <div className="h-3 w-1/2 rounded bg-neutral-100" />
                      <div className="grid grid-cols-3 gap-2 pt-2">
                        <div className="h-14 rounded-md bg-neutral-100" />
                        <div className="h-14 rounded-md bg-neutral-100" />
                        <div className="h-14 rounded-md bg-neutral-100" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ============================================================
            이런 분께
            ============================================================ */}
            <section
              id="for-who"
              aria-labelledby="for-who-title"
              className="py-20 lg:py-28"
            >
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <h2
                  id="for-who-title"
                  className="mb-4 text-3xl font-bold lg:text-4xl"
                >
                  웹사이트가 필요한 누구나
                </h2>
                <p className="mb-12 text-neutral-600 text-lg">
                  업종과 규모에 맞게 필요한 것만 담아 만들어 드려요.
                </p>

                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <li className="rounded-2xl border border-neutral-200 p-6">
                    <span className="font-bold text-4xl">🌱</span>
                    <h3 className="mt-4 text-lg font-bold">스타트업</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      서비스 소개 · 투자 유치용 랜딩 페이지를 빠르게
                    </p>
                  </li>
                  <li className="rounded-2xl border border-neutral-200 p-6">
                    <span className="font-bold text-4xl">🏢</span>
                    <h3 className="mt-4 text-lg font-bold">기업</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      회사 소개 홈페이지 신규 제작 · 리뉴얼
                    </p>
                  </li>
                  <li className="rounded-2xl border border-neutral-200 p-6">
                    <span className="font-bold text-4xl">🏛️</span>
                    <h3 className="mt-4 text-lg font-bold">공공기관</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      웹 접근성 지침(KWCAG 2.2)을 지킨 기관 · 사업 홈페이지
                    </p>
                  </li>
                  <li className="rounded-2xl border border-neutral-200 p-6">
                    <span className="font-bold text-4xl">🏪</span>
                    <h3 className="mt-4 text-lg font-bold">자영업자</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      가게 소개 · 메뉴 · 오시는 길 · 예약 안내 페이지
                    </p>
                  </li>
                  <li className="rounded-2xl border border-neutral-200 p-6">
                    <span className="font-bold text-4xl">🫂</span>
                    <h3 className="mt-4 text-lg font-bold">개인 · 단체</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      퍼스널 페이지 · 포트폴리오 · 행사 · 모임 안내 페이지
                    </p>
                  </li>
                </ul>
              </div>
            </section>

            <section
              aria-labelledby="ready-title"
              className="bg-indigo-500 py-20 text-white lg:py-28"
            >
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <h2
                  id="ready-title"
                  className="mb-12 text-3xl font-bold lg:text-4xl"
                >
                  나의 브랜드를 위해 준비할 것!
                </h2>

                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border-2 border-transparent p-10 [--gradient-angle:135deg] [background:linear-gradient(135deg,#4F46E5,#312E81)_padding-box,linear-gradient(var(--gradient-angle),#FFF7C7,#EAB308,#A16207,#EAB308)_border-box] shadow-[-4px_-2px_16px_0px_#4046DC,4px_2px_16px_0px_rgba(26,11,127,0.5)] inset-shadow-[2px_2px_1px_rgba(0,0,0,0.1),-2px_-2px_1px_rgba(255,255,255,0.2)]">
                    <ul className="space-y-4 text-white">
                      <li className="flex gap-3">
                        <span>
                          <strong className="text-white">기획안 파일</strong>
                          <span className="block">
                            PPT · 워드 · 엑셀 · 한글 · PDF 무엇이든 괜찮아요.
                            넣고 싶은 내용과 메뉴만 적혀 있으면 돼요.
                          </span>
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span>
                          <strong>로고 · 사진</strong>
                          <span className="text-neutral-100">(있으면)</span>
                          <span className="block">
                            없으면 무료 이미지나 간단한 로고 방향을 함께 정해요.
                          </span>
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span>
                          <strong>마음에 드는 사이트 주소</strong>{" "}
                          <span className="text-neutral-100">(있으면)</span>
                          <span className="block">
                            &ldquo;이런 느낌이면 좋겠다&rdquo; 하는 곳이 있으면
                            분위기를 맞추기 쉬워요.
                          </span>
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl border-2 border-transparent p-10 [--gradient-angle:135deg] [background:linear-gradient(135deg,#4F46E5,#312E81)_padding-box,linear-gradient(var(--gradient-angle),#FFF7C7,#EAB308,#A16207,#EAB308)_border-box] shadow-[-4px_-2px_16px_0px_#4046DC,4px_2px_16px_0px_rgba(26,11,127,0.5)] inset-shadow-[2px_2px_1px_rgba(0,0,0,0.1),-2px_-2px_1px_rgba(255,255,255,0.2)]">
                    <h3 className="mb-5 text-xl font-bold">없어도 되는 것</h3>
                    <ul className="space-y-4">
                      <li className="flex gap-3">
                        <Check className="mt-1 size-5 shrink-0 text-blue-200" />
                        <span>
                          <strong>디자인 시안</strong>
                          <span className="block text-blue-100">
                            기획안을 보고 디자인부터 잡아드려요.
                          </span>
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <Check className="mt-1 size-5 shrink-0 text-blue-200" />
                        <span>
                          <strong>코딩 지식</strong>
                          <span className="block text-blue-100">
                            만드는 건 전부 제가 해요. 확인만 해주시면 돼요.
                          </span>
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <Check className="mt-1 size-5 shrink-0 text-blue-200" />
                        <span>
                          <strong>서버 · 도메인 지식</strong>
                          <span className="block text-blue-100">
                            인터넷 주소 구입부터 연결까지 안내하고 대신 설정해
                            드려요.
                          </span>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* ============================================================
            진행 방법
            ============================================================ */}
            <section
              id="process"
              aria-labelledby="process-title"
              className="py-20 lg:py-28"
            >
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <p className="mb-3 font-bold text-purple-700">PROCESS</p>
                <h2
                  id="process-title"
                  className="mb-4 text-3xl font-bold lg:text-4xl"
                >
                  파일 보내고, 확인만 하시면 끝
                </h2>
                <p className="mb-12 text-neutral-800">
                  원페이지 기준 제작은 보통 1~2주 정도 걸려요. (휴일 제외)
                </p>

                <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  <li className="rounded-2xl bg-neutral-50 p-6 border border-purple-100">
                    <span className="flex size-9 items-center justify-center rounded-full border border-purple-300 bg-purple-50 font-bold text-white">
                      1
                    </span>
                    <h3 className="mt-4 text-lg font-bold">기획안 보내기</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      이메일이나 카카오톡으로 파일을 보내주세요.
                    </p>
                  </li>
                  <li className="rounded-2xl bg-neutral-50 p-6 border border-purple-200">
                    <span className="flex size-9 items-center justify-center rounded-full border border-purple-300 bg-purple-100 font-bold text-white">
                      2
                    </span>
                    <h3 className="mt-4 text-lg font-bold">무료 상담 · 견적</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      1~2일 안에 비용과 일정을 정리해 알려드려요.
                    </p>
                  </li>
                  <li className="rounded-2xl bg-neutral-50 p-6 border border-purple-300">
                    <span className="flex size-9 items-center justify-center rounded-full border border-purple-300 bg-purple-200 font-bold text-white">
                      3
                    </span>
                    <h3 className="mt-4 text-lg font-bold">디자인 확인</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      첫 화면 디자인을 먼저 보여드리고 방향을 맞춰요.
                    </p>
                  </li>
                  <li className="rounded-2xl bg-neutral-50 p-6 border border-purple-400">
                    <span className="flex size-9 items-center justify-center rounded-full border border-purple-400 bg-purple-300 font-bold text-white">
                      4
                    </span>
                    <h3 className="mt-4 text-lg font-bold">제작 · 수정</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">
                      미리보기 주소로 휴대폰에서도 직접 확인하세요.
                    </p>
                  </li>
                  <li className="rounded-2xl bg-violet-600 p-6 text-white border-2 border-violet-300">
                    <span className="text-3xl font-bold">🎉</span>
                    <h3 className="mt-4 text-2xl font-bold text-amber-200">
                      Open!
                    </h3>
                    <p className="mt-2 text-xl">
                      인터넷 주소를 연결해 누구나 볼 수 있게 열어드려요.
                    </p>
                  </li>
                </ol>
              </div>
            </section>
            <section
              aria-labelledby="included-title"
              className="bg-neutral-950 py-20 text-white lg:py-28"
            >
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <p className="mb-3 font-bold text-pink-300">INCLUDED</p>
                <h2 id="included-title" className="mb-12 text-3xl lg:text-4xl">
                  <strong className="text-pink-600">원하시는 작업범위만</strong>
                  담을 수 있어요.
                </h2>
                <RequestChecklist
                  email={CONTACT_EMAIL}
                  subject={MAIL_SUBJECT}
                />
              </div>
            </section>

            {/* ============================================================
            비용 안내
            ============================================================ */}
            <section
              id="price"
              aria-labelledby="price-title"
              className="py-20 lg:py-28"
            >
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <h2
                  id="price-title"
                  className="mb-4 text-3xl font-bold lg:text-4xl"
                >
                  비용은 이 정도예요
                </h2>
                <p className="mb-12 text-neutral-600">
                  정확한 금액은 기획안을 보고 무료로 견적 드려요. (부가세 별도)
                </p>
                <ul className="grid gap-6 lg:grid-cols-3">
                  <li className="flex flex-col rounded-2xl border border-neutral-200 p-8">
                    <h3 className="text-lg font-bold">원페이지</h3>
                    <p className="mt-6 text-3xl font-bold">00만 원~</p>
                    <p className="mt-1 text-neutral-500">약 1주</p>
                    <p className="mt-6 leading-relaxed text-neutral-900">
                      한 페이지 안에 소개 · 메뉴 · 위치 · 연락처를 담는 구성
                    </p>
                  </li>
                  <li className="flex flex-col rounded-2xl border-2 border-indigo-700 p-8">
                    <span className="mb-3 self-start rounded-full bg-indigo-700 px-3 py-1 font-bold text-white">
                      가장 많이 찾아요
                    </span>
                    <h3 className="text-lg font-bold">기본 홈페이지</h3>
                    <p className="mt-6 text-3xl font-bold">00만 원~</p>
                    <p className="mt-1 text-neutral-500">약 1~3주</p>
                    <p className="mt-6 leading-relaxed text-neutral-900">
                      회사소개 · 사업 · 소식 · 문의 등 5페이지 안팎
                    </p>
                  </li>
                  <li className="flex flex-col rounded-2xl border border-neutral-200 p-8">
                    <span className="mb-3 self-start rounded-full bg-amber-400 px-3 py-1 font-bold">
                      생각보다 자주 선택해요
                    </span>
                    <h3 className="text-lg font-bold">맞춤형</h3>
                    <p className="mt-6 text-3xl font-bold">별도 견적</p>
                    <p className="mt-1 text-neutral-500">기획안 확인 후 안내</p>
                    <p className="mt-6 leading-relaxed text-neutral-900">
                      웹 접근성 점검, 다국어, 개인 페이지 등 필요한 기능에 맞춰
                    </p>
                  </li>
                </ul>
              </div>
            </section>
            <section
              id="faq"
              aria-labelledby="faq-title"
              className="py-20 lg:py-28"
            >
              <div className="mx-auto max-w-3xl px-5 lg:px-8">
                <h2
                  id="faq-title"
                  className="mb-10 text-3xl font-bold lg:text-5xl"
                >
                  자주 묻는 질문
                </h2>

                <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                  <details className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold">
                      기획안이 엉성해도 괜찮나요?
                      <span className="text-2xl text-neutral-400 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-neutral-600">
                      네, 괜찮아요. 메모 수준이어도 &ldquo;어떤 메뉴에 무슨
                      내용&rdquo;만 있으면 상담하면서 함께 정리해 드려요.
                    </p>
                  </details>
                  <details className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold">
                      인터넷 주소(도메인)나 서버 비용이 따로 드나요?
                      <span className="text-2xl text-neutral-400 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-neutral-600">
                      도메인은 보통 1년에 [1~3만 원] 정도이고 고객님 명의로
                      구입하시도록 안내해 드려요. 일반 소개 사이트는 무료
                      호스팅으로도 충분한 경우가 많아요.
                    </p>
                  </details>
                  <details className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold">
                      오픈한 뒤에 내용이나 이미지를 바꾸고 싶으면요?
                      <span className="text-2xl text-neutral-400 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-neutral-600">
                      오픈 후 30일까지는 무상으로 수정해 드려요. 그 이후에는
                      건별 또는 월 관리로 도와드려요.
                    </p>
                  </details>
                  <details className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold">
                      공공기관 웹 접근성 기준도 맞춰주나요?
                      <span className="text-2xl text-neutral-400 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-neutral-600">
                      네. 한국형 웹 콘텐츠 접근성 지침(KWCAG 2.2)에 맞춰
                      마크업하고, 오픈 전에 주요 항목을 점검해 드려요.
                    </p>
                  </details>
                </div>
              </div>
            </section>

            {/* ============================================================
            문의
            ============================================================ */}
            <section
              id="contact"
              aria-labelledby="contact-title"
              className="bg-gradient-to-b from-indigo-600 to-blue-300 py-20 text-white lg:py-28"
            >
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <h2
                  id="contact-title"
                  className="text-3xl leading-tight font-bold lg:text-6xl"
                >
                  지금 가지고 계신 파일,
                  <br />
                  그대로 보내주세요.
                </h2>
                <p className="mt-5 max-w-xl text-2xl">
                  상담 · 견적은 무료예요. 영업일 기준 1~2일 안에 비용과 일정을
                  정리해서 답장드릴게요.
                </p>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a
                    href="https://open.kakao.com/o/senOqzpb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-indigo-800 font-bold rounded-full border-2 border-transparent [background:linear-gradient(#fff,#565EFF)_padding-box,linear-gradient(360deg,#ffffff,#c5d2e0)_border-box]"
                  >
                    <span className="text-4xl">⭐</span> 카카오톡 상담
                    <span className="sr-only">(새 창)</span>
                  </a>
                </div>
              </div>
            </section>
          </div>
          <aside
            aria-label="작업 이미지"
            className="fixed top-[65px] right-0 bottom-0 hidden w-1/3 p-4 lg:block"
          >
            <div className="h-full w-full overflow-hidden rounded-xl bg-black text-white">
              하이하이 여기는 위에 헤더높이를 뺀 화면의 높이만 높이값을 가지고
              싶다.
              {/* ← 여기에 이미지 슬라이드 */}
            </div>
          </aside>
        </div>
      </main>

      <footer className="p-2 text-neutral-700 lg:w-2/3">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© yellomobile123@naver.com. All rights reserved.</p>
          {/* <p>
            <a href="[깃허브 주소]" className="hover:text-neutral-900">
              GitHub
            </a>
          </p> */}
        </div>
      </footer>

      {/* 휴대폰: 화면 아래 고정 문의 버튼 */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-neutral-800 px-4 py-6 md:hidden">
        <a
          href="https://open.kakao.com/o/senOqzpb"
          target="_blank"
          className="flex w-full gap-6 items-center justify-center font-bold text-white"
        >
          카톡 간편 무료 상담<span className="text-3xl">☺️</span>click
        </a>
      </div>
    </div>
  );
}
