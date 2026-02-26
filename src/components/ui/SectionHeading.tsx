import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    description?: string;
    align?: "left" | "center" | "right";
    light?: boolean;
}

export default function SectionHeading({
    title,
    subtitle,
    description,
    align = "center",
    light = false,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                "max-w-3xl mb-12",
                align === "center" && "mx-auto text-center",
                align === "right" && "ml-auto text-right"
            )}
        >
            {subtitle && (
                <span className="text-brand-red font-bold tracking-widest text-sm mb-3 block uppercase">
                    {subtitle}
                </span>
            )}
            <h2
                className={cn(
                    "text-3xl md:text-4xl font-bold mb-4 tracking-tight",
                    light ? "text-brand-dark" : "text-white"
                )}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        "text-lg leading-relaxed",
                        light ? "text-gray-600" : "text-gray-300"
                    )}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
