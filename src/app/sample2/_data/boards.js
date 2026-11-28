// sample2 게시판 데이터 (목업)
// 메인 페이지 탭 · 게시판 목록 · 상세가 모두 이 파일을 읽어요.
// 나중에 실제 데이터(API)로 바꿀 때는 이 파일의 함수만 바꾸면 돼요.

const content = `[본문 내용이 들어갑니다.]

[두 번째 문단입니다. 줄바꿈이 그대로 보이도록 처리돼 있어요.]`;

export const boards = {
  notice: {
    label: "공지사항",
    posts: [
      {
        id: "6",
        title: "[공지사항 제목 1]",
        excerpt:
          "[공지사항 요약이 들어갑니다. 두 줄까지 보이고 넘치면 말줄임 처리됩니다.]",
        date: "2026-11-17",
        views: 128,
        content,
      },
      {
        id: "5",
        title: "[공지사항 제목 2]",
        excerpt:
          "[공지사항 요약이 들어갑니다. 두 줄까지 보이고 넘치면 말줄임 처리됩니다.]",
        date: "2026-10-22",
        views: 96,
        content,
      },
      {
        id: "4",
        title:
          "[공지사항 제목 3 — 제목이 길면 두 줄까지 보이고 넘치면 말줄임 처리됩니다]",
        excerpt: "[공지사항 요약]",
        date: "2026-10-21",
        views: 87,
        content,
      },
      {
        id: "3",
        title: "[공지사항 제목 4]",
        excerpt: "[공지사항 요약]",
        date: "2026-09-30",
        views: 54,
        content,
      },
      {
        id: "2",
        title: "[공지사항 제목 5]",
        excerpt: "[공지사항 요약]",
        date: "2026-09-02",
        views: 41,
        content,
      },
      {
        id: "1",
        title: "[공지사항 제목 6]",
        excerpt: "[공지사항 요약]",
        date: "2026-08-14",
        views: 33,
        content,
      },
    ],
  },
  press: {
    label: "방송 및 홍보",
    posts: [
      {
        id: "3",
        title: "[방송 및 홍보 제목 1]",
        excerpt: "[요약이 들어갑니다.]",
        date: "2026-11-02",
        views: 72,
        content,
      },
      {
        id: "2",
        title: "[방송 및 홍보 제목 2]",
        excerpt: "[요약이 들어갑니다.]",
        date: "2026-10-15",
        views: 45,
        content,
      },
      {
        id: "1",
        title: "[방송 및 홍보 제목 3]",
        excerpt: "[요약이 들어갑니다.]",
        date: "2026-09-30",
        views: 30,
        content,
      },
    ],
  },
  archive: {
    label: "학술행사 자료실",
    posts: [
      {
        id: "3",
        title: "[자료실 제목 1]",
        excerpt: "[요약이 들어갑니다.]",
        date: "2026-11-10",
        views: 64,
        content,
      },
      {
        id: "2",
        title: "[자료실 제목 2]",
        excerpt: "[요약이 들어갑니다.]",
        date: "2026-10-01",
        views: 39,
        content,
      },
      {
        id: "1",
        title: "[자료실 제목 3]",
        excerpt: "[요약이 들어갑니다.]",
        date: "2026-09-12",
        views: 25,
        content,
      },
    ],
  },
};

export const boardIds = Object.keys(boards);

export function getBoard(boardId) {
  return boards[boardId] ?? null;
}

// 상세 + 이전글/다음글 (목록이 최신순이라 "이전글"은 더 오래된 글)
export function getPost(boardId, postId) {
  const board = getBoard(boardId);
  if (!board) return null;
  const index = board.posts.findIndex((post) => post.id === postId);
  if (index === -1) return null;
  return {
    post: board.posts[index],
    newer: board.posts[index - 1] ?? null,
    older: board.posts[index + 1] ?? null,
  };
}
