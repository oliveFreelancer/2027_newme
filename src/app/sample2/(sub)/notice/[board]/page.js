import { notFound } from "next/navigation";
import { BoardList } from "../../../_components/Board/BoardList";
import { ComingSoon } from "../../../_components/ComingSoon";
import { boardIds, getBoard } from "../../../_data/boards";
import { SITE, findLinkByHref } from "../../../_data/menus";

/*
  게시판 목록: /sample2/notice/notice · /press · /archive
  게시판이 늘어나면 _data/boards.js 에만 추가하면 돼요. (폴더 추가 필요 없음)
*/
export function generateStaticParams() {
  return boardIds.map((board) => ({ board }));
}

export default async function BoardPage({ params }) {
  const { board: boardId } = await params;
  const board = getBoard(boardId);

  if (!board) {
    // 사진·영상 갤러리처럼 메뉴에는 있지만 아직 게시판 데이터가 없는 경우
    if (findLinkByHref(`${SITE.base}/notice/${boardId}`)) return <ComingSoon />;
    notFound();
  }
  return <BoardList boardId={boardId} board={board} />;
}
