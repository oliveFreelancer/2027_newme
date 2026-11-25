// 커스텀 페이지 → HTML 파일 하나 (CSS·JS 포함) 만들기
//
// 코딩을 몰라도 더블클릭으로 열 수 있는 .html 파일을 만든다.
// - HTML : 화면에 그려진 컴포넌트를 그대로 옮김 (클래스 이름도 그대로)
// - CSS  : 사이트에 이미 만들어진 Tailwind CSS 중에서 이 페이지에 쓰인 규칙만 골라 넣음
//          + 지금 팔레트 색을 :root 변수로 맨 위에 넣음 (여기만 바꾸면 전체 색이 바뀜)
// - JS   : 아코디언·드롭다운·다이얼로그·캐러셀 동작을 라이브러리 없이 순수 JS 로
//
// ※ 이 파일 안의 클래스 문자열(예: "relative inline-block")은 Tailwind 가 이 파일을 읽고
//   CSS 를 만들어 두기 때문에 내보낸 파일에서도 그대로 동작한다.

import {
  accordionItems,
  dropdownItems,
  carouselSlides,
} from "@/components/showcase/sampleData";

const wait = (ms = 100) => new Promise((r) => setTimeout(r, ms));
const escapeKey = () =>
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));

const SVG_NS = "http://www.w3.org/2000/svg";
const escHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const pad = (n) => "  ".repeat(n);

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

/* ------------------------------------------------------------------ */
/* 1. DOM → HTML 문자열 (쓰인 클래스는 used 에 모아둠 → CSS 고를 때 사용)   */
/* ------------------------------------------------------------------ */

function makeWriter() {
  const used = new Set();
  const cls = (value = "") => {
    value.split(/\s+/).filter(Boolean).forEach((t) => used.add(t));
    return value;
  };
  const clsOf = (el) => cls(el?.getAttribute("class") || "");
  const attr = (name, value) => (value ? ` ${name}="${escAttr(value)}"` : "");

  function toHTML(node, depth = 0, opts = {}) {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = node.textContent.replace(/\s+/g, " ").trim();
      return t ? pad(depth) + escHtml(t) : "";
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const tag = node.localName;
    let attrs = "";
    for (const { name, value } of node.attributes) {
      if (DROP_ATTRS.has(name) || name.startsWith("data-radix")) continue;
      if (name === "class") attrs += attr("class", cls(value));
      else attrs += value === "" ? ` ${name}` : ` ${name}="${escAttr(value)}"`;
    }
    attrs += opts.extra || "";
    if (tag === "button" && opts.buttonExtra) attrs += opts.buttonExtra;

    const children = [...node.childNodes]
      .map((c) => toHTML(c, depth + 1, { buttonExtra: opts.buttonExtra }))
      .filter(Boolean);
    const isSvg = node.namespaceURI === SVG_NS;

    if (!children.length) {
      return isSvg ? `${pad(depth)}<${tag}${attrs} />` : `${pad(depth)}<${tag}${attrs}></${tag}>`;
    }
    if (children.length === 1 && node.childNodes.length === 1 && node.firstChild.nodeType === Node.TEXT_NODE) {
      return `${pad(depth)}<${tag}${attrs}>${children[0].trim()}</${tag}>`;
    }
    return `${pad(depth)}<${tag}${attrs}>\n${children.join("\n")}\n${pad(depth)}</${tag}>`;
  }

  const childrenHTML = (el, depth, opts) =>
    [...el.childNodes].map((c) => toHTML(c, depth, opts)).filter(Boolean).join("\n");

  return { used, cls, clsOf, attr, toHTML, childrenHTML };
}

/* ------------------------------------------------------------------ */
/* 2. 컴포넌트별 캡처 → HTML                                             */
/* ------------------------------------------------------------------ */

