import Link from "next/link";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface CTAButtonProps {
  href?: string;
  label: string;
  variant?: "primary" | "outline" | "link";
  theme?: "dark" | "light";
  className?: string;
}

export function CTAButton({
  href = "#",
  label,
  variant = "link",
  theme = "dark",
  className,
}: CTAButtonProps) {
  const isDark = theme === "dark";

  const baseClasses =
    "inline-flex items-center gap-1 rounded-full font-medium transition-all duration-200 text-sm";

  const variantClasses = {
    primary: cn(
      "px-6 py-2.5",
      isDark
        ? "bg-brand-white text-brand-dark hover:bg-brand-white/90"
        : "bg-brand-dark text-brand-white hover:bg-brand-dark/90"
    ),
    outline: cn(
      "px-6 py-2.5 border",
      isDark
        ? "border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-brand-white"
        : "border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-brand-white"
    ),
    link: cn(
      isDark ? "text-brand-blue hover:text-brand-blue-hover" : "text-brand-blue hover:text-brand-blue-hover"
    ),
  };

  return (
    <Link href={href} className={cn(baseClasses, variantClasses[variant], className)}>
      {label}
      {variant === "link" && <ChevronRight className="h-4 w-4" />}
    </Link>
  );
}
