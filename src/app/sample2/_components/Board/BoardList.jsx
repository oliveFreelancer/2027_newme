import Link from "next/link";
import { Search } from "lucide-react";
import { SITE } from "../../_data/menus";

// 게시판 목록 (공지사항 · 방송 및 홍보 · 학술행사 자료실 공용)
// PC: 표 / 모바일: 카드 목록
export function BoardList({ boardId, board }) {
  const total = board.posts.length;
  const detailHref = (post) => `${SITE.base}/notice/${boardId}/${post.id}`;

  return (
    <div>
      {/* 개수 + 검색 (모양만) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
        <p>
          전체 <strong className="text-[#602AEA]">{total}</strong>건
        </p>
        <form role="search" className="flex">
          <label htmlFor="board-search" className="sr-only">
            게시물 검색
          </label>
          <input
            id="board-search"
            type="search"
            placeholder="검색어를 입력하세요"
            className="h-11 w-56 border border-neutral-300 px-3 outline-none focus:border-neutral-900"
          />
          <button
            type="submit"
            aria-label="검색"
            className="flex size-11 items-center justify-center bg-neutral-900 text-white"
          >
            <Search className="size-5" />
          </button>
        </form>
      </div>

      {/* PC 표 */}
      <table className="hidden border-t-2 border-neutral-900 md:table">
        <caption className="sr-only">
          {board.label} 목록: 번호, 제목, 작성일, 조회수
        </caption>
        <thead>
          <tr className="border-b border-neutral-300 bg-neutral-50">
            <th scope="col" className="w-20 py-4 font-bold">
              번호
            </th>
            <th scope="col" className="py-4 font-bold">
              제목
            </th>
            <th scope="col" className="w-36 py-4 font-bold">
              작성일
            </th>
            <th scope="col" className="w-24 py-4 font-bold">
              조회
            </th>
          </tr>
        </thead>
        <tbody>
          {board.posts.map((post) => (
            <tr
              key={post.id}
              className="border-b border-neutral-200 hover:bg-neutral-50"
            >
              <td className="py-4 text-center text-neutral-500">{post.id}</td>
              <td className="py-4">
                <Link
                  href={detailHref(post)}
                  className="line-clamp-1 hover:underline"
                >
                  {post.title}
                </Link>
              </td>
              <td className="py-4 text-center text-neutral-500">
                <time dateTime={post.date}>{post.date}</time>
              </td>
              <td className="py-4 text-center text-neutral-500">
                {post.views}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 모바일 목록 */}
      <ul className="border-t-2 border-neutral-900 md:hidden">
        {board.posts.map((post) => (
          <li key={post.id} className="border-b border-neutral-200">
            <Link href={detailHref(post)} className="block py-4">
              <span className="line-clamp-2 font-bold">{post.title}</span>
              <span className="mt-1 block text-neutral-500">
                <time dateTime={post.date}>{post.date}</time> · 조회{" "}
                {post.views}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* 페이지 번호 (모양만) */}
      <nav aria-label="페이지" className="flex justify-center gap-1 pt-10">
        <span
          aria-current="page"
          className="flex size-10 items-center justify-center rounded bg-[#602AEA] font-bold text-white"
        >
          1
        </span>
      </nav>
    </div>
  );
}