const captures = {
  button: async (box, w, d) => ({ html: w.toHTML(box.firstElementChild, d) }),

  card: async (box, w, d) => ({ html: w.toHTML(box.firstElementChild, d) }),

  accordion: async (box, w, d) => {
    const root = box.firstElementChild;
    const item = root.firstElementChild;
    const header = item.firstElementChild;
    const trigger = header.querySelector("button");

    const wasOpen = trigger.getAttribute("data-state") === "open";
    if (!wasOpen) {
      trigger.click();
      await wait();
    }
    const contentCls = w.clsOf(item.querySelector('[role="region"]'));
    if (!wasOpen) {
      trigger.click();
      await wait();
    }

    const svg = trigger.querySelector("svg");
    const titleEl = [...trigger.children].find((c) => c.localName !== "svg");
    const items = accordionItems
      .map((it) => {
        const title = titleEl
          ? `<span${w.attr("class", w.clsOf(titleEl))}>${escHtml(it.title)}</span>`
          : escHtml(it.title);
        return `${pad(d + 1)}<div${w.attr("class", w.clsOf(item))} data-state="closed" data-acc-item>
${pad(d + 2)}<h3${w.attr("class", w.clsOf(header))}>
${pad(d + 3)}<button type="button"${w.attr("class", w.clsOf(trigger))} data-state="closed" aria-expanded="false" data-acc-trigger>
${pad(d + 4)}${title}
${svg ? w.toHTML(svg, d + 4) : ""}
${pad(d + 3)}</button>
${pad(d + 2)}</h3>
${pad(d + 2)}<div${w.attr("class", contentCls)} data-acc-content hidden>${escHtml(it.content)}</div>
${pad(d + 1)}</div>`;
      })
      .join("\n");

    return {
      feature: "accordion",
      html: `${pad(d)}<div${w.attr("class", w.clsOf(root))} data-accordion>\n${items}\n${pad(d)}</div>`,
    };
  },

  "dropdown-menu": async (box, w, d) => {
    const trigger = box.firstElementChild;
    trigger.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerType: "mouse" }),
    );
    await wait(150);
    const menu = document.querySelector('[role="menu"]');
    const menuCls = w.clsOf(menu);
    const itemCls = w.clsOf(menu?.querySelector('[role="menuitem"]'));
    escapeKey();
    await wait(150);

    const items = dropdownItems
      .map(
        (label) =>
          `${pad(d + 2)}<button type="button" role="menuitem"${w.attr("class", `${w.cls("block w-full text-left")} ${itemCls}`)}>${escHtml(label)}</button>`,
      )
      .join("\n");

    return {
      feature: "dropdown",
      html: `${pad(d)}<div class="${w.cls("relative inline-block")}" data-dropdown>
${pad(d + 1)}<button type="button"${w.attr("class", w.clsOf(trigger))} aria-haspopup="menu" aria-expanded="false" data-dd-trigger>
${w.childrenHTML(trigger, d + 2)}
${pad(d + 1)}</button>
${pad(d + 1)}<div role="menu"${w.attr("class", `${w.cls("absolute top-full left-0 z-50 mt-2")} ${menuCls}`)} data-state="open" data-dd-menu hidden>
${items}
${pad(d + 1)}</div>
${pad(d)}</div>`,
    };
  },

  dialog: async (box, w, d, uid) => {
    const trigger = box.firstElementChild;
    trigger.click();
    await wait(200);
    const overlay = document.querySelector('[data-slot="dialog-overlay"]');
    const content = document.querySelector('[data-slot="dialog-content"]');
    const close = content?.querySelector(':scope > [data-slot="dialog-close"]');
    const id = `dialog-${uid}`;

    const inner = content
      ? [...content.children]
          .filter((c) => c !== close)
          .map((c) => w.toHTML(c, d + 2, { buttonExtra: " data-dialog-close" }))
          .join("\n")
      : "";
    const closeBtn = close
      ? `${pad(d + 2)}<button type="button"${w.attr("class", w.clsOf(close))} data-dialog-close>
${w.childrenHTML(close, d + 3)}
${pad(d + 2)}</button>`
      : "";
    const html = `${w.toHTML(trigger, d, { extra: ` data-dialog-open="${id}"` })}
${pad(d)}<div id="${id}" data-dialog hidden>
${pad(d + 1)}<div${w.attr("class", w.clsOf(overlay))} data-state="open" data-dialog-close></div>
${pad(d + 1)}<div role="dialog" aria-modal="true"${w.attr("class", w.clsOf(content))} data-state="open">
${inner}
${closeBtn}
${pad(d + 1)}</div>
${pad(d)}</div>`;

    escapeKey();
    await wait(200);
    return { feature: "dialog", html };
  },

  carousel: async (box, w, d) => {
    const root = box.firstElementChild;
    const viewport = root.firstElementChild;
    const track = viewport.firstElementChild;
    const slide = track.firstElementChild;
    const [prev, next] = viewport.querySelectorAll(":scope > button");
    const dots = root.children[1];
    const active = w.clsOf(dots?.children[0]);
    const inactive = w.clsOf(dots?.children[1] || dots?.children[0]);

    const slides = carouselSlides
      .map((s) => `${pad(d + 3)}<div${w.attr("class", w.clsOf(slide))}>${escHtml(s)}</div>`)
      .join("\n");
    const dotBtns = carouselSlides
      .map(
        (_, i) =>
          `${pad(d + 2)}<button type="button" aria-label="${i + 1}번째 슬라이드로 이동"${w.attr("class", i === 0 ? active : inactive)} data-carousel-dot></button>`,
      )
      .join("\n");

    return {
      feature: "carousel",
      html: `${pad(d)}<div${w.attr("class", w.clsOf(root))} data-carousel>
${pad(d + 1)}<div${w.attr("class", w.clsOf(viewport))}>
${pad(d + 2)}<div${w.attr("class", w.clsOf(track))} data-carousel-track>
${slides}
${pad(d + 2)}</div>
${pad(d + 2)}<button type="button" aria-label="이전 슬라이드"${w.attr("class", w.clsOf(prev))} data-carousel-prev>&lsaquo;</button>
${pad(d + 2)}<button type="button" aria-label="다음 슬라이드"${w.attr("class", w.clsOf(next))} data-carousel-next>&rsaquo;</button>
${pad(d + 1)}</div>
${pad(d + 1)}<div${w.attr("class", w.clsOf(dots))} data-carousel-dots data-active-class="${escAttr(active)}" data-inactive-class="${escAttr(inactive)}">
${dotBtns}
${pad(d + 1)}</div>
${pad(d)}</div>`,
    };
  },
};

