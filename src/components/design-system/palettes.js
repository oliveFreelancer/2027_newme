// globals.css 의 [data-palette="..."] 블록과 name 을 맞춰주세요.
// swatch: 스위치 버튼에 보여줄 대표색 (보통 brand-600 값, 2색은 그라디언트)
export const palettes = [
  { name: "gray", label: "그레이", swatch: "#5c5c5c" },
  { name: "teal", label: "틸", swatch: "#20c997" },
  { name: "indigo", label: "인디고", swatch: "#5c7cfa" },
  { name: "green", label: "그린", swatch: "#51cf66" },
  {
    name: "rose-blue",
    label: "로즈 블루",
    swatch: "linear-gradient(135deg, #ffdfde 50%, #6a7ba2 50%)",
  },
  {
    name: "lime-gray",
    label: "라임 그레이",
    swatch: "linear-gradient(135deg, #d6ed17 50%, #606060 50%)",
  },
  {
    name: "navy-yellow",
    label: "네이비 옐로",
    swatch: "linear-gradient(135deg, #101820 50%, #fee715 50%)",
  },
  {
    name: "terracotta-cyan",
    label: "테라코타 시안",
    swatch: "linear-gradient(135deg, #b1624e 50%, #5cc8d7 50%)",
  },
  {
    name: "charcoal-coral",
    label: "차콜 코랄",
    swatch: "linear-gradient(135deg, #2d2926 50%, #ed6f63 50%)",
  },
  {
    name: "lime-purple",
    label: "라임 퍼플",
    swatch: "linear-gradient(135deg, #ccf381 50%, #4831d4 50%)",
  },
];

export const paletteNames = palettes.map((p) => p.name);
