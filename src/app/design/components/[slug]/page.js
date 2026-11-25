import { notFound } from "next/navigation";
import ComponentShowcase from "@/components/showcase/ComponentShowcase";
import { componentList } from "@/components/showcase/componentList";

export function generateStaticParams() {
  return componentList.map(({ slug }) => ({ slug }));
}

// 선택한 컴포넌트만 보기 (/design/components/card 등)
export default async function ComponentPage({ params }) {
  const { slug } = await params;
  if (!componentList.some((item) => item.slug === slug)) notFound();

  return (
    <main className="px-8">
      <ComponentShowcase slug={slug} />
    </main>
  );
}