/* ------------------------------------------------------------------ */
/* 3. CSS 고르기: 사이트 CSS 중 이 페이지에 쓰인 규칙만                    */
/* ------------------------------------------------------------------ */

const CLASS_RE = /\.((?:\\[0-9a-fA-F]{1,6}\s?|\\.|[\w-])+)/g;
const unescapeCss = (s) =>
  s
    .replace(/\\([0-9a-fA-F]{1,6})\s?/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/\\(.)/g, "$1");

function pickRules(rules, used) {
  const out = [];
  for (const rule of rules) {
    if (rule instanceof CSSImportRule) continue;

    if (rule instanceof CSSStyleRule) {
      const sel = rule.selectorText;
      // 팔레트 정의는 지금 팔레트 하나만 따로 넣으므로 제외
      if (sel.includes("[data-palette")) continue;
      if (/^:root/.test(sel) && rule.cssText.includes("--brand-")) continue;

      const classes = [...sel.matchAll(CLASS_RE)].map((m) => unescapeCss(m[1]));
      // 클래스가 없는 규칙(html, body, *, [hidden] 등 기본 스타일)은 그대로
      if (!classes.length || classes.some((c) => used.has(c))) out.push(rule.cssText);
      continue;
    }

    // @media / @supports / @layer { } 처럼 안에 규칙을 가진 것 → 안쪽만 골라서 다시 감쌈
    const isGroup =
      (typeof CSSGroupingRule !== "undefined" && rule instanceof CSSGroupingRule) ||
      (typeof CSSLayerBlockRule !== "undefined" && rule instanceof CSSLayerBlockRule);
    if (isGroup && rule.cssRules) {
      const inner = pickRules(rule.cssRules, used);
      if (inner.length) {
        const head = rule.cssText.slice(0, rule.cssText.indexOf("{")).trim();
        out.push(`${head} {\n${inner.map((r) => "  " + r).join("\n")}\n}`);
      }
      continue;
    }

    // @property, @keyframes, @font-face, @layer a, b; 등은 그대로
    out.push(rule.cssText);
  }
  return out;
}

