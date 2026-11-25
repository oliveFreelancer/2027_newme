"use client";
import { componentList } from "@/components/showcase/componentList";
import { demos } from "@/components/showcase/demos";

// slug 가 없으면 전체보기, 있으면 그 컴포넌트만
export default function ComponentShowcase({ slug }) {
  const items = slug
    ? componentList.filter((item) => item.slug === slug)
    : componentList;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-12 py-12">
      {items.map(({ slug, labelKo, label }) => {
        const Demo = demos[slug];
        return (
          <section key={slug} className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-neutral-300">
              {labelKo}
              <span className="ml-2 font-normal text-neutral-500">{label}</span>
            </h2>
            <div className="flex flex-col items-start gap-2">
              <Demo />
            </div>
          </section>
        );
      })}
    </div>
  );
}
