import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Chips, PhoneStack, Stat } from "./parts";

/* 성과 한 줄: label(무엇을) · result(결과, 굵게) · text(어떻게) */
export type ProjectPoint = { label: string; result?: string; text: string };

export type ProjectItem = {
    id: string; // 앵커 id (Highlights · Career에서 이동)
    app: string; // 앱 이름
    kind: string; // 앱 한 줄 설명
    title: string; // 결과 중심 헤드라인
    stats: { value: string; label: string }[];
    points: ProjectPoint[];
    tags: string[];
    images: string[];
    link?: { label: string; href: string };
    detail?: React.ReactNode;
};

/* 프로젝트 카드: 왼쪽 요약(헤드라인 → 숫자 → 성과), 오른쪽 앱 화면 */
export const ProjectCard = ({ project }: { project: ProjectItem }) => {
    const [open, setOpen] = useState(false); // 상세 펼침 여부

    return (
        <motion.article
            id={project.id}
            className="rounded-2xl border border-border bg-white overflow-hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
        >
            <div className="grid lg:grid-cols-[1.45fr_1fr]">
                {/* 요약 */}
                <div className="p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                        <span className="font-semibold text-accent">{project.app}</span>
                        <span className="text-muted">{project.kind}</span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold leading-snug mt-3">{project.title}</h3>

                    <div className={`grid ${project.stats.length === 2 ? "grid-cols-2" : "grid-cols-3"} gap-2 mt-5`}>
                        {project.stats.map((stat) => (
                            <Stat key={stat.label} value={stat.value} label={stat.label} />
                        ))}
                    </div>

                    <ul className="mt-6 space-y-4">
                        {project.points.map((point) => (
                            <li key={point.label} className="grid sm:grid-cols-[7.5rem_1fr] gap-1 sm:gap-4">
                                <span className="text-sm font-semibold text-text pt-0.5">{point.label}</span>
                                <p className="text-[15px] leading-relaxed text-subtle">
                                    {point.result && <strong className="font-semibold text-text">{point.result} </strong>}
                                    {point.text}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
                        <Chips items={project.tags} />
                        <div className="flex items-center gap-4">
                            {project.link && (
                                <a
                                    href={project.link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-subtle text-sm hover:text-accent transition-colors"
                                >
                                    {project.link.label} ↗
                                </a>
                            )}
                            {project.detail && (
                                <button
                                    type="button"
                                    onClick={() => setOpen(!open)}
                                    aria-expanded={open}
                                    className="text-accent text-sm font-semibold flex items-center gap-2 hover:opacity-80 transition-opacity"
                                >
                                    {open ? "접기" : "자세히 보기"}
                                    <FaChevronDown className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* 앱 화면 */}
                <div className="bg-surface flex items-center justify-center p-6 border-t lg:border-t-0 lg:border-l border-border">
                    <PhoneStack srcs={project.images} className="h-[240px] lg:h-[360px]" overlap="-ml-12 lg:-ml-20" />
                </div>
            </div>

            {/* 상세 (펼쳤을 때만) */}
            <AnimatePresence initial={false}>
                {open && project.detail && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                    >
                        <div className="border-t border-border bg-surface p-6 md:p-8 space-y-10">{project.detail}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.article>
    );
};
