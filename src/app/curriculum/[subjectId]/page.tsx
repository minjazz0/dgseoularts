import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, User } from "lucide-react";

interface Instructor {
    name: string;
    role: string;
    image?: string;
    bio?: string;
    desc?: string;
}

interface SubjectData {
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    image: string;
    features: string[];
    instructors: Instructor[];
}

const curriculumData: Record<string, SubjectData> = {
    vocal: {
        title: "보컬 / 싱어송라이터",
        subtitle: "고유의 목소리를 찾고, 프로의 스킬을 입힙니다.",
        description: "발성의 기초부터 감정 표현, 곡 분석, 그리고 자작곡 완성까지. 서울예대 출신 및 현업 프로듀서들이 직접 지도하는 1:1 맞춤형 보컬 트레이닝입니다.",
        tags: ["입시반", "전문반", "취미반", "오디션반"],
        image: "/images/academy/microphone.jpg",
        features: [
            "개인별 성대 구조와 톤에 맞춘 과학적 발성 훈련 (믹스보이스, 두성 등)",
            "매월 진행되는 레코딩 수업을 통한 디테일한 모니터링 및 교정",
            "자작곡 작사/작곡 기초 및 가이드 녹음 실습 (싱어송라이터 과정)",
            "정기 버스킹 및 학원 연합 콘서트 무대 경험 제공",
        ],
        instructors: [
            { name: "김보컬", role: "Vocal Head", image: "/images/instructors/dance_1.png", bio: "서울예대 보컬 전공 / 다수 앨범 참여" },
            { name: "이목소리", role: "Vocal Trainer", image: "/images/instructors/bass_1.png", bio: "버클리 음대 졸업 / 오디션 전문 트레이너" },
        ]
    },
    midi: {
        title: "미디 / 작곡 (MIDI & Producing)",
        subtitle: "당신의 아이디어를 완벽한 음원으로 완성합니다.",
        description: "Cubase, Logic Pro, Ableton Live 등 글로벌 스탠다드 DAW를 활용하여 비트메이킹, 사운드 디자인, 믹싱/마스터링까지 프로듀싱의 전 과정을 마스터합니다.",
        tags: ["입시반", "전문반", "입문반"],
        image: "/images/academy/vinyl.jpg",
        features: [
            "장르별 (Hip-hop, EDM, R&B, Pop) 비트메이킹 및 사운드 분석",
            "신디사이저 및 가상악기(VSTi)를 활용한 딥 다이브 사운드 디자인",
            "현업 프로듀서의 실전 믹싱 & 마스터링 노하우 전수",
            "입시생 및 프로 지망생을 위한 개인 포트폴리오 앨범 제작 지원",
        ],
        instructors: [
            { name: "박미디", role: "Production Lead", image: "/images/instructors/bass_1.png", bio: "현직 작곡가 / 주요 기획사 프로듀서" },
            { name: "최작곡", role: "Composer", image: "/images/instructors/dance_1.png", bio: "한예종 작곡과 / 드라마 OST 참여" },
        ]
    },
    kpop: {
        title: "K-POP (Dance & Vocal)",
        subtitle: "대형 기획사가 원하는 차세대 스타의 탄생.",
        description: "기획사 오디션에 최적화된 올인원 트레이닝 시스템입니다.",
        tags: ["오디션 전문반", "초/중등반"],
        image: "/images/instructors/dance_1.png",
        features: [
            "최신 K-POP 트렌드에 맞춘 보컬 및 퍼포먼스 집중 훈련",
            "대형 기획사 (SM, JYP, YG, HYBE 등) 비공개 내방 오디션 매월 진행",
            "실전 카메라 테스트 및 무대 매너, 인터뷰 코칭",
            "개인별 장단점 분석을 통한 맞춤형 오디션 곡 및 안무 선정",
        ],
        instructors: [
            { name: "권리향 T", role: "Performance Director", image: "/images/instructors/dance_1.png", bio: "백제예술대학교 실용댄스전공 / 다수 안무가 활동" },
            { name: "정퍼포", role: "Dance Trainer", image: "/images/instructors/bass_1.png", bio: "유명 아이돌 안무 팀 소속 / 오디션 대비 전문" },
        ]
    },
    instrument: {
        title: "Instrument (Guitar/Piano/Drum)",
        subtitle: "기본기부터 하이엔드 테크닉까지, 악기와 하나 되는 시간.",
        description: "기초부터 심화까지, 개인별 맞춤형 실기 교육을 제공합니다.",
        tags: ["입시반", "취미반", "전문반"],
        image: "/images/academy/guitar.jpg",
        features: [
            "철저한 기초 연습(스케일, 리듬, 화성학)을 통한 탄탄한 뼈대 구축",
            "다양한 장르(Jazz, Blues, Funk, Rock)의 잼(Jam) 실습 및 즉흥 연주 훈련",
            "다른 파트 수강생들과의 앙상블(합주) 수업을 통한 밴드 사운드 이해",
            "입시생을 위한 학교별 실기 고사 트렌드 분석 및 모의고사 진행",
        ],
        instructors: [
            { name: "백인철 T", role: "Bass Head", image: "/images/instructors/bass_1.png", bio: "서울예술대학 베이스 전공 / Berklee College of Music 졸업" },
            { name: "황건반", role: "Piano Lead", image: "/images/instructors/dance_1.png", bio: "동아방송예술대 재즈피아노 / 세션 연주자" },
        ]
    },
};