function collectCss(used) {
  const out = [];
  for (const sheet of document.styleSheets) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // 다른 도메인 CSS 는 읽을 수 없음
    }
    out.push(...pickRules(rules, used));
  }
  return out.join("\n");
}

function paletteCss() {
  const styles = getComputedStyle(document.documentElement);
  const keys = ["100", "200", "300", "400", "500", "600", "700", "800", "900", "950", "on"];
  return `:root {\n${keys
    .map((k) => `  --brand-${k}: ${styles.getPropertyValue(`--brand-${k}`).trim()};`)
    .join("\n")}\n}`;
}

/* ------------------------------------------------------------------ */
/* 4. JS: 동작 (쓰인 컴포넌트 것만 넣음)                                   */
/* ------------------------------------------------------------------ */

const SCRIPTS = {
  accordion: `// ── 아코디언: 하나 열면 나머지는 닫힘 ──
document.querySelectorAll("[data-accordion]").forEach(function (accordion) {
  function setItem(item, open) {
    var state = open ? "open" : "closed";
    var trigger = item.querySelector("[data-acc-trigger]");
    item.dataset.state = state;
    trigger.dataset.state = state;
    trigger.setAttribute("aria-expanded", String(open));
    item.querySelector("[data-acc-content]").hidden = !open;
  }
  accordion.querySelectorAll("[data-acc-trigger]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest("[data-acc-item]");
      var willOpen = item.dataset.state !== "open";
      accordion.querySelectorAll("[data-acc-item]").forEach(function (other) {
        setItem(other, false);
      });
      setItem(item, willOpen);
    });
  });
});`,

  dropdown: `// ── 드롭다운: 클릭으로 열고 닫기, 화살표 키로 항목 이동, Esc·바깥 클릭으로 닫기 ──
document.querySelectorAll("[data-dropdown]").forEach(function (dropdown) {
  var trigger = dropdown.querySelector("[data-dd-trigger]");
  var menu = dropdown.querySelector("[data-dd-menu]");
  var items = Array.prototype.slice.call(menu.querySelectorAll('[role="menuitem"]'));

  function setOpen(open, focusFirst) {
    menu.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open && focusFirst && items[0]) items[0].focus();
  }
  trigger.addEventListener("click", function () {
    setOpen(menu.hidden);
  });
  trigger.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true, true);
    }
  });
  menu.addEventListener("keydown", function (e) {
    var i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(i + 1) % items.length].focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(i - 1 + items.length) % items.length].focus();
    } else if (e.key === "Escape") {
      setOpen(false);
      trigger.focus();
    }
  });
  items.forEach(function (item) {
    // 마우스·키보드로 가리킨 항목 강조 (data-highlighted)
    ["mouseenter", "focus"].forEach(function (ev) {
      item.addEventListener(ev, function () {
        item.setAttribute("data-highlighted", "");
      });
    });
    ["mouseleave", "blur"].forEach(function (ev) {
      item.addEventListener(ev, function () {
        item.removeAttribute("data-highlighted");
      });
    });
    item.addEventListener("click", function () {
      setOpen(false);
      trigger.focus();
    });
  });
  document.addEventListener("click", function (e) {
    if (!dropdown.contains(e.target)) setOpen(false);
  });
});`,

  dialog: `// ── 다이얼로그: 열면 안쪽으로 포커스 이동·가둠, Esc·닫기 버튼·바깥 클릭으로 닫기 ──
document.querySelectorAll("[data-dialog-open]").forEach(function (trigger) {
  var dialog = document.getElementById(trigger.getAttribute("data-dialog-open"));
  var panel = dialog.querySelector('[role="dialog"]');

  function focusables() {
    return Array.prototype.slice.call(
      panel.querySelectorAll("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])")
    );
  }
  function close() {
    dialog.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKey);
    trigger.focus();
  }
  function onKey(e) {
    if (e.key === "Escape") return close();
    if (e.key !== "Tab") return;
    var list = focusables();
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  trigger.addEventListener("click", function () {
    dialog.hidden = false;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    var list = focusables();
    if (list[0]) list[0].focus();
  });
  dialog.querySelectorAll("[data-dialog-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });
});`,

  carousel: `// ── 캐러셀: 이전·다음 버튼, 점 버튼으로 이동 ──
document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
  var track = carousel.querySelector("[data-carousel-track]");
  var dotsWrap = carousel.querySelector("[data-carousel-dots]");
  var dots = Array.prototype.slice.call(carousel.querySelectorAll("[data-carousel-dot]"));
  var count = track.children.length;
  var index = 0;

  track.style.transition = "transform 300ms ease";
  function go(i) {
    index = (i + count) % count;
    track.style.transform = "translateX(-" + index * 100 + "%)";
    dots.forEach(function (dot, n) {
      dot.className = n === index ? dotsWrap.dataset.activeClass : dotsWrap.dataset.inactiveClass;
      dot.setAttribute("aria-current", n === index ? "true" : "false");
    });
  }
  carousel.querySelector("[data-carousel-prev]").addEventListener("click", function () {
    go(index - 1);
  });
  carousel.querySelector("[data-carousel-next]").addEventListener("click", function () {
    go(index + 1);
  });
  dots.forEach(function (dot, n) {
    dot.addEventListener("click", function () {
      go(n);
    });
  });
  go(0);
});`,
};

