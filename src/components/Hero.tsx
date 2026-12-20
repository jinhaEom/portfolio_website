import { motion } from "framer-motion";
import { FaGithub, FaBlog } from "react-icons/fa";
import { HiMail, HiPhone } from "react-icons/hi";

const links = [
  { icon: <HiMail />, label: "umjin98@naver.com", href: "mailto:umjin98@naver.com" },
  { icon: <HiPhone />, label: "010-5118-4110", href: "tel:010-5118-4110" },
  { icon: <FaGithub />, label: "GitHub", href: "https://github.com/jinhaEom" },
  { icon: <FaBlog />, label: "Blog", href: "https://velog.io/@umjin98/posts" },
];

const Hero = () => {
  return (
    <section id="hero" className="px-6 md:px-12 pt-32 md:pt-36 pb-12">
      <motion.div
        className="container-max grid md:grid-cols-[1fr_auto] gap-10 items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* 소개 */}
        <div className="order-2 md:order-1">
          <p className="text-accent font-semibold mb-3">
            Mobile App Developer · React Native · Android(Kotlin) · 4년차
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">엄진하</h1>

          {/* About Me (이력서와 동일) */}
          <p className="text-lg md:text-xl leading-relaxed text-text max-w-2xl">
            모바일 앱을 <strong className="font-semibold">출시부터 운영까지 책임지는</strong> 개발자입니다.
          </p>
          <p className="mt-3 text-subtle leading-relaxed max-w-2xl">
            React Native와 Kotlin 앱을 1인으로 맡아, Kotlin 전용 서비스를 React Native로 옮겨 iOS에 출시하고 월
            이용자를 20% 늘렸습니다. AI 같은 새 도구는 빠르게 받아들이되, 결과물의 품질은 직접 검증합니다.
          </p>

          {/* 연락처 */}
          <div className="mt-8 flex flex-wrap gap-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-subtle hover:border-accent hover:text-accent transition-colors"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* 사진 */}
        <div className="order-1 md:order-2">
          <img
            src="assets/images/profile_image.jpeg"
            alt="엄진하"
            className="w-32 h-40 md:w-44 md:h-56 rounded-2xl object-cover border border-border"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
