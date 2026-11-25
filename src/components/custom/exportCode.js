// 커스텀 페이지 → 독립 실행 JSX 코드 만들기
//
// 화면에 실제로 그려진 컴포넌트(DOM)에서 Tailwind 클래스를 읽어오고,
// brand-* 같은 프로젝트 전용 색은 지금 팔레트의 실제 색(hex)으로 바꿔 넣는다.
// Accordion / Dropdown / Dialog / Carousel 은 radix·embla 없이
// React useState 만으로 동작하는 코드로 다시 만든다.
// → 결과물: React + Tailwind CSS v4 만 있으면 동작하는 page.jsx 한 파일

import {
  accordionItems,
  dropdownItems,
  carouselSlides,
} from "@/components/showcase/sampleData";

const wait = (ms = 100) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------------------------------------------ */
/* 1. 클래스 → 독립 실행용 클래스 (프로젝트 전용 색을 실제 값으로)        */
/* ------------------------------------------------------------------ */

const SHADCN_TOKENS =
  "popover-foreground|muted-foreground|primary-foreground|foreground|background|popover|muted|primary|ring|border|input";
const SHADCN_RE = new RegExp(
  `^(bg|text|ring|border|outline|fill|stroke|divide)-(${SHADCN_TOKENS})((?:/\\d+)?)$`,
);
const BRAND_RE = /^(.+?)-brand-(\d+|on)((?:\/\d+)?)$/;

function makeResolver() {
  const styles = getComputedStyle(document.documentElement);
  const cssVar = (name) => styles.getPropertyValue(name).trim();
  const arbitrary = (value) => `[${value.replace(/\s+/g, "_")}]`;

  return function resolve(className = "") {
    return className
      .split(/\s+/)
      .filter(Boolean)
      .map((token) => {
        const i = token.lastIndexOf(":");
        const variant = token.slice(0, i + 1);
        const util = token.slice(i + 1);

        const brand = util.match(BRAND_RE);
        if (brand) {
          const value = cssVar(`--brand-${brand[2]}`);
          if (value) return `${variant}${brand[1]}-${arbitrary(value)}${brand[3]}`;
        }
        const shad = util.match(SHADCN_RE);
        if (shad) {
          const value = cssVar(`--${shad[2]}`);
          if (value) return `${variant}${shad[1]}-${arbitrary(value)}${shad[3]}`;
        }
        return token;
      })
      .join(" ");
  };
}

/* ------------------------------------------------------------------ */
/* 2. DOM → JSX 문자열                                                  */
/* ------------------------------------------------------------------ */

// radix 가 붙이는 상태값·자동 id 등은 버림
const DROP_ATTRS = new Set([
  "id",
  "style",
  "tabindex",
  "dir",
  "aria-controls",
  "aria-labelledby",
  "aria-describedby",
  "aria-expanded",
  "aria-haspopup",
  "data-state",
  "data-orientation",
  "data-slot",
  "data-size",
  "data-disabled",
  "data-highlighted",
  "data-side",
  "data-align",
]);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const escAttr = (s) => s.replace(/"/g, "&quot;");
const escText = (s) => (/[{}<>]/.test(s) ? `{${JSON.stringify(s)}}` : s);
const pad = (n) => "  ".repeat(n);

function attrsOf(el, resolve, extra = []) {
  const out = [];
  for (const { name, value } of el.attributes) {
    if (DROP_ATTRS.has(name) || name.startsWith("data-radix")) continue;
    if (name === "class") {
      const c = resolve(value);
      if (c) out.push(`className="${c}"`);
      continue;
    }
    if (name === "for") {
      out.push(`htmlFor="${escAttr(value)}"`);
      continue;
    }
    const jsxName =
      name.includes("-") && !name.startsWith("aria-") && !name.startsWith("data-")
        ? camel(name)
        : name;
    out.push(value === "" ? jsxName : `${jsxName}="${escAttr(value)}"`);
  }
  return [...out, ...extra];
}

/**
 * 요소를 JSX 문자열로
 * opts.extra: 루트 요소에 추가할 속성 문자열 배열 (예: ['onClick={...}'])
 * opts.buttonExtra: 모든 하위 <button> 에 추가할 속성
 */
export function toJSX(node, resolve, depth = 0, opts = {}) {
  if (node.nodeType === Node.TEXT_NODE) {
    const t = node.textContent.replace(/\s+/g, " ");
    return t.trim() ? pad(depth) + escText(t.trim()) : "";
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return "";

  const tag = node.localName;
  const extra = [
    ...(opts.extra || []),
    ...(tag === "button" && opts.buttonExtra ? opts.buttonExtra : []),
  ];
  const attrs = attrsOf(node, resolve, extra);
  const open = `<${tag}${attrs.length ? " " + attrs.join(" ") : ""}`;
  const childOpts = { buttonExtra: opts.buttonExtra };
  const children = [...node.childNodes]
    .map((c) => toJSX(c, resolve, depth + 1, childOpts))
    .filter(Boolean);

  if (!children.length) return `${pad(depth)}${open} />`;
  // 글자 하나만 있으면 한 줄로
  if (children.length === 1 && node.childNodes.length === 1 && node.firstChild.nodeType === Node.TEXT_NODE) {
    return `${pad(depth)}${open}>${children[0].trim()}</${tag}>`;
  }
  return `${pad(depth)}${open}>\n${children.join("\n")}\n${pad(depth)}</${tag}>`;
}

const childrenJSX = (el, resolve, depth, opts) =>
  [...el.childNodes].map((c) => toJSX(c, resolve, depth, opts)).filter(Boolean).join("\n");

const cls = (el, resolve) => resolve(el?.getAttribute("class") || "");

/* ------------------------------------------------------------------ */
/* 3. 컴포넌트별 캡처 → 코드                                              */
/*    inline: 페이지 안에 바로 들어가는 JSX                               */
/*    block : 동작이 있는 컴포넌트 → 파일 아래쪽에 함수로 정의              */
/* ------------------------------------------------------------------ */

const escapeKey = () =>
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));

