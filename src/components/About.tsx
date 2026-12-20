import { motion } from "framer-motion";

// 핵심 성과 (이력서 Highlights와 동일한 숫자) · 누르면 해당 프로젝트로 이동
const highlights = [
  { value: "+20%", label: "iOS 출시 후 월 이용자", source: "투게더 공급사 앱 · RN 마이그레이션", href: "#p-supplier" },
  { value: "2개월 · 20개 화면", label: "MVP 1인 개발", source: "MPOS 라이트 앱 · iOS · Android 동시 개발", href: "#p-mpos" },
  { value: "-90%", label: "비밀번호 분실 CS 문의", source: "투게더 PDA 앱 · QR 간편 로그인 도입", href: "#p-pda-mobile" },
  { value: "+50%", label: "배달 기능 도입 후 3개월 MAU", source: "투게더 PDA 앱 · 배달 프로세스 재설계", href: "#p-pda-delivery" },
  { value: "8% → 1% 미만", label: "NPE 발생률", source: "투게더 PDA 앱 · 549개 파일 AI 전환 · 전수 검수", href: "#p-pda-legacy" },
  { value: "-40%", label: "알림 관련 비정상 종료율", source: "굿팜 앱 · FCM 수신부 예외 처리 보강", href: "#p-goodpharm" },
];

/* 한눈에 보는 핵심 성과 */
const About = () => (
  <section id="about" className="px-6 md:px-12 pb-20">
    <div className="container-max">
      <p className="text-sm font-semibold text-muted mb-4">Highlights</p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {highlights.map((item, index) => (
          <motion.a
            key={item.href}
            href={item.href}
            className="group rounded-2xl border border-border bg-surface p-5 hover:border-accent/60 hover:bg-white transition-colors"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
          >
            <p className="text-xl md:text-3xl font-bold text-accent tracking-tight">{item.value}</p>
            <p className="mt-1 font-semibold text-text">{item.label}</p>
            <p className="mt-2 text-xs md:text-sm text-muted leading-snug group-hover:text-subtle">
              {item.source} →
            </p>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default About;
