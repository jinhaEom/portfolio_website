import SectionTitle from "./SectionTitle";

// 이력서 Career Summary와 동일한 구성 (apps: 프로젝트 카드로 이동)
const careers = [
  {
    company: "(주)투게더스",
    period: "2023.10 ~ 현재",
    role: "React Native · Kotlin(Android) 앱 개발자",
    summary: "모바일 앱 1인 개발 · RN 앱과 Kotlin 앱의 개발 · 출시 · 운영 전담",
    apps: [
      { name: "투게더 공급사 앱", href: "#p-supplier" },
      { name: "MPOS 라이트 앱", href: "#p-mpos" },
      { name: "투게더 PDA 앱", href: "#p-pda-mobile" },
    ],
  },
  {
    company: "(주)헬스포트",
    period: "2023.03 ~ 2023.08",
    role: "Kotlin(Android) 앱 개발자",
    summary: "Android 앱 개발 · 비대면 진료 · 복약 관리 앱",
    apps: [{ name: "굿팜 앱", href: "#p-goodpharm" }],
  },
];

const Career = () => (
  <section id="career" className="section-padding bg-surface">
    <div className="container-max">
      <SectionTitle title="Career" />

      <div className="divide-y divide-border rounded-2xl border border-border bg-white">
        {careers.map((career) => (
          <div key={career.company} className="grid md:grid-cols-[13rem_1fr] gap-3 md:gap-8 p-6 md:p-7">
            <div>
              <h3 className="text-lg font-bold">{career.company}</h3>
              <p className="text-sm text-muted font-mono mt-1">{career.period}</p>
            </div>
            <div>
              <p className="font-semibold text-text">{career.role}</p>
              <p className="text-subtle mt-1">{career.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {career.apps.map((app) => (
                  <a
                    key={app.name}
                    href={app.href}
                    className="rounded-full bg-accent/10 text-accent px-3 py-1 text-sm font-medium hover:bg-accent/20 transition-colors"
                  >
                    {app.name} ↓
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Career;
