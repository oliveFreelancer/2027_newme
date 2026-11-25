"use client";
import { useMemo, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Copy, Download, Eraser, FileCode, GripVertical, Minus, Plus, X } from "lucide-react";
import { useDesign } from "@/components/design-system/DesignProvider";
import { componentList } from "@/components/showcase/componentList";
import { demos } from "@/components/showcase/demos";
import { generatePageCode } from "@/components/custom/exportCode";
import { generateHtmlPage } from "@/components/custom/exportHtml";
import { cn } from "@/lib/utils";

// 미리 고를 수 있는 레이아웃 (나중에 여기 추가하면 됨)
const layouts = [
  { id: "one", label: "1단", columns: 1, defaultRows: 3 },
  { id: "two", label: "2단", columns: 2, defaultRows: 2 },
];
const MAX_ROWS = 8;

const bySlug = Object.fromEntries(componentList.map((c) => [c.slug, c]));

/* ---------------- 왼쪽: 드래그할 컴포넌트 목록 ---------------- */

function PaletteItem({ item, onAdd }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${item.slug}`,
    data: { slug: item.slug },
  });
  return (
    <li>
      <button
        ref={setNodeRef}
        type="button"
        {...listeners}
        {...attributes}
        onClick={() => onAdd(item.slug)}
        className={cn(
          "flex w-full cursor-grab flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-left text-sm text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white active:cursor-grabbing",
          isDragging && "opacity-40",
        )}
      >
        <GripVertical className="size-4 shrink-0 text-neutral-500" />
        <span>{item.labelKo}</span>
        <span className="whitespace-nowrap text-xs text-neutral-500">{item.label}</span>
      </button>
    </li>
  );
}

/* ---------------- 가운데: 레이아웃 영역(슬롯) ---------------- */

function Slot({ id, slug, onRemove, boxRef }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const drag = useDraggable({ id: `slot-${id}`, data: { slug, from: id }, disabled: !slug });
  const item = slug ? bySlug[slug] : null;
  const Demo = slug ? demos[slug] : null;

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "relative min-h-36 rounded-xl border-2 border-dashed p-4 transition-colors",
        isOver ? "border-sky-400 bg-sky-400/5" : "border-neutral-700",
        slug && !isOver && "border-solid border-neutral-800",
        drag.isDragging && "opacity-40",
      )}
    >
      {item ? (
        <>
          <div className="mb-3 flex items-center gap-2">
            <button
              ref={drag.setNodeRef}
              type="button"
              {...drag.listeners}
              {...drag.attributes}
              aria-label={`${item.labelKo} 다른 영역으로 옮기기`}
              className="cursor-grab rounded p-1 text-neutral-500 hover:bg-neutral-800 hover:text-white active:cursor-grabbing"
            >
              <GripVertical className="size-4" />
            </button>
            <span className="text-xs text-neutral-400">{item.labelKo}</span>
            <button
              type="button"
              onClick={() => onRemove(id)}
              aria-label={`${item.labelKo} 빼기`}
              className="ml-auto rounded p-1 text-neutral-500 hover:bg-neutral-800 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
          <div ref={boxRef} className="flex flex-col items-start gap-2">
            <Demo />
          </div>
        </>
      ) : (
        <p className="flex h-full min-h-28 items-center justify-center text-sm text-neutral-500">
          컴포넌트를 여기로 끌어다 놓으세요
        </p>
      )}
    </div>
  );
}

/* ---------------- 전체 ---------------- */

export default function CustomBuilder() {
  const { designs, designName, palettes, paletteName } = useDesign();
  const [layoutId, setLayoutId] = useState("one");
  const [rows, setRows] = useState(layouts[0].defaultRows);
  const [slots, setSlots] = useState({}); // slotId → slug
  const [dragging, setDragging] = useState(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const boxes = useRef({});

  const layout = layouts.find((l) => l.id === layoutId);
  const grid = useMemo(
    () =>
      Array.from({ length: rows }, (_, r) =>
        Array.from({ length: layout.columns }, (_, c) => {
          const id = `r${r}-c${c}`;
          return { id, slug: slots[id] };
        }),
      ),
    [rows, layout.columns, slots],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor),
  );

  // 레이아웃·행 수가 바뀌면 화면 밖으로 나간 영역은 비움
  const keepValid = (columns, rowCount) =>
    setSlots((prev) =>
      Object.fromEntries(
        Object.entries(prev).filter(([id]) => {
          const [, r, c] = id.match(/r(\d+)-c(\d+)/).map(Number);
          return r < rowCount && c < columns;
        }),
      ),
    );

  const changeLayout = (next) => {
    setLayoutId(next.id);
    setRows(next.defaultRows);
    keepValid(next.columns, next.defaultRows);
  };
  const changeRows = (n) => {
    const next = Math.min(MAX_ROWS, Math.max(1, n));
    setRows(next);
    keepValid(layout.columns, next);
  };

  // 클릭(또는 키보드 Enter)으로 넣기: 첫 번째 빈 영역에
  const addToFirstEmpty = (slug) => {
    const empty = grid.flat().find((cell) => !cell.slug);
    if (!empty) {
      setStatus("빈 영역이 없어요. 행을 추가하거나 기존 컴포넌트를 빼주세요.");
      return;
    }
    setSlots((prev) => ({ ...prev, [empty.id]: slug }));
    setStatus(`${bySlug[slug].labelKo}를 빈 영역에 넣었어요.`);
  };

  const onDragEnd = ({ active, over }) => {
    setDragging(null);
    if (!over) return;
    const { slug, from } = active.data.current;
    const to = over.id;
    setSlots((prev) => {
      const next = { ...prev };
      if (from) {
        // 영역 → 영역: 비어 있으면 이동, 차 있으면 서로 바꿈
        if (from === to) return prev;
        const target = prev[to];
        next[to] = slug;
        if (target) next[from] = target;
        else delete next[from];
      } else {
        // 목록 → 영역: 영역당 1개라서 있던 건 교체
        next[to] = slug;
      }
      return next;
    });
  };

  const removeSlot = (id) =>
    setSlots((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  const filledCount = Object.keys(slots).length;

  const exportArgs = () => ({
    grid,
    columns: layout.columns,
    getBox: (id) => boxes.current[id],
    designLabel: designs[designName].label,
    paletteLabel: palettes.find((p) => p.name === paletteName)?.label ?? paletteName,
  });

  const makeCode = async () => {
    setBusy(true);
    try {
      return await generatePageCode(exportArgs());
    } finally {
      setBusy(false);
    }
  };

  const saveFile = (text, type, filename) => {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // 개발자용: React + Tailwind 프로젝트에 넣는 page.jsx
  const download = async () => {
    saveFile(await makeCode(), "text/javascript", "page.jsx");
    setStatus("page.jsx 를 다운로드했어요.");
  };

  // 누구나: 더블클릭으로 열리는 HTML 파일 하나 (CSS·JS 포함)
  const downloadHtml = async () => {
    setBusy(true);
    try {
      saveFile(await generateHtmlPage(exportArgs()), "text/html", "custom-page.html");
      setStatus("custom-page.html 을 다운로드했어요. 더블클릭하면 브라우저에서 열려요.");
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    const code = await makeCode();
    try {
      await navigator.clipboard.writeText(code);
      setStatus("코드를 클립보드에 복사했어요.");
    } catch {
      setStatus("복사에 실패했어요. 다운로드를 이용해 주세요.");
    }
  };

  const toolBtn =
    "inline-flex items-center gap-1.5 rounded-md border border-neutral-700 px-3 py-1.5 text-sm text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white disabled:pointer-events-none disabled:opacity-40";

  return (
    <DndContext
      sensors={sensors}
      onDragStart={({ active }) => setDragging(active.data.current.slug)}
      onDragCancel={() => setDragging(null)}
      onDragEnd={onDragEnd}
    >
      {/* 왼쪽: 컴포넌트 목록 */}
      <aside className="fixed top-14 bottom-0 left-0 z-30 w-52 overflow-y-auto border-r border-neutral-800 bg-neutral-900 p-4 text-white">
        <h3 className="mb-1 text-lg">컴포넌트</h3>
        <p className="mb-3 text-xs text-neutral-500">끌어다 놓거나 클릭하면 빈 영역에 들어가요</p>
        <ul className="flex flex-col gap-1.5">
          {componentList.map((item) => (
            <PaletteItem key={item.slug} item={item} onAdd={addToFirstEmpty} />
          ))}
        </ul>
      </aside>

      {/* 가운데 */}
      <div className="pl-52">
        <div className="sticky top-14 z-20 flex flex-wrap items-center gap-3 border-b border-neutral-800 bg-neutral-950/90 px-8 py-3 backdrop-blur">
          <div role="group" aria-label="레이아웃" className="flex overflow-hidden rounded-md border border-neutral-700">
            {layouts.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={layoutId === l.id}
                onClick={() => changeLayout(l)}
                className={cn(
                  "px-3 py-1.5 text-sm text-neutral-400 transition-colors hover:text-white",
                  layoutId === l.id && "bg-neutral-700 text-white",
                )}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 text-sm text-neutral-400">
            <span className="mr-1">행</span>
            <button type="button" className={toolBtn} aria-label="행 빼기" onClick={() => changeRows(rows - 1)} disabled={rows <= 1}>
              <Minus className="size-3.5" />
            </button>
            <span className="w-6 text-center text-white">{rows}</span>
            <button type="button" className={toolBtn} aria-label="행 추가" onClick={() => changeRows(rows + 1)} disabled={rows >= MAX_ROWS}>
              <Plus className="size-3.5" />
            </button>
          </div>

          <button type="button" className={toolBtn} onClick={() => setSlots({})} disabled={!filledCount}>
            <Eraser className="size-4" /> 비우기
          </button>

          <div className="ml-auto flex gap-2">
            <button type="button" className={toolBtn} onClick={copy} disabled={!filledCount || busy}>
              <Copy className="size-4" /> 코드 복사
            </button>
            <button
              type="button"
              className={toolBtn}
              onClick={download}
              disabled={!filledCount || busy}
              title="React + Tailwind 프로젝트에 넣는 page.jsx"
            >
              <FileCode className="size-4" /> JSX 다운로드
            </button>
            <button
              type="button"
              className={cn(toolBtn, "border-sky-500 bg-sky-500/10 text-sky-300 hover:border-sky-400 hover:text-sky-200")}
              onClick={downloadHtml}
              disabled={!filledCount || busy}
              title="더블클릭으로 바로 열리는 HTML 파일 (CSS·JS 포함)"
            >
              <Download className="size-4" /> {busy ? "만드는 중…" : "HTML 다운로드"}
            </button>
          </div>

          <p aria-live="polite" className="w-full text-xs text-neutral-500 empty:hidden">
            {status}
          </p>
        </div>

        <div className={cn("grid gap-4 px-8 py-8", layout.columns === 2 ? "grid-cols-2" : "grid-cols-1")}>
          {grid.flat().map((cell) => (
            <Slot
              key={cell.id}
              id={cell.id}
              slug={cell.slug}
              onRemove={removeSlot}
              boxRef={(el) => {
                boxes.current[cell.id] = el;
              }}
            />
          ))}
        </div>
      </div>

      <DragOverlay dropAnimation={null}>
        {dragging ? (
          <div className="flex items-center gap-2 rounded-md border border-sky-400 bg-neutral-900 px-3 py-2 text-sm text-white shadow-xl">
            <GripVertical className="size-4 text-neutral-500" />
            {bySlug[dragging].labelKo}
            <span className="text-xs text-neutral-500">{bySlug[dragging].label}</span>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
