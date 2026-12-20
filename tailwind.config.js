/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#ffffff",
        surface: "#f6f7f9",
        border: "#e5e7eb",
        muted: "#6b7280", // 보조 정보 (날짜, 출처)
        subtle: "#4b5563", // 본문 설명
        text: "#111827",
        accent: "#2563eb", // 성과 숫자 · 링크
      },
      fontFamily: {
        sans: ["Pretendard Variable", "Pretendard", "-apple-system", "system-ui", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};
