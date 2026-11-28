import { notFound } from "next/navigation";
import { BoardDetail } from "../../../../_components/Board/BoardDetail";
import { boards, getPost } from "../../../../_data/boards";

// 게시물 상세: /sample2/notice/notice/6
export function generateStaticParams() {
  return Object.entries(boards).flatMap(([board, data]) => data.posts.map((post) => ({ board, id: post.id })));
}

export default async function PostPage({ params }) {
  const { board, id } = await params;
  const result = getPost(board, id);
  if (!result) notFound();

  return <BoardDetail boardId={board} {...result} />;
}
