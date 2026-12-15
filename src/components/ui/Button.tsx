import React from "react";

type ButtonVariant = "pri" | "aqua" | "sec" | "dsec";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  pri: "btn-pri",
  aqua: "btn-aqua",
  sec: "btn-sec-light",
  dsec: "btn-sec-dark",
};

export function Button({
  variant = "pri",
  fullWidth = true,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`h-[54px] rounded-[18px] px-5 inline-flex items-center justify-center gap-[9px] font-extrabold text-[15.5px] tracking-[-0.01em] relative overflow-hidden transition-transform active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${
        fullWidth ? "w-full" : ""
      } ${VARIANT_CLASS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dark?: boolean;
  children: React.ReactNode;
}

export function IconButton({
  dark = false,
  className = "",
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={`w-10 h-10 rounded-[14px] flex items-center justify-center shrink-0 transition-transform active:scale-95 cursor-pointer ${
        dark
          ? "bg-white/[0.08] border border-white/[0.14] text-white"
          : "bg-white/80 border border-[#E6E9F5] text-ink shadow-[0_4px_12px_-6px_rgba(18,26,80,0.25)]"
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
