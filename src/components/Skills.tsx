import SectionTitle from "./SectionTitle";

// 이력서 Skills 섹션과 동일한 구성
const skillGroups = [
  { title: "React Native", items: ["TypeScript", "Expo (Expo Router)", "TanStack Query", "Zustand", "NativeWind (Tailwind CSS)"] },
  { title: "Android", items: ["Kotlin", "Coroutines", "Jetpack Compose", "MVVM", "DataBinding", "Hilt", "Retrofit2", "Realm"] },
  { title: "BaaS", items: ["Firebase (FCM, Crashlytics, Analytics)", "Supabase"] },
  { title: "Tools", items: ["Git", "Forgejo Actions (GitHub Actions 방식 CI)"] },
  { title: "AI", items: ["Claude Code", "ChatGPT", "Gemini"] },
];

const Skills = () => (
  <section id="skills" className="section-padding bg-surface">
    <div className="container-max">
      <SectionTitle title="Skills" />

      <div className="divide-y divide-border rounded-2xl border border-border bg-white">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid sm:grid-cols-[9rem_1fr] gap-2 sm:gap-6 px-6 py-4 items-center">
            <h3 className="font-semibold text-text">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="px-3 py-1 bg-surface text-subtle text-sm rounded-md border border-border">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
