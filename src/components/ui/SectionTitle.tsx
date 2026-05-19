import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={cn("text-center mb-12", className)}>
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{title}</h2>
      {subtitle && <p className="text-gray-400 text-base max-w-xl mx-auto">{subtitle}</p>}
      <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-indigo-500" />
    </div>
  );
}
