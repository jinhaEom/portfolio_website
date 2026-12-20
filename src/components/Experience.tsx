import SectionTitle from "./SectionTitle";

// 이력서 Education & Activity와 동일한 구성
const experiences = [
  {
    period: "2017.03 ~ 2023.03",
    title: "백석대학교 컴퓨터공학과 졸업",
    desc: "학점평균 3.6/4.5 · 전공평균 3.7/4.5",
  },
  {
    period: "2020.11",
    title: "2020 IIBC Start-up Invention Contest 단체상",
    desc: "한국인터넷방송통신학회 주관 · 교내 학생전용 게시판 앱",
  },
  {
    period: "2024.03 ~ 현재",
    title: "개인 기술 블로그 운영",
    desc: "velog.io/@umjin98",
    link: "https://velog.io/@umjin98/posts",
  },
];

const Experience = () => (
  <section id="experience" className="section-padding">
    <div className="container-max">
      <SectionTitle title="Education & Activity" />

      <div className="divide-y divide-border border-y border-border">
        {experiences.map((exp) => (
          <div key={exp.title} className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 py-5">
            <p className="text-sm text-muted font-mono pt-0.5">{exp.period}</p>
            <div>
              <h3 className="font-semibold">{exp.title}</h3>
              {exp.link ? (
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent text-sm hover:underline"
                >
                  {exp.desc} ↗
                </a>
              ) : (
                <p className="text-subtle text-sm mt-0.5">{exp.desc}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
