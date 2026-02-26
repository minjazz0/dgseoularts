"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Star, Users, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/academy/guitar.jpg"
            alt="Academy Atmosphere"
            fill
            className="object-cover opacity-40 scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-brand-red/20 text-brand-red text-sm font-semibold mb-6 border border-brand-red/30">
              DG Seoul Arts Academy
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight break-keep">
              과정이 증명하는 결과,<br />
              <span className="text-brand-red">서울예술음악학원</span>
            </h1>
            <p className="text-lg md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed break-keep">
              서울예대 누적 합격생 NO.1 실적의 차이.<br className="hidden md:block" />
              당신의 꿈을 현실로 만드는 프리미엄 음악 교육을 경험하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-brand-red text-white rounded-xl font-bold text-lg hover:bg-brand-red/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-brand-red/20"
              >
                상담 예약하기
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/curriculum"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
              >
                커리큘럼 보기
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-0 right-0 z-10 hidden md:block">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-4 gap-8 bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl">
              {[
                { label: "누적 합격자", value: "2,500+", icon: Users },
                { label: "서울예대 합격", value: "850+", icon: CheckCircle2 },
                { label: "전담 강사진", value: "50+", icon: Star },
                { label: "운영 지점", value: "3", icon: MapPin },
              ].map((stat, i) => (stat && (
                <div key={i} className="text-center text-white">
                  <stat.icon className="mx-auto mb-2 text-brand-red" size={24} />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              )))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof (Results) */}
      <section className="py-24 bg-brand-dark overflow-hidden border-t border-white/5">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="합격으로 증명된 압도적 실력"
            subtitle="RESULTS"
            description="전국 주요 실용음악 대학 및 기획사 오디션 합격자를 매년 배출하고 있습니다."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              >
                <Image
                  src={`/images/academy/result_${i}.jpg`}
                  alt={`Pass Result ${i}`}
                  fill
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academy Mood / Atmosphere */}
      <section className="py-24 bg-brand-navy">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                title="최상의 몰입을 위한 공간"
                subtitle="FACILITIES"
                align="left"
                light
              />
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                서울예술음악학원은 학생들이 자신의 음악에만 온전히 집중할 수 있도록 최고 수준의 장비와 쾌적한 연습 공간을 제공합니다.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "전문 프로듀싱이 가능한 레코딩 스튜디오",
                  "각 파트별 최적화된 개별 연습실 50여 개",
                  "최신형 악기 및 하이엔드 오디오 시스템 완비",
                  "학생들의 소통과 휴식을 위한 라운지"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-200">
                    <CheckCircle2 className="text-brand-accent shrink-0" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="inline-flex items-center gap-2 text-brand-accent font-bold hover:text-white transition-colors">
                학원 시설 더 보기 <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5">
                  <Image src="/images/academy/microphone.jpg" alt="Recording room" fill className="object-cover" />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/5">
                  <Image src="/images/academy/vinyl.jpg" alt="Aesthetic" fill className="object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/5">
                  <Image src="/images/academy/guitar.jpg" alt="Practice room" fill className="object-cover" />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-brand-dark border border-white/5">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    Coming Soon
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Gateway */}
      <section className="py-24 bg-brand-dark text-white border-t border-white/5">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="당신과 가장 가까운 서울예술음악학원"
            subtitle="BRANCHES"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              { name: "대구 본점", location: "대구광역시 수성구", href: "/branches" },
              { name: "부산점", location: "부산광역시 해운대구", href: "/branches" },
              { name: "포항점", location: "포항시 북구", href: "/branches" },
            ].map((branch, i) => (
              <Link
                key={i}
                href={branch.href}
                className="group relative p-8 rounded-2xl border border-white/10 hover:border-brand-accent/50 bg-white/5 hover:bg-white/10 transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                  <MapPin size={40} className="text-brand-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{branch.name}</h3>
                <p className="text-white/60 mb-6">{branch.location}</p>
                <div className="flex items-center gap-2 text-brand-accent font-semibold">
                  지점 상세 보기 <ArrowRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