const captures = {
  button: async (box, resolve) => ({
    inline: (depth) => toJSX(box.firstElementChild, resolve, depth),
  }),

  card: async (box, resolve) => ({
    inline: (depth) => toJSX(box.firstElementChild, resolve, depth),
  }),

  accordion: async (box, resolve) => {
    const root = box.firstElementChild;
    const item = root.firstElementChild;
    const header = item.firstElementChild;
    const trigger = header.querySelector("button");

    // 펼친 상태의 내용 영역 클래스를 읽으려고 잠깐 열었다 닫음
    const wasOpen = trigger.getAttribute("data-state") === "open";
    if (!wasOpen) {
      trigger.click();
      await wait();
    }
    const content = item.querySelector('[role="region"]');
    const contentCls = cls(content, resolve);
    if (!wasOpen) {
      trigger.click();
      await wait();
    }

    const svg = trigger.querySelector("svg");
    const titleEl = [...trigger.children].find((c) => c.tagName.toLowerCase() !== "svg");
    const title = titleEl
      ? `<span className="${cls(titleEl, resolve)}">{item.title}</span>`
      : "{item.title}";

    return {
      name: "AccordionBlock",
      code: `function AccordionBlock() {
  const [open, setOpen] = useState(null);
  const items = ${JSON.stringify(accordionItems, null, 2).replace(/\n/g, "\n  ")};

  return (
    <div className="${cls(root, resolve)}">
      {items.map((item) => {
        const isOpen = open === item.value;
        const state = isOpen ? "open" : "closed";
        return (
          <div key={item.value} className="${cls(item, resolve)}" data-state={state}>
            <h3${cls(header, resolve) ? ` className="${cls(header, resolve)}"` : ""}>
              <button
                type="button"
                className="${cls(trigger, resolve)}"
                data-state={state}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : item.value)}
              >
                ${title}
${svg ? toJSX(svg, resolve, 8) : ""}
              </button>
            </h3>
            {isOpen && <div className="${contentCls}">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}`,
    };
  },

  "dropdown-menu": async (box, resolve) => {
    const trigger = box.firstElementChild;
    trigger.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerType: "mouse" }),
    );
    await wait(150);
    const menu = document.querySelector('[role="menu"]');
    const item = menu?.querySelector('[role="menuitem"]');
    const menuCls = cls(menu, resolve);
    // 키보드 하이라이트 대신 마우스 hover 로
    const itemCls = cls(item, resolve).replace(/data-\[highlighted\]:/g, "hover:");
    escapeKey();
    await wait(150);

    return {
      name: "DropdownMenuBlock",
      code: `function DropdownMenuBlock() {
  const [open, setOpen] = useState(false);
  const items = ${JSON.stringify(dropdownItems)};

  return (
    <div className="relative inline-block">
      <button
        type="button"
        className="${cls(trigger, resolve)}"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
${childrenJSX(trigger, resolve, 4)}
      </button>
      {open && (
        <>
          {/* 바깥 클릭 시 닫기 */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div role="menu" className="absolute top-full left-0 z-50 mt-2 ${menuCls}">
            {items.map((label) => (
              <button
                key={label}
                type="button"
                role="menuitem"
                className="block w-full text-left ${itemCls}"
                onClick={() => setOpen(false)}
              >
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}`,
    };
  },

  dialog: async (box, resolve) => {
    const trigger = box.firstElementChild;
    trigger.click();
    await wait(200);
    const overlay = document.querySelector('[data-slot="dialog-overlay"]');
    const content = document.querySelector('[data-slot="dialog-content"]');
    const close = content?.querySelector(':scope > [data-slot="dialog-close"]');
    const closeOnClick = ["onClick={() => setOpen(false)}"];
    const inner = content
      ? [...content.children]
          .filter((c) => c !== close)
          .map((c) => toJSX(c, resolve, 6, { buttonExtra: closeOnClick }))
          .join("\n")
      : "";
    const closeBtn = close
      ? `            <button type="button" className="${cls(close, resolve)}" onClick={() => setOpen(false)}>
${childrenJSX(close, resolve, 7)}
            </button>`
      : "";
    const overlayCls = cls(overlay, resolve);
    const contentCls = cls(content, resolve);
    escapeKey();
    await wait(200);

    return {
      name: "DialogBlock",
      code: `function DialogBlock() {
  const [open, setOpen] = useState(false);

  return (
    <>
${toJSX(trigger, resolve, 3, { extra: ["onClick={() => setOpen(true)}"] })}
      {open && (
        <>
          <div className="${overlayCls}" onClick={() => setOpen(false)} />
          <div role="dialog" aria-modal="true" className="${contentCls}">
${inner}
${closeBtn}
          </div>
        </>
      )}
    </>
  );
}`,
    };
  },

  carousel: async (box, resolve) => {
    const root = box.firstElementChild;
    const viewport = root.firstElementChild;
    const track = viewport.firstElementChild;
    const slide = track.firstElementChild;
    const [prev, next] = viewport.querySelectorAll(":scope > button");
    const dots = root.children[1];
    const active = dots?.children[0];
    const inactive = dots?.children[1] || active;

    return {
      name: "CarouselBlock",
      code: `function CarouselBlock() {
  const slides = ${JSON.stringify(carouselSlides)};
  const [index, setIndex] = useState(0);
  const go = (i) => setIndex((i + slides.length) % slides.length);

  return (
    <div className="${cls(root, resolve)}">
      <div className="${cls(viewport, resolve)}">
        <div
          className="${cls(track, resolve)}"
          style={{ transform: \`translateX(-\${index * 100}%)\`, transition: "transform 300ms ease" }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="${cls(slide, resolve)}">
              {slide}
            </div>
          ))}
        </div>
        <button type="button" aria-label="이전 슬라이드" className="${cls(prev, resolve)}" onClick={() => go(index - 1)}>
          {"‹"}
        </button>
        <button type="button" aria-label="다음 슬라이드" className="${cls(next, resolve)}" onClick={() => go(index + 1)}>
          {"›"}
        </button>
      </div>
      <div className="${cls(dots, resolve)}">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={\`\${i + 1}번째 슬라이드로 이동\`}
            className={i === index ? "${cls(active, resolve)}" : "${cls(inactive, resolve)}"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}`,
    };
  },
};

