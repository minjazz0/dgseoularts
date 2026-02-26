import Image from "next/image";
import { notFound } from "next/navigation";

// Placeholder data for each branch to simulate DB/CMS driven content
interface BranchData {
    name: string;
    subtitle: string;
    address: string;
    phone: string;
    features: string[];
    heroPhoto: string;
    gallery: string[];
}
const branchData: Record<string, BranchData> = {
    daegu: {
        name: "대구본원",
        subtitle: "대구/경북 실용음악의 중심, 압도적인 인프라",
        address: "대구광역시 중구 동성로 1길 22, 3층",
        phone: "053-000-0000",
        features: [
            "국내 최고 수준의 프리미엄 레코딩 스튜디오 보유",
            "50여 개의 개인 연습실 (24시간 개방)",
            "서울 소재 명문대 합격률 1위 본점 노하우",
        ],
        // Picking a random image that we copied from legacy assets as the main hero photo
        heroPhoto: "/images/legacy/108_091ad0d362133.jpg",
        gallery: [
            "/images/legacy/122_628142809_18452108047098819_6255653157862084265_n.jpg",
            "/images/legacy/110_324aef60ae82c.jpg",
            "/images/legacy/109_ba79647eca48b.jpg",
        ],
    },
    busan: {
        name: "부산점",
        subtitle: "트렌드를 선도하는 K-POP 및 보컬 특화 캠퍼스",
        address: "부산광역시 부산진구 서면로데오거리 34, 4층",
        phone: "051-000-0000",
        features: [
            "초대형 댄스 플로어 및 안무 연습실 완비",
            "현직 대형 기획사 트레이너 정기 특강 진행",
            "부산 지역 오디션 전용반 별도 운영",
        ],
        heroPhoto: "/images/legacy/123_627626505_18451810285098819_7790931336651181601_n.jpg",
        gallery: [
            "/images/legacy/128_623520167_18450185218098819_8465827679803476493_n.jpg",
            "/images/legacy/129_623061132_18450013429098819_7925334651954161278_n.jpg",
            "/images/legacy/133_610954556_18447177916098819_4450870617095258741_n.jpg",
        ],
    },
    pohang: {
        name: "포항점",
        subtitle: "쾌적한 환경에서 기초부터 입시까지 체계적인 지도",
        address: "포항시 북구 포스코대로 112, 2층",
        phone: "054-000-0000",
        features: [
            "체계적인 1:1 전담 마크제 및 정기 월말 평가",
            "방음 시설이 완벽한 기악/보컬전용 랩실",
            "서울 본원과 동일한 교육 커리큘럼 제공",
        ],
        heroPhoto: "/images/legacy/132_611144386_18447268510098819_4669129880937010156_n.jpg",
        gallery: [
            "/images/legacy/134_612775374_18447177841098819_5107151218357253076_n.jpg",
            "/images/legacy/135_611259085_18447177787098819_8410742066648485034_n.jpg",
            "/images/legacy/136_612066252_18447177745098819_8457167745420181685_n.jpg",
        ],
    },
};

export function generateStaticParams() {
    return [{ branchId: "daegu" }, { branchId: "busan" }, { branchId: "pohang" }];
}

export default async function BranchDetailPage({
    params,
}: {
    params: Promise<{ branchId: string }>;
}) {
    const branchId = (await params).branchId;
    const data = branchData[branchId];

    if (!data) return notFound();

    return (
        <div className="space-y-16">
            {/* Branch Intro Section */}
            <section className="bg-brand-dark/50 backdrop-blur-sm rounded-2xl shadow-sm border border-white/10 overflow-hidden">
                <div className="grid md:grid-cols-2">
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                        <h2 className="text-3xl font-bold text-white mb-2">
                            {data.name}
                        </h2>
                        <p className="text-xl text-brand-accent mb-8">{data.subtitle}</p>

                        <ul className="space-y-4 mb-8">
                            {data.features.map((feature: string, idx: number) => (
                                <li key={idx} className="flex items-start">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 mr-3 flex-shrink-0 shadow-[0_0_8px_rgba(255,59,48,0.5)]" />
                                    <span className="text-gray-200 leading-relaxed">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-auto pt-8 border-t border-white/10">
                            <div className="flex flex-col space-y-2">
                                <span className="text-gray-400">📍 {data.address}</span>
                                <span className="text-gray-400">📞 {data.phone}</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[400px] md:h-auto overflow-hidden bg-gray-100">
                        {/* Fallback to gray background if image fails to load or empty */}
                        {data.heroPhoto && (
                            <Image
                                src={data.heroPhoto}
                                alt={`${data.name} 전경`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        )}
                    </div>
                </div>
            </section>

            {/* Facility Gallery */}
            <section>
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                    캠퍼스 시설
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {data.gallery.map((photoUrl: string, idx: number) => (
                        <div
                            key={idx}
                            className="relative aspect-video rounded-xl overflow-hidden bg-brand-navy shadow-sm border border-white/10 group"
                        >
                            <Image
                                src={photoUrl}
                                alt={`${data.name} 시설 ${idx + 1}`}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="pb-10">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                    오시는 길
                </h3>
                <div className="w-full h-[400px] bg-brand-navy rounded-xl flex items-center justify-center shadow-inner border border-white/5">
                    <p className="text-brand-accent/50 font-medium tracking-wide">지도 API 적용 예정 구역</p>
                </div>
            </section>
        </div>
    );
}
