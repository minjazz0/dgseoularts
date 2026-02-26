import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-brand-dark text-gray-300 py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">

                    {/* Brand Info */}
                    <div className="md:col-span-1">
                        <h3 className="text-xl font-bold text-white mb-4">서울예술음악학원</h3>
                        <p className="text-sm text-gray-400 mb-6 max-w-sm">
                            과정이 증명하는 결과, 수많은 합격생들이 선택한 No.1 실용음악아카데미입니다.
                        </p>
                        <div className="flex gap-4">
                            {/* Optional Social Links */}
                            <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                            </a>
                            <a href="#" className="hover:text-white transition-colors" aria-label="YouTube">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Branch Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 border-b border-gray-700 pb-2">캠퍼스 안내</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/branches/daegu" className="hover:text-white transition-colors">
                                    <span className="block font-medium">대구본원</span>
                                    <span className="text-gray-500 text-xs">대구광역시 중구 동성로 1길 22</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/branches/busan" className="hover:text-white transition-colors">
                                    <span className="block font-medium">부산점</span>
                                    <span className="text-gray-500 text-xs">부산광역시 서면 로데오거리 34</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/branches/pohang" className="hover:text-white transition-colors">
                                    <span className="block font-medium">포항점</span>
                                    <span className="text-gray-500 text-xs">포항시 북구 포스코대로 112</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 border-b border-gray-700 pb-2">바로가기</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-white transition-colors">학원 소개</Link></li>
                            <li><Link href="/curriculum" className="hover:text-white transition-colors">교육 과정 (보컬/미디 등)</Link></li>
                            <li><Link href="/news" className="hover:text-white transition-colors">합격자 명단 및 소식</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">상담 예약 및 문의</Link></li>
                        </ul>
                    </div>

                    {/* Contact & Hours */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 border-b border-gray-700 pb-2">고객 센터</h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex flex-col">
                                <span className="text-gray-500 text-xs">대표 전화</span>
                                <a href="tel:1588-0000" className="text-lg font-bold text-white hover:text-brand-accent">1588-0000</a>
                            </li>
                            <li className="flex flex-col mt-2">
                                <span className="text-gray-500 text-xs">운영 시간</span>
                                <span>평일: 13:00 - 22:00</span>
                                <span>주말: 11:00 - 18:00</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} DG Seoul Arts Academy. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-gray-300">개인정보처리방침</Link>
                        <Link href="/terms" className="hover:text-gray-300">이용약관</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
