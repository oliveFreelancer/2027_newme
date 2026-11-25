import localFont from "next/font/local";

const paperlogy = localFont({
  src: [
    {
      path: "../../../public/font/Paperlogy-1Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-2ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-3Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-4Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-5Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-6SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-7Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-8ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../../public/font/Paperlogy-9Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  // 굵기 9개를 전부 미리 받으면 무거워서(약 6MB) 미리 받기는 끔 → 화면에 쓰인 굵기만 받아옴
  preload: false,
  fallback: ["Pretendard", "sans-serif"],
});

export default function Sample1Layout({ children }) {
  return <div className={paperlogy.className}>{children}</div>;
}
