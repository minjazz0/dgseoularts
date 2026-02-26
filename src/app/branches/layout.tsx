"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const branches = [
    { id: "daegu", name: "대구본원" },
    { id: "busan", name: "부산점" },
    { id: "pohang", name: "포항점" },
];

export default function BranchesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const currentBranch = pathname.split("/").pop();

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
                <h1 className="text-4xl md:text-5xl font-bold mb-4 relative z-10">캠퍼스 안내</h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg relative z-10">
                    서울예술음악학원만의 체계적인 시스템과 압도적인 결과를
                    가장 가까운 캠퍼스에서 만나보세요.
                </p>
            </div>

            <div className="container mx-auto px-4 md:px-6 -mt-8 relative z-20">
                {/* Tab Navigation */}
                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 flex p-2 mb-10 max-w-3xl mx-auto overflow-x-auto relative">
                    {branches.map((branch) => {
                        const isActive = currentBranch === branch.id;
                        return (
                            <Link
                                key={branch.id}
                                href={`/branches/${branch.id}`}
                                className={cn(
                                    "flex-1 text-center py-3 px-4 font-semibold text-lg transition-colors relative whitespace-nowrap",
                                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="branch-tab-indicator"
                                        className="absolute inset-0 bg-brand-accent/20 rounded-lg -z-10 border border-brand-accent/50"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                {branch.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Dynamic Branch Content */}
                <motion.div
                    key={currentBranch}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {children}
                </motion.div>
            </div>
        </div>
    );
}
