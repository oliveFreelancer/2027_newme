// sample2 사이트 메뉴 데이터 (한 곳에서 관리)
// 헤더 메가메뉴 · 햄버거 메뉴 · 서브 탭 · 경로 표시(홈 > 학회소개 > 인사말)가 모두 이 파일을 읽어요.
// 메뉴를 추가·수정할 때는 여기만 고치면 돼요. (href 는 실제 페이지 폴더 경로와 맞춰주세요)

export const SITE = {
  name: "대한학술단일학회",
  nameEn: "Korean Society for Unified",
  base: "/sample2",
};

const p = (path) => `${SITE.base}${path}`;

export const menus = [
  {
    id: "event",
    label: "5th Joint Meeting",
    groups: [
      {
        title: "5th Joint Meeting",
        links: [
          { label: "행사 안내", href: p("/event/info") },
          { label: "프로그램", href: p("/event/program") },
          { label: "사전 등록", href: p("/event/register") },
          { label: "오시는 길", href: p("/event/location") },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "학회소개",
    groups: [
      {
        title: "대한학술단일학회",
        links: [
          { label: "학회소개", href: p("/about/intro") },
          { label: "학회연혁", href: p("/about/history") },
        ],
      },
      {
        title: "인사말",
        links: [{ label: "회장 인사말", href: p("/about/greeting") }],
      },
      {
        title: "학회명단",
        links: [
          { label: "임원명단", href: p("/about/officers") },
          { label: "고문/자문위원", href: p("/about/advisors") },
          { label: "편집위원 명단", href: p("/about/editors") },
        ],
      },
      {
        title: "학회회칙",
        links: [
          { label: "학회회칙", href: p("/about/rules") },
          { label: "심의내규", href: p("/about/bylaws") },
          { label: "단체회원", href: p("/about/groups") },
        ],
      },
      {
        title: "발전기금기부",
        links: [
          { label: "발전기금기부", href: p("/about/donation") },
          { label: "기부명단", href: p("/about/donors") },
        ],
      },
    ],
  },
  {
    id: "member",
    label: "회원공간",
    groups: [
      {
        title: "회원안내",
        links: [
          { label: "회원가입 안내", href: p("/member/join") },
          { label: "회비 안내", href: p("/member/fee") },
        ],
      },
      {
        title: "마이페이지",
        links: [
          { label: "회원정보 수정", href: p("/member/profile") },
          { label: "회비 납부 내역", href: p("/member/payments") },
        ],
      },
    ],
  },
  {
    id: "journal",
    label: "학회지",
    groups: [
      {
        title: "학회지 소개",
        links: [
          { label: "학회지 소개", href: p("/journal/intro") },
          { label: "편집위원회", href: p("/journal/editorial") },
        ],
      },
      {
        title: "논문",
        links: [
          { label: "논문 검색", href: p("/journal/search") },
          { label: "논문 투고", href: p("/journal/submit") },
          { label: "투고 규정", href: p("/journal/guidelines") },
        ],
      },
      {
        title: "연구윤리",
        links: [{ label: "연구윤리규정", href: p("/journal/ethics") }],
      },
    ],
  },
  {
    id: "conference",
    label: "학술대회",
    groups: [
      {
        title: "학술대회",
        links: [
          { label: "춘계학술대회", href: p("/conference/spring") },
          { label: "추계학술대회", href: p("/conference/autumn") },
          { label: "지난 학술대회", href: p("/conference/past") },
        ],
      },
      {
        title: "참가 안내",
        links: [
          { label: "사전 등록", href: p("/conference/register") },
          { label: "초록 접수", href: p("/conference/abstract") },
        ],
      },
    ],
  },
  {
    id: "notice",
    label: "알림광장",
    groups: [
      {
        title: "알림",
        links: [
          { label: "공지사항", href: p("/notice/notice") },
          { label: "방송 및 홍보", href: p("/notice/press") },
          { label: "학술행사 자료실", href: p("/notice/archive") },
        ],
      },
      {
        title: "갤러리",
        links: [
          { label: "사진 갤러리", href: p("/notice/photo") },
          { label: "영상 갤러리", href: p("/notice/video") },
        ],
      },
    ],
  },
];

// 햄버거 메뉴 아래 · 푸터 링크
export const policyLinks = [
  { label: "개인정보처리방침", href: "#" },
  { label: "이용약관", href: "#" },
  { label: "이메일무단수집거부", href: "#" },
];
export const footerLinks = [
  { label: "개인정보처리방침", href: "#" },
  { label: "이용약관", href: "#" },
  { label: "환불규정", href: "#" },
];

/* ------------------------------------------------------------------ */
/* 도우미 함수                                                          */
/* ------------------------------------------------------------------ */

// 1뎁스 메뉴를 눌렀을 때 갈 주소 = 첫 번째 하위 페이지
export function getMenuHref(menu) {
  return menu.groups[0].links[0].href;
}

// 1뎁스 메뉴의 기본 경로 (/sample2/about)
export function getMenuBase(menu) {
  return `${SITE.base}/${menu.id}`;
}

// 지금 주소가 속한 메뉴·그룹·링크 찾기
// (게시물 상세 /sample2/notice/notice/3 처럼 더 깊은 주소도 가장 길게 일치하는 링크로 찾음)
export function findCurrent(pathname) {
  let found = null;
  for (const menu of menus) {
    for (const group of menu.groups) {
      for (const link of group.links) {
        const isMatch =
          pathname === link.href || pathname.startsWith(`${link.href}/`);
        if (isMatch && (!found || link.href.length > found.link.href.length)) {
          found = { menu, group, link };
        }
      }
    }
  }
  if (found) return found;

  const menu = menus.find((m) => pathname.startsWith(getMenuBase(m)));
  return menu ? { menu, group: null, link: null } : null;
}

// 주소와 정확히 같은 메뉴 링크 (없는 주소인지 확인할 때)
export function findLinkByHref(href) {
  for (const menu of menus) {
    for (const group of menu.groups) {
      const link = group.links.find((l) => l.href === href);
      if (link) return { menu, group, link };
    }
  }
  return null;
}
