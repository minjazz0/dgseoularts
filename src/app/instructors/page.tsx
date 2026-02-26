import Image from "next/image";
import { BadgeCheck, Mic, Guitar, AudioWaveform } from "lucide-react";

// Placeholder data for instructors
const instructors = [
    {
        id: "vocal-1",
        name: "김보컬",
        role: "보컬 수석 강사",
        category: "Vocal",
        icon: Mic,
        profileImage: "/images/legacy/109_ba79647eca48b.jpg", // Using placeholder image from legacy
        badges: ["서울예대 출신", "현직 프로듀서"],
        description: "10년 이상의 입시 지도 경력을 자랑하는 보컬 마스터입니다. 개개인의 음색을 찾아내어 장점을 극대화하는 맞춤형 트레이닝을 제공합니다.",
        achievements: [
            "서울예술대학교 실용음악과 보컬 전공 졸업",
            "Mnet '너의 목소리가 보여' 출연자 보컬 트레이닝",
            "다수 기획사 아이돌 연습생 전담 트레이너",
            "최근 3년 누적 서울예대 합격생 15명 배출"
        ]
    },
    {
        id: "midi-1",
        name: "이작곡",
        role: "미디/작곡 메인 마스터",
        category: "MIDI / Composition",
        icon: AudioWaveform,
        profileImage: "/images/legacy/110_324aef60ae82c.jpg", // Using placeholder
        badges: ["현역 작곡가", "빌보드 차트 인"],
        description: "현업에서 활동 중인 프로듀서로, 큐베이스와 로직을 기반으로 한 트렌디한 비트 메이킹과 편곡 기법을 전수합니다.",
        achievements: [
            "동아방송예술대학교 음향제작과 졸업",
            "아이돌 그룹 '스타더스트' 정규 2집 타이틀곡 작편곡",
            "CJ ENM 드라마 OST 총괄 음악 감독",
            "제 15회 한국대중음악상 최우수 R&B 앨범 노미네이트"
        ]
    },
    {
        id: "inst-1",
        name: "박기타",
        role: "기악 (기타/베이스) 수석",
        category: "Instrument",
        icon: Guitar,
        profileImage: "/images/legacy/122_628142809_18452108047098819_6255653157862084265_n.jpg", // Using placeholder
        badges: ["세션 연주자", "명문대 출신"],
        description: "재즈부터 록, 퓨전까지 폭넓은 장르를 아우르는 연주력과 티칭 노하우를 바탕으로 기초부터 입시/전문 연주자 과정까지 책임집니다.",
        achievements: [
            "호원대학교 실용음악과 기타 전공 수석 졸업",
            "KBS '유희열의 스케치북' 하우스 밴드 세션",
            "국내 최정상급 아티스트 전국 투어 콘서트 메인 기타리스트",
            "저서 '실전 스케일과 솔로잉의 정석' 출간"
        ]
    },
    {
        id: "vocal-2",
        name: "최음색",
        role: "K-POP 오디션 전담 강사",
        category: "Vocal / K-POP",
        icon: Mic,
        profileImage: "/images/legacy/134_612775374_18447177841098819_5107151218357253076_n.jpg", // Using placeholder
        badges: ["대형 기획사 트레이너"],
        description: "아이돌 오디션 및 데뷔조 특화 보컬 트레이닝 전문가입니다. 트렌디한 보컬 스타일과 퍼포먼스를 동시에 고려한 지도를 진행합니다.",
        achievements: [
            "전 SM, JYP 엔터테인먼트 신인 개발팀 보컬 트레이너",
            "현역 아이돌 30여 명 기초 보컬 디렉팅",
            "글로벌 오디션 프로그램 '스타 메이커' 전담 트레이너",
        ]
    }
];


export default function InstructorsPage() {
    return (
        <main className="bg-brand-dark min-h-screen pb-24 pt-24">
            <div className="container mx-auto px-4 md:px-6">

                {/* Hero / Intro section */}
                <div className="max-w-4xl mx-auto text-center mb-20 mt-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        결과를 만드는 <span className="text-brand-accent">최강의 마스터즈</span>
                    </h1>
                    <p className="text-xl text-gray-300 leading-relaxed">
                        최고의 자리에 오르기 위해서는 최고의 스승을 만나야 합니다.<br />
                        업계 최정상급 실력과 입시 노하우로 무장한 서울예술음악학원 강사진을 소개합니다.
                    </p>
                </div>

                {/* Grid of Instructors */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
                    {instructors.map((instructor) => (
                        <div
                            key={instructor.id}
                            className="bg-brand-navy rounded-3xl overflow-hidden border border-white/10 shadow-xl flex flex-col md:flex-row group hover:border-brand-accent/30 transition-all duration-300"
                        >
                            {/* Photo Side */}
                            <div className="relative md:w-2/5 aspect-[4/5] md:aspect-auto overflow-hidden bg-gray-900 border-b md:border-b-0 md:border-r border-white/10">
                                <Image
                                    src={instructor.profileImage}
                                    alt={`${instructor.name} 강사 프로필`}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                />
                                {/* Category overlay */}
                                <div className="absolute top-4 left-4 bg-brand-dark/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center shadow-lg">
                                    <instructor.icon className="w-4 h-4 text-brand-accent mr-2" />
                                    <span className="text-xs font-bold text-white uppercase tracking-wider">{instructor.category}</span>
                                </div>
                            </div>

                            {/* Info Side */}
                            <div className="p-8 md:p-10 md:w-3/5 flex flex-col justify-center">

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {instructor.badges.map((badge, idx) => (
                                        <div key={idx} className="flex items-center text-xs font-bold text-brand-accent bg-brand-accent/10 px-2.5 py-1 rounded-md border border-brand-accent/20">
                                            <BadgeCheck className="w-3.5 h-3.5 mr-1" />
                                            {badge}
                                        </div>
                                    ))}
                                </div>

                                <h2 className="text-3xl font-extrabold text-white mb-1 flex items-baseline gap-3">
                                    {instructor.name} <span className="text-base font-medium text-gray-400">{instructor.role}</span>
                                </h2>

                                <p className="text-gray-300 leading-relaxed mb-6 italic text-sm md:text-base border-l-2 border-brand-accent/50 pl-4 py-1">
                                    &quot;{instructor.description}&quot;
                                </p>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">Major Achievements</h3>
                                    <ul className="space-y-2">
                                        {instructor.achievements.map((ach, idx) => (
                                            <li key={idx} className="flex items-start text-sm">
                                                <div className="w-1.5 h-1.5 rounded-full bg-white/30 mt-1.5 mr-3 flex-shrink-0" />
                                                <span className="text-gray-400">{ach}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </main>
    );
}
