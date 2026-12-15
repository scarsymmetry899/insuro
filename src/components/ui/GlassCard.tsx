import React from "react";

interface CardProps {
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function GlassCard({ dark = false, className = "", children, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`${dark ? "glass-dark text-white" : "glass-light text-ink"} p-4 ${
        onClick ? "cursor-pointer transition-transform active:scale-[0.99]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function HeroCard({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`hero-card p-[18px] ${className}`}>{children}</div>;
}