/* ------------------------------------------------------------------ */
/* 5. 페이지 전체                                                        */
/* ------------------------------------------------------------------ */

export async function generateHtmlPage({ grid, columns, getBox, designLabel, paletteLabel }) {
  const w = makeWriter();

  const hide = document.createElement("style");
  hide.textContent =
    '[data-radix-popper-content-wrapper],[data-slot="dialog-overlay"],[data-slot="dialog-content"]{opacity:0!important}';
  document.head.appendChild(hide);

  const features = new Set();
  const cells = [];
  let uid = 0;
  try {
    for (const cell of grid.flat()) {
      const box = cell.slug ? getBox(cell.id) : null;
      const capture = cell.slug && captures[cell.slug];
      if (!box?.firstElementChild || !capture) {
        if (columns === 2) cells.push(`${pad(3)}<div></div>`);
        continue;
      }
      uid += 1;
      const result = await capture(box, w, 4, uid);
      if (result.feature) features.add(result.feature);
      cells.push(`${pad(3)}<div class="${w.cls("flex flex-col items-start gap-2")}">\n${result.html}\n${pad(3)}</div>`);
    }
  } finally {
    hide.remove();
  }

  const mainCls = w.cls("mx-auto max-w-5xl p-8");
  const wrapCls = w.cls(
    columns === 2 ? "grid grid-cols-1 gap-8 md:grid-cols-2" : "flex flex-col gap-8",
  );
  const css = collectCss(w.used);
  const js = [...features].map((f) => SCRIPTS[f]).join("\n\n");

  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>커스텀 페이지</title>
  <!--
    2027_newme 커스텀 페이지에서 만든 파일
    디자인: ${designLabel} / 팔레트: ${paletteLabel}
    이 파일 하나만 있으면 브라우저에서 바로 열려요. (글꼴만 인터넷에서 불러와요)
  -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <style>
/* ============================================================
   1. 팔레트 색
   여기 값만 바꾸면 페이지 전체 색이 바뀌어요.
   100 = 면(배경) 쪽, 600 = 버튼, 700~900 = 글자, on = 버튼 위 글자색
   ============================================================ */
${paletteCss()}

/* ============================================================
   2. 페이지에 쓰인 스타일 (Tailwind CSS 에서 필요한 것만 뽑음)
   ============================================================ */
${css}
  </style>
</head>
<body>
  <main class="${mainCls}">
    <div class="${wrapCls}">
${cells.join("\n")}
    </div>
  </main>
${js ? `\n  <script>\n${js}\n  </script>\n` : ""}</body>
</html>
`;
}
