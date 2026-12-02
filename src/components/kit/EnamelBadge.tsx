import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type EnamelBadgeProps = {
  children: React.ReactNode;
  variant?: "pink" | "cream" | "dark";
  className?: string;
};

export const EnamelBadge: React.FC<EnamelBadgeProps> = ({
  children,
  variant = "pink",
  className,
}) => {
  const styles = {
    pink: "bg-[#ff2a85] text-white border-2 border-[#1c1819] shadow-[0_4px_12px_rgba(255,42,133,0.35),inset_0_1px_0_rgba(255,255,255,0.4)]",
    cream: "bg-[#f4efe4] text-[#1c1819] border-2 border-[#ff2a85] shadow-[0_4px_12px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.8)]",
    dark: "bg-[#161214] text-[#f4efe4] border-2 border-[#ff2a85] shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-[family-name:var(--font-heading)] text-xs uppercase tracking-widest leading-none font-bold select-none",
        styles[variant],
        className
      )}
    >
      <span className="size-2 rounded-full bg-current opacity-80 animate-pulse" />
      {children}
    </span>
  );
};

export default EnamelBadge;
