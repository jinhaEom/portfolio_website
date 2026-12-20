/* 섹션 제목 (제목 + 한 줄 설명) */
const SectionTitle = ({ title, desc }: { title: string; desc?: string }) => (
  <div className="mb-10">
    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
    {desc && <p className="text-subtle mt-2">{desc}</p>}
  </div>
);

export default SectionTitle;
