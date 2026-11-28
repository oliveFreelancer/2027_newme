import Link from "next/link";
import { SITE } from "../../_data/menus";

// 게시물 상세 (게시판 공용)
export function BoardDetail({ boardId, post, newer, older }) {
  const base = `${SITE.base}/notice/${boardId}`;

  return (
    <article>
      {/* 제목 · 정보 */}
      <header className="border-t-2 border-b border-neutral-900 border-b-neutral-200 py-6">
        <h3 className="text-2xl font-bold">{post.title}</h3>
        <p className="mt-3 text-neutral-500">
          <time dateTime={post.date}>{post.date}</time>
          <span className="mx-3 text-neutral-300">|</span>조회 {post.views}
        </p>
      </header>

      {/* 본문 (줄바꿈 그대로) */}
      <div className="min-h-60 py-10 leading-relaxed whitespace-pre-line">
        {post.content}
      </div>

      {/* 첨부파일 (모양만) */}
      <div className="border-t border-neutral-200 py-4 text-neutral-500">
        첨부파일 : [없음]
      </div>

      {/* 이전글 · 다음글 */}
      {/* globals.css 의 dl 초기화 때문에 여백은 감싸는 div 에 */}
      <div className="border-y border-neutral-200">
        <dl className="divide-y divide-neutral-200">
          <div className="flex gap-6 py-4">
            <dt className="w-16 shrink-0 font-bold">다음글</dt>
            <dd className="min-w-0 truncate">
              {newer ? (
                <Link href={`${base}/${newer.id}`} className="hover:underline">
                  {newer.title}
                </Link>
              ) : (
                <span className="text-neutral-400">다음글이 없어요.</span>
              )}
            </dd>
          </div>
          <div className="flex gap-6 py-4">
            <dt className="w-16 shrink-0 font-bold">이전글</dt>
            <dd className="min-w-0 truncate">
              {older ? (
                <Link href={`${base}/${older.id}`} className="hover:underline">
                  {older.title}
                </Link>
              ) : (
                <span className="text-neutral-400">이전글이 없어요.</span>
              )}
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex justify-center pt-10">
        <Link
          href={base}
          className="rounded bg-neutral-900 px-10 py-3 font-bold text-white hover:bg-[#14463a]"
        >
          목록
        </Link>
      </div>
    </article>
  );
}
