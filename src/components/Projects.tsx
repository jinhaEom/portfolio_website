import {
    MposDetail,
    PdaDetail,
    StampFitDetail,
    SupplierDetail,
} from "./projects/details";
import { ProjectCard, ProjectItem } from "./projects/ProjectCard";
import SectionTitle from "./SectionTitle";

const img = (name: string) => `assets/images/${name}.png`;

// 내용 · 숫자는 이력서(공용)와 동일하게 유지. 신규 출시 · 신규 기능을 먼저, 유지보수를 뒤에 배치
const togetherProjects: ProjectItem[] = [
    {
        id: "p-supplier",
        app: "투게더 공급사 앱",
        kind: "마트 공급사용 B2B 매출 · 정산 관리 앱",
        title: "Kotlin 전용 서비스를 React Native로 옮겨 iOS 출시, 월 이용자 20% 증가",
        stats: [
            { value: "+20%", label: "iOS 출시 후 월 이용자" },
            { value: "2개 마켓", label: "한 코드베이스로 출시" },
            { value: "1인", label: "개발 · 출시 · 운영 전담" },
        ],
        points: [
            {
                label: "iOS 신규 출시",
                result: "App Store 신규 출시 후 월 이용자 20% 이상 증가.",
                text: "Kotlin 전용 서비스를 React Native로 마이그레이션해 iOS · Android를 한 코드베이스로 운영",
            },
            {
                label: "구조 전환",
                text: "기존 MVVM 구조와 비즈니스 로직을 분석해 ViewModel 상태를 서버 상태(TanStack Query)와 클라이언트 상태(Zustand)로 분리, 통신은 Retrofit2 → Axios + TanStack Query로 전환해 기존 동작 유지",
            },
            {
                label: "UI 리뉴얼",
                text: "사내 디자인 시스템 통합 방침에 따라 디자이너와 UI/UX 방향을 협의해 앱 전체 UI 리뉴얼",
            },
        ],
        tags: ["React Native", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand"],
        images: [img("mptr1"), img("mptr2"), img("mptr4")],
        detail: <SupplierDetail />,
    },
    {
        id: "p-mpos",
        app: "MPOS 라이트 앱",
        kind: "소규모 마트 매출관리 앱 (iOS · Android)",
        title: "20개 화면 규모 MVP를 약 2개월 만에 1인 개발",
        stats: [
            { value: "약 2개월", label: "마트 시연 일정 내 구현" },
            { value: "20개 화면", label: "iOS · Android MVP" },
            { value: "1인", label: "개발 전담" },
        ],
        points: [
            {
                label: "MVP 1인 개발",
                result: "약 2개월, 20개 화면 규모 MVP를 1인 개발.",
                text: "마트 시연 일정에 맞춰 전체 기능 구현. 어디서나 매출을 확인하는 iOS · Android 앱",
            },
            {
                label: "구조 설계",
                text: "데이터가 많은 매출 · 재고 화면에 맞춰 공통 UI 컴포넌트를 모듈화하고 Fetching 로직을 Custom Hook으로 분리해, 자주 바뀌는 정산 로직에 대응",
            },
            {
                label: "AI 활용",
                text: "유사 화면 12개의 공통 패턴과 기준 화면을 직접 설계 · 구현. 나머지 화면은 기준 화면을 본떠 AI로 만들고, AI가 작성한 코드는 전부 직접 리뷰 · 수정",
            },
            {
                label: "상태 관리",
                text: "사용자 · 매출 · 상품 도메인별로 Zustand 스토어를 분리해 불필요한 리렌더링 방지, 백엔드 API 개발 중에는 Mock Data로 화면 선개발",
            },
        ],
        tags: ["React Native", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand"],
        images: [img("smpos1"), img("smpos2"), img("smpos4")],
        detail: <MposDetail />,
    },
    {
        id: "p-pda-mobile",
        app: "투게더 PDA 앱",
        kind: "매장 업무용 PDA 앱 · 모바일화 · QR 로그인",
        title: "PC에서만 되던 매장 업무를 PDA로 옮기고, QR 로그인으로 비밀번호 분실 문의 90% 감소",
        stats: [
            { value: "-90%", label: "비밀번호 분실 CS 문의" },
            { value: "현장 처리", label: "발주검수부터 매입확정까지" },
        ],
        points: [
            {
                label: "모바일화",
                text: "PC(POS)에서만 되던 재고관리 · 상품조회 · 발주검수를 PDA로 옮기고, 바코드 스캔으로 현장에서 발주검수부터 매입확정까지 처리하는 기능 개발",
            },
            {
                label: "QR 간편 로그인",
                result: "비밀번호 분실 CS 문의 90% 감소.",
                text: "ZXing으로 QR 코드를 스캔하면 매장과 사용자가 자동으로 연결되는 로그인 도입",
            },
        ],
        tags: ["Kotlin", "MVVM", "DataBinding", "Realm", "ZXing"],
        images: [img("together_pda_1"), img("together_pda_3"), img("together_pda_4")],
    },
    {
        id: "p-pda-delivery",
        app: "투게더 PDA 앱",
        kind: "배달 프로세스 재설계 · 결제 안정화",
        title: "배달 프로세스를 PDA에 맞게 재설계해 도입 후 3개월간 MAU 50% 증가",
        stats: [
            { value: "+50%", label: "도입 후 3개월간 MAU" },
            { value: "0건", label: "결제 승인 결과 누락" },
        ],
        points: [
            {
                label: "배달 프로세스 재설계",
                result: "도입 후 3개월간 MAU 50% 증가.",
                text: "다른 서비스에서 베타로 운영하던 배달 프로세스를 PDA 환경에 맞게 재설계",
            },
            {
                label: "결제 시스템 안정화",
                result: "결제 승인 결과 누락 0건.",
                text: "외부 결제 앱(URL 스킴)의 승인 콜백 경로와 할부 개월 수 매핑 오류 수정, 화면에 돌아오면 자동으로 다시 조회해 배달 상태 즉시 갱신",
            },
        ],
        tags: ["Kotlin", "MVVM", "DataBinding", "Realm"],
        images: [img("together_pda_5"), img("together_pda_7")],
    },
    {
        id: "p-pda-legacy",
        app: "투게더 PDA 앱",
        kind: "레거시 정비 · 테스트 자동화 · UI 리뉴얼",
        title: "549개 파일 레거시 전환으로 NPE 발생률 8% → 1% 미만",
        stats: [
            { value: "8% → 1% 미만", label: "NPE 발생률" },
            { value: "549개", label: "DataBinding 전환 파일" },
            { value: "자동화", label: "배포 전 바코드 회귀 검증" },
        ],
        points: [
            {
                label: "레거시 정비",
                result: "NPE 발생률 8% → 1% 미만.",
                text: "지원이 끝난 kotlin-android-extensions 기반 549개 파일을 DataBinding으로 전환 (규칙 설계 → AI 일괄 변환 → 전 파일 수동 검수), 구글 정책(API 36) 대응",
            },
            {
                label: "테스트 자동화",
                result: "배포 전 바코드 회귀 검증을 수동에서 자동으로 전환.",
                text: "Forgejo Actions로 CI를 구축해 바코드 정제 로직(일반 · QR · 박스 바코드 등) 단위 테스트를 push마다 자동 실행",
            },
            {
                label: "UI 리뉴얼",
                result: "전사 디자인 통일 정책에 맞춰 전체 UI 리뉴얼.",
                text: "안내문구 · 팝업 · 날짜 선택 뷰를 공통 컴포넌트로 통합하고, 저해상도 PDA부터 스마트폰까지 화면 폭 대응, 물리 키 포커스 이동 구현",
            },
        ],
        tags: ["Kotlin", "MVVM", "DataBinding", "Realm", "Android Jetpack", "Forgejo Actions"],
        images: [img("pda_new_stock_disposal"), img("pda_new_delivery_summary"), img("pda_new_common_popup")],
        detail: <PdaDetail />,
    },
];

const healthportProjects: ProjectItem[] = [
    {
        id: "p-goodpharm",
        app: "굿팜 앱",
        kind: "비대면 진료 · 복약 관리 앱",
        title: "비대면 진료 MVP 개발, 알림 관련 비정상 종료율 40% 감소",
        stats: [
            { value: "-40%", label: "알림 관련 비정상 종료율" },
            { value: "MVP", label: "병원 · 약국 제휴처 시연" },
        ],
        points: [
            {
                label: "비대면 진료 MVP",
                text: "정부 비대면 진료 가이드라인 시행에 맞춰 진료 전 과정을 앱 안에서 처리하는 MVP 구현, 병원 · 약국 제휴처 대상 시연에 활용",
            },
            {
                label: "진료 흐름 설계",
                text: "진료 단계(요청 · 승인 · 결제 · 처방)를 상태값으로 나눠, 상태가 바뀌면 화면과 FCM 알림이 함께 갱신되도록 설계. 유선 진료 예약부터 진료비 결제 · 약 제조 완료 알림까지 구현",
            },
            {
                label: "알림 안정화",
                result: "알림 관련 비정상 종료율 40% 감소.",
                text: "일부 기기의 복약 알림 누락 · 비정상 종료 원인을 Crashlytics로 추적해 제조사별 백그라운드 FCM 수신부 예외 처리 보강",
            },
        ],
        tags: ["Kotlin", "MVVM", "DataBinding", "FCM", "Firebase Crashlytics"],
        images: [img("goodpharm_1"), img("goodpharm_2")],
    },
];

const sideProjects: ProjectItem[] = [
    {
        id: "p-stampfit",
        app: "스탬핏(StampFit)",
        kind: "운동 기록 캘린더 앱 · 개인 프로젝트",
        title: "운동한 날 도장 하나 찍는 캘린더 앱, 기획부터 iOS 출시까지 1인 개발",
        stats: [
            { value: "2026.10", label: "iOS App Store 출시" },
            { value: "1인", label: "기획부터 출시까지" },
            { value: "2개 OS", label: "홈 화면 위젯 직접 구현" },
        ],
        points: [
            {
                label: "기록 단순화",
                text: "세트 · 무게 · 횟수를 입력하지 않고 운동 부위와 시간만 고르면 캘린더에 도장이 찍히도록 기록 과정 단순화",
            },
            {
                label: "오프라인 우선",
                text: "기록을 기기(expo-sqlite)에 먼저 저장한 뒤 계정(Supabase)으로 동기화해 오프라인에서도 사용 가능",
            },
            {
                label: "홈 화면 위젯",
                text: "iOS는 expo-widgets(SwiftUI), Android는 Kotlin · Jetpack Glance로 직접 구현",
            },
            {
                label: "주요 기능",
                text: "주간 목표 · 연속 달성, 1년치 기록 히트맵, 월간 통계, Apple · Google · 이메일 로그인, 목표 미달 시 알림",
            },
        ],
        tags: ["Expo (React Native)", "TypeScript", "Expo Router", "NativeWind", "Zustand", "expo-sqlite", "Supabase", "Jetpack Glance"],
        images: [img("stampfit_record_done"), img("stampfit_home"), img("stampfit_calendar")],
        link: { label: "GitHub", href: "https://github.com/jinhaEom/StampFit" },
        detail: <StampFitDetail />,
    },
];

const groups = [
    { title: "(주)투게더스", sub: "2023.10 ~ 현재 · 모바일 앱 1인 개발", projects: togetherProjects },
    { title: "(주)헬스포트", sub: "2023.03 ~ 2023.08 · Android 앱 개발", projects: healthportProjects },
    { title: "Side Project", sub: "개인 프로젝트", projects: sideProjects },
];

const Projects = () => (
    <section id="projects" className="section-padding">
        <div className="container-max">
            <SectionTitle title="Projects" desc="프로젝트 제목이 곧 결과입니다. 구조와 화면 비교는 '자세히 보기'에서 볼 수 있습니다." />

            <div className="space-y-16">
                {groups.map((group) => (
                    <div key={group.title}>
                        <div className="flex items-baseline gap-3 mb-5">
                            <h3 className="text-lg font-bold">{group.title}</h3>
                            <span className="text-sm text-muted">{group.sub}</span>
                        </div>
                        <div className="space-y-6">
                            {group.projects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Projects;
