import { Calendar, User } from "lucide-react";

// Placeholder data for news/notices
const newsItems = [
    {
        id: 1,
        category: "합격자",
        title: "2024학년도 서울예술대학교 실용음악과 최종 합격자 명단",
        date: "2024. 02. 15",
        author: "관리자",
        isImportant: true,
    },
    {
        id: 2,
        category: "오디션",
        title: "[대구본원] 하이브(HYBE) X DG Seoul Arts 내방 오디션 안내",
        date: "2024. 01. 20",
        author: "관리자",
        isImportant: true,
    },
    {
        id: 3,
        category: "공지사항",
        title: "설 연휴 (2/9~2/12) 각 지점 연습실 개방 시간 안내",
        date: "2024. 01. 10",
        author: "관리자",
        isImportant: false,
    },
    {
        id: 4,
        category: "인터뷰",
        title: "[동아방송대 합격생 인터뷰] '기본기에 충실했던 1년의 시간'",
        date: "2023. 12. 28",
        author: "관리자",
        isImportant: false,
    },
    {
        id: 5,
        category: "행사",
        title: "제 5회 서울예술음악학원 연합 콘서트 'The Stage' 성료 (사진/영상)",
        date: "2023. 11. 15",
        author: "관리자",
        isImportant: false,
    },
];

export default function NewsPage() {
    return (
        <div className="bg-brand-dark min-h-screen pb-20">
            {/* Hero Section */}
            <div className="bg-brand-dark text-white pt-24 pb-20 px-4 md:px-0 text-center relative border-b border-white/5">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">소식 및 합격자</h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                    가장 빠른 실용음악 입시/오디션 트렌드와 자랑스러운 합격생들의 생생한 이야기를 전해드립니다.
                </p>
            </div>

            <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-10">
                <div className="bg-brand-navy rounded-2xl shadow-xl border border-white/10 overflow-hidden max-w-5xl mx-auto">
                    {/* Tab/Filter Mockup (Visual only for now) */}
                    <div className="border-b border-white/10 p-4 md:px-8 flex gap-4 overflow-x-auto">
                        <button className="px-4 py-2 rounded-full bg-white text-brand-dark text-sm font-semibold whitespace-nowrap">전체 보기</button>
                        <button className="px-4 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 text-sm font-semibold whitespace-nowrap transition-colors">공지사항</button>
                        <button className="px-4 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 text-sm font-semibold whitespace-nowrap transition-colors">합격자 명단/인터뷰</button>
                        <button className="px-4 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 text-sm font-semibold whitespace-nowrap transition-colors">내방 오디션</button>
                    </div>

                    {/* List */}
                    <div className="divide-y divide-white/5">
                        {newsItems.map((item) => (
                            <div key={item.id} className={`p-6 md:p-8 hover:bg-white/5 transition-colors group cursor-pointer ${item.isImportant ? 'bg-brand-accent/5' : ''}`}>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className={`px-2.5 py-1 text-xs font-bold rounded ${item.category === '합격자' ? 'bg-brand-accent text-white' :
                                                item.isImportant ? 'bg-brand-accent/20 text-brand-accent' :
                                                    'bg-white/10 text-gray-300'
                                                }`}>
                                                {item.category}
                                            </span>
                                            {item.isImportant && <span className="text-brand-accent font-bold text-sm">중요안내</span>}
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-brand-accent transition-colors">
                                            {item.title}
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-6 text-sm text-gray-400 md:min-w-[200px] md:justify-end">
                                        <span className="flex items-center"><User className="w-4 h-4 mr-1.5" />{item.author}</span>
                                        <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" />{item.date}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination Mockup */}
                    <div className="p-8 flex justify-center border-t border-white/10">
                        <nav className="flex items-center gap-2">
                            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-gray-500 hover:bg-white/5 disabled:opacity-50" disabled>&lt;</button>
                            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand-accent text-white font-bold">1</button>
                            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 text-gray-400 hover:text-white hover:border-white/20 border border-transparent">2</button>
                            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 text-gray-400 hover:text-white hover:border-white/20 border border-transparent">3</button>
                            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-gray-400 hover:bg-white/5 hover:text-white">&gt;</button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
}
