"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const subjects = [
    { id: "vocal", name: "보컬/싱어송라이터" },
    { id: "midi", name: "미디/작곡" },
    { id: "kpop", name: "K-POP/오디션" },
    { id: "instrument", name: "기악 (기타/베이스/드럼/재즈피아노)" },
];

export default function CurriculumLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const currentSubject = pathname.split("/").pop();

    return (
        <div className="min-h-screen bg-brand-dark pb-20">
            {/* Header Banner */}
            <div className="bg-brand-dark text-white pt-24 pb-16 px-4 md:px-0 text-center relative overflow-hidden">
                {/* Subtle background decoration */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                    <svg className="absolute -top-24 -right-24 w-96 h-96 text-brand-accent" fill="currentColor" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-4 relative z-10">교육 과정</h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg relative z-10">
                    기초부터 프로 데뷔까지, 각 분야 최고의 강사진이 이끄는 섬세하고 완벽한 커리큘럼.
                </p>
            </div>

            <div className="container mx-auto px-4 md:px-6 -mt-8 relative z-20">
                {/* Scrollable Tab Navigation */}
                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 flex p-2 mb-10 max-w-4xl mx-auto overflow-x-auto hide-scrollbar">
                    {subjects.map((subject) => {
                        const isActive = currentSubject === subject.id;
                        return (
                            <Link
                                key={subject.id}
                                href={`/curriculum/${subject.id}`}
                                className={cn(
                                    "flex-shrink-0 text-center py-3 px-6 font-semibold text-sm md:text-base transition-colors relative whitespace-nowrap",
                                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="curriculum-tab-indicator"
                                        className="absolute inset-0 bg-brand-accent/20 rounded-lg -z-10 border border-brand-accent/50"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                {subject.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Dynamic Subject Content */}
                <motion.div
                    key={currentSubject}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {children}
                </motion.div>
            </div>
        </div>
    );
}
