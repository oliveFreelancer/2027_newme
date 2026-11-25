import "./globals.css";

export const metadata = {
  title: "YMMMM | 기획안만 보내면 웹사이트 제작부터 배포까지",
  description:
    "PPT·워드·엑셀 기획안을 보내주시면 맞춤 웹사이트 및 홈페이지를 디자인·제작하고 인터넷 주소 연결(배포)까지 해드립니다. 스타트업·기업·공공기관·자영업자 누구나 무료 상담.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