export function generateStaticParams() {
    return [
        { subjectId: "vocal" },
        { subjectId: "midi" },
        { subjectId: "kpop" },
        { subjectId: "instrument" },
    ];
}

export default async function CurriculumDetailPage({
    params,
}: {
    params: Promise<{ subjectId: string }>;
}) {
    const subjectId = (await params).subjectId;
    const data = curriculumData[subjectId];

    if (!data) return notFound();

    return (
        <div className="bg-brand-dark rounded-2xl shadow-sm border border-white/10 overflow-hidden">
            {/* Top Section */}
            <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex flex-wrap gap-2 mb-6">
                        {data.tags.map((tag: string, idx: number) => (
                            <span key={idx} className="px-3 py-1 bg-brand-accent/10 text-brand-accent text-xs font-semibold rounded-full border border-brand-accent/20">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                        {data.title}
                    </h2>
                    <p className="text-xl text-brand-accent font-medium mb-6">
                        {data.subtitle}
                    </p>
                    <p className="text-gray-300 leading-relaxed max-w-lg mb-8">
                        {data.description}
                    </p>

                    <div className="mt-auto">
                        <button className="bg-white text-brand-dark px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all shadow-md">
                            상담 예약하기
                        </button>
                    </div>
                </div>

                <div className="relative h-[300px] md:h-auto border-l border-gray-100">
                    <Image
                        src={data.image}
                        alt={data.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>
            </div>

            {/* Middle Section: Characteristics */}
            <div className="bg-gray-50 p-8 md:p-12 border-t border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center tracking-tight">커리큘럼 특징</h3>
                <div className="grid md:grid-cols-2 gap-y-6 gap-x-12 max-w-4xl mx-auto">
                    {data.features.map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-start">
                            <CheckCircle2 className="w-5 h-5 text-brand-red flex-shrink-0 mr-3 mt-1" />
                            <span className="text-gray-700 font-medium leading-relaxed">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Section: Instructors */}
            <div className="p-8 md:p-12 border-t border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-10 text-center tracking-tight">대표 강사진</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {data.instructors.map((inst: Instructor, idx: number) => (
                        <div key={idx} className="flex flex-col md:flex-row gap-6 p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                            <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden relative border-2 border-gray-50 group-hover:border-brand-red/30 transition-colors">
                                {inst.image ? (
                                    <Image src={inst.image} alt={inst.name} fill className="object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                        <User size={40} />
                                    </div>
                                )}
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">{inst.name}</h4>
                                <p className="text-sm font-bold text-brand-red mb-3 uppercase tracking-wider">{inst.role}</p>
                                <p className="text-sm text-gray-500 leading-relaxed">{inst.bio || inst.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
