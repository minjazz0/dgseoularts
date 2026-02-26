"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call for form submission
        setTimeout(() => {
            setIsSubmitted(true);
        }, 500);
    };

    return (
        <div className="bg-brand-dark min-h-screen pb-20">
            {/* Hero Section */}
            <div className="bg-brand-dark text-white pt-24 pb-20 px-4 md:px-0 text-center relative overflow-hidden border-b border-white/5">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">상담 예약</h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                    간단한 정보와 희망 지점을 남겨주시면, 전문 상담사가 빠르게 연락드리겠습니다.
                </p>
            </div>

            <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-10 max-w-6xl">
                <div className="grid lg:grid-cols-5 gap-8">

                    {/* Reservation Form Form */}
                    <div className="lg:col-span-3 bg-brand-navy rounded-2xl shadow-xl border border-white/10 p-8 md:p-10">
                        {isSubmitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-16">
                                <CheckCircle2 className="w-20 h-20 text-green-400 mb-6" />
                                <h3 className="text-2xl font-bold text-white mb-4">상담 예약이 접수되었습니다.</h3>
                                <p className="text-gray-300 mb-8 max-w-md">
                                    남겨주신 연락처로 1~2 영업일 이내에 희망 지점의 담당자가 직접 전화를 드려 자세한 상담을 도와드릴 예정입니다.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors border border-white/10"
                                >
                                    새로운 예약 작성하기
                                </button>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold text-white mb-8 pb-4 border-b border-white/10">빠른 온라인 예약</h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-sm font-semibold text-gray-300">이름 (학생 본인) <span className="text-brand-accent">*</span></label>
                                            <input required type="text" id="name" className="w-full px-4 py-3 bg-brand-dark/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-brand-dark text-white placeholder-gray-500 transition-colors" placeholder="홍길동" />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="phone" className="text-sm font-semibold text-gray-300">연락처 <span className="text-brand-accent">*</span></label>
                                            <input required type="tel" id="phone" className="w-full px-4 py-3 bg-brand-dark/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-brand-dark text-white placeholder-gray-500 transition-colors" placeholder="010-0000-0000" />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="branch" className="text-sm font-semibold text-gray-300">상담 희망 지점 <span className="text-brand-accent">*</span></label>
                                            <select required id="branch" className="w-full px-4 py-3 bg-brand-dark/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-brand-dark text-white transition-colors">
                                                <option value="" className="text-gray-500">지점을 선택해주세요</option>
                                                <option value="daegu">대구본원</option>
                                                <option value="busan">부산점</option>
                                                <option value="pohang">포항점</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="course" className="text-sm font-semibold text-gray-300">관심 교육 과정</label>
                                            <select id="course" className="w-full px-4 py-3 bg-brand-dark/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-brand-dark text-white transition-colors">
                                                <option value="" className="text-gray-500">과정을 선택해주세요</option>
                                                <option value="vocal_univ">실용음악 (보컬) 입시반</option>
                                                <option value="midi">미디/작곡 전문반</option>
                                                <option value="kpop">K-POP 기획사 오디션반</option>
                                                <option value="instrument">기악 (기타/베이스/드럼/키보드)</option>
                                                <option value="hobby">성인/직장인 취미반</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-semibold text-gray-300">기타 문의사항 (선택)</label>
                                        <textarea id="message" rows={4} className="w-full px-4 py-3 bg-brand-dark/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-brand-dark text-white placeholder-gray-500 transition-colors resize-none" placeholder="궁금하신 점이나 현재 실력, 목표 학교 등을 자유롭게 남겨주시면 더욱 정확한 상담이 가능합니다."></textarea>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <input required type="checkbox" id="privacy" className="w-4 h-4 text-brand-dark bg-white border-gray-300 rounded focus:ring-brand-accent" />
                                        <label htmlFor="privacy" className="text-sm text-gray-400">개인정보 수집 및 이용에 동의합니다. <span className="text-brand-accent">*</span></label>
                                    </div>

                                    <button type="submit" className="w-full py-4 bg-white hover:bg-gray-200 text-brand-dark font-bold rounded-lg transition-colors shadow-md">
                                        상담 예약 신청하기
                                    </button>
                                </form>
                            </>
                        )}
                    </div>

                    {/* Contact Information & Branches Fast Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-brand-navy rounded-2xl shadow-xl border border-white/10 p-8 h-full flex flex-col">
                            <h3 className="text-xl font-bold text-white mb-6">오프라인 방문 및 직통 전화</h3>

                            <div className="space-y-8 flex-grow">
                                {/* CS Info */}
                                <div>
                                    <div className="flex items-center text-sm font-semibold text-brand-accent mb-2">
                                        <Phone className="w-4 h-4 mr-2" /> 통합 고객센터
                                    </div>
                                    <div className="text-3xl font-extrabold text-white mb-1">1588-0000</div>
                                    <p className="text-sm text-gray-400 mb-2">월~금 13:00 - 22:00 / 토 11:00 - 18:00</p>
                                    <div className="flex items-center text-sm">
                                        <Mail className="w-4 h-4 mr-2 text-gray-500" />
                                        <span className="text-gray-300">contact@dgseoularts.com</span>
                                    </div>
                                </div>

                                <hr className="border-white/10" />

                                {/* Quick Addresses */}
                                <div className="space-y-5">
                                    <h4 className="font-bold text-white">캠퍼스별 직통 번호 및 주소</h4>

                                    <div className="group">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-semibold text-gray-200">대구본원</span>
                                            <span className="text-sm text-brand-accent font-medium">053-123-4567</span>
                                        </div>
                                        <div className="flex items-start text-sm text-gray-400">
                                            <MapPin className="w-4 h-4 mr-1.5 mt-0.5 flex-shrink-0" />
                                            <span>대구광역시 중구 동성로 1길 22, 3층</span>
                                        </div>
                                    </div>

                                    <div className="group">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-semibold text-gray-200">부산점</span>
                                            <span className="text-sm text-brand-accent font-medium">051-123-4567</span>
                                        </div>
                                        <div className="flex items-start text-sm text-gray-400">
                                            <MapPin className="w-4 h-4 mr-1.5 mt-0.5 flex-shrink-0" />
                                            <span>부산광역시 부산진구 서면로데오거리 34, 4층</span>
                                        </div>
                                    </div>

                                    <div className="group">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-semibold text-gray-200">포항점</span>
                                            <span className="text-sm text-brand-accent font-medium">054-123-4567</span>
                                        </div>
                                        <div className="flex items-start text-sm text-gray-400">
                                            <MapPin className="w-4 h-4 mr-1.5 mt-0.5 flex-shrink-0" />
                                            <span>포항시 북구 포스코대로 112, 2층</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 p-4 bg-white/5 rounded-xl text-center text-sm text-gray-400 border border-white/5">
                                각 지점의 오시는 길 상세 정보 및 갤러리는<br />
                                상단 <strong className="text-white">&apos;지점 안내&apos;</strong> 메뉴에서 확인하실 수 있습니다.
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
