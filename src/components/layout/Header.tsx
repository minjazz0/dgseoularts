"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navigation = [
    { name: "학원 소개", href: "/about" },
    { name: "교육 과정", href: "/curriculum" },
    { name: "강사진 소개", href: "/instructors" },
    { name: "지점 안내", href: "/branches" },
    { name: "소식 및 합격자", href: "/news" },
    { name: "상담 예약", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isHomePage = pathname === "/";
    const headerEffect = isScrolled || !isHomePage;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                headerEffect
                    ? "bg-brand-dark/95 backdrop-blur-md py-3 shadow-sm border-b border-white/10"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-40 h-10 md:w-48 md:h-12 overflow-hidden">
                        <Image
                            src={headerEffect ? "/images/logo/logo_red.png" : "/images/logo/logo_custom.png"}
                            alt="서울예술음악학원"
                            fill
                            className="object-contain transition-all duration-300"
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-brand-accent",
                                pathname.startsWith(item.href) && item.href !== "/"
                                    ? "text-brand-accent"
                                    : "text-white/90"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className={cn(
                        "md:hidden p-2 rounded-lg transition-colors",
                        headerEffect ? "text-gray-900" : "text-white"
                    )}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-2xl overflow-hidden animate-in slide-in-from-top duration-300">
                    <div className="flex flex-col p-6 gap-4">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "text-lg font-medium",
                                    pathname.startsWith(item.href) && item.href !== "/" ? "text-brand-accent" : "text-gray-200"
                                )}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