/* ------------------------------------------------------------------ */
/* 4. 페이지 전체 코드                                                   */
/* ------------------------------------------------------------------ */

/**
 * @param {object} p
 * @param {Array<Array<{id: string, slug?: string}>>} p.grid  행 × 열
 * @param {number} p.columns
 * @param {(slotId: string) => HTMLElement|null} p.getBox  슬롯 안 컴포넌트를 감싼 요소
 * @param {string} p.designLabel
 * @param {string} p.paletteLabel
 */
export async function generatePageCode({ grid, columns, getBox, designLabel, paletteLabel }) {
  const resolve = makeResolver();

  // 열리는 메뉴·다이얼로그가 캡처하는 동안 화면에 깜빡이지 않게 숨김
  const hide = document.createElement("style");
  hide.textContent =
    '[data-radix-popper-content-wrapper],[data-slot="dialog-overlay"],[data-slot="dialog-content"]{opacity:0!important}';
  document.head.appendChild(hide);

  const blocks = new Map(); // slug → { name, code }
  const cellCode = {}; // slotId → JSX
  try {
    for (const row of grid) {
      for (const cell of row) {
        if (!cell.slug) continue;
        const box = getBox(cell.id);
        if (!box?.firstElementChild) continue;
        const capture = captures[cell.slug];
        if (!capture) continue;

        if (blocks.has(cell.slug)) {
          cellCode[cell.id] = (d) => `${pad(d)}<${blocks.get(cell.slug).name} />`;
          continue;
        }
        const result = await capture(box, resolve);
        if (result.inline) {
          cellCode[cell.id] = result.inline;
        } else {
          blocks.set(cell.slug, result);
          cellCode[cell.id] = (d) => `${pad(d)}<${result.name} />`;
        }
      }
    }
  } finally {
    hide.remove();
  }

  const wrapCls =
    columns === 2 ? "grid grid-cols-1 gap-8 md:grid-cols-2" : "flex flex-col gap-8";
  const cells = grid
    .flat()
    .map((cell) =>
      cellCode[cell.id]
        ? `        <div className="flex flex-col items-start gap-2">\n${cellCode[cell.id](5)}\n        </div>`
        : columns === 2
          ? "        <div />"
          : "",
    )
    .filter(Boolean)
    .join("\n");

  const usesState = blocks.size > 0;
  return `"use client";
// 2027_newme 커스텀 페이지에서 만든 코드
// 디자인: ${designLabel} / 팔레트: ${paletteLabel}
// 필요한 것: React + Tailwind CSS v4 (다른 라이브러리 없음)
${usesState ? 'import { useState } from "react";\n' : ""}
export default function CustomPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <div className="${wrapCls}">
${cells}
      </div>
    </main>
  );
}
${[...blocks.values()].map((b) => `\n${b.code}\n`).join("")}`;
}
