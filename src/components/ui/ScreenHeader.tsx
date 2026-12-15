"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { IconButton } from "./Button";

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  backHref?: string;
  onBack?: () => void;
  left?: React.ReactNode;
  right?: React.ReactNode;
  dark?: boolean;
  className?: string;
}

export function ScreenHeader({
  title,
  subtitle,
  backHref,
  onBack,
  left,
  right,
  dark = false,
  className = "",
}: ScreenHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  return (
    <header className={`flex items-center justify-between gap-3 pt-4 pb-3 ${className}`}>
      <div className="flex items-center gap-3 min-w-0">
        {left ?? (
          <IconButton dark={dark} onClick={handleBack} aria-label="Go back">
            <ChevronLeft size={20} strokeWidth={2.2} />
          </IconButton>
        )}
        {title ? (
          <div className="min-w-0">
            {subtitle ? (
              <p
                className={`eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] truncate ${
                  dark ? "text-aqua-light" : "text-indigo-600"
                }`}
              >
                {subtitle}
              </p>
            ) : null}
            <h1
              className={`text-[18px] font-extrabold tracking-[-0.02em] truncate ${
                dark ? "text-white" : "text-ink"
              }`}
            >
              {title}
            </h1>
          </div>
        ) : null}
      </div>
      {right ? <div className="shrink-0 flex items-center gap-2">{right}</div> : null}
    </header>
  );
}
