import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "1.5rem",
            screens: {
                "2xl": "1200px", // Limit max width for readability
            },
        },
        extend: {
            colors: {
                brand: {
                    dark: "#0F172A", // Midnight Blue
                    light: "#F8FAFC", // Off-white/Cream
                    primary: "#1E293B",
                    secondary: "#475569",
                    accent: "#D4AF37", // Optional subtle gold for 'premium' feel
                },
            },
            fontFamily: {
                sans: ['var(--font-pretendard)', 'var(--font-inter)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
