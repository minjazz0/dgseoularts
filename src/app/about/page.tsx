import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { CheckCircle2, History, Target, Lightbulb } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="pt-24 pb-20 bg-brand-dark">
            <div className="container mx-auto px-6">
                <SectionHeading
                    title="음악으로 표현하고 실력으로 증명합니다"
                    subtitle="ABOUT US"
                    description="서울예술음악학원은 단순한 테크닉 전수를 넘어, 개개인의 예술적 가능성을 발견하고 현실의 성과로 연결하는 국내 최고 수준의 음악 교육 기관입니다."
                    light
                />

                {/* Vision & Mission */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {[
                        {
                            title: "Our Philosophy",
                            desc: "기본기의 완벽함이 변하지 않는 실력을 만듭니다.",
                            icon: History,
                            color: "bg-blue-900/40 text-blue-400"
                        },
                        {
                            title: "Our Mission",
                            desc: "입시를 넘어 아티스트로서의 자생력을 키웁니다.",
                            icon: Target,
                            color: "bg-brand-accent/20 text-brand-accent"
                        },
                        {
                            title: "Our Vision",
                            desc: "서울예대 누적 합격생 NO.1의 자부심을 지켜갑니다.",
                            icon: Lightbulb,
                            color: "bg-amber-900/40 text-amber-400"
                        }
                    ].map((item, i) => (
                        <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 shadow-sm hover:border-white/20 transition-all">
                            <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-6`}>
                                <item.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Content Section 1: Director's Message */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10">
                        <Image
                            src="/images/academy/lobby_1.jpg"
                            alt="Academy Lobby"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-6 tracking-tight">
                            &quot;결과가 증명하는<br /> 정통 실용음악 교육의 힘&quot;
                        </h2>
                        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                            <p>
                                반갑습니다. 서울예술음악학원은 지난 수년간 수많은 합격생을 배출하며 대구, 부산, 포항을 대표하는 실용음악 교육의 메카로 자리잡았습니다.
                            </p>
                            <p>
                                우리의 교육은 단순히 학교를 보내는 것에 그치지 않습니다. 급변하는 음악 산업에서 자신만의 색깔을 가지고 살아남을 수 있는 &apos;진짜 뮤지션&apos;을 기르는 것이 우리의 최종 목표입니다.
                            </p>
                            <p className="font-bold text-brand-accent">
                                서울예술음악학원 원장 일동
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content Section 2: Facility */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-row-reverse">
                    <div className="order-2 lg:order-1">
                        <h2 className="text-3xl font-bold text-white mb-6 tracking-tight">
                            최상의 교육을 위한<br /> 압도적인 인프라
                        </h2>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            학습 능률을 극대화하는 쾌적한 환경과 하이엔드 장비는 학생들에게 영감을 주고, 연습에 더 깊이 몰입하게 합니다.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                "지점별 50여개의 개별 연습실",
                                "전문 레코딩 부스 및 컨트롤룸",
                                "최신 사양 미디/워크스테이션",
                                "학생 전용 휴게 라운지"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-brand-accent" size={20} />
                                    <span className="text-gray-200 font-medium">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
                        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10">
                            <Image src="/images/academy/room_1.jpg" alt="Practice Room" fill className="object-cover" />
                        </div>
                        <div className="relative aspect-square rounded-2xl overflow-hidden mt-8 border border-white/10">
                            <Image src="/images/academy/hallway_1.jpg" alt="Academy Hallway" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
