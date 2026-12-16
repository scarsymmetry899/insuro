"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sun, Moon } from "lucide-react";
import { TabBar } from "./TabBar";
import { AskInsuroSheet } from "./AskInsuroSheet";
import { useAppTheme } from "./ThemeContext";

interface PhoneShellProps {
  theme?: "dark" | "light";
  showTabBar?: boolean;
  bottomCta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function PhoneShell({
  theme = "dark",
  showTabBar = false,
  bottomCta,
  children,
  className = "",
}: PhoneShellProps) {
  const [askOpen, setAskOpen] = useState(false);
  const { themeOverride, toggleTheme } = useAppTheme();

  const effectiveTheme = themeOverride ?? theme;
  const isLightMode = effectiveTheme === "light";
  const hasBottomSpace = showTabBar || Boolean(bottomCta);

  return (
    <div
      className={`min-h-screen w-full sm:py-6 sm:px-4 flex flex-col items-center justify-start transition-colors ${
        isLightMode ? "insuro-stage-light" : "insuro-stage"
      }`}
    >
      {/* Desktop quick-jump + Light/Dark toggle */}
      <div
        className={`hidden lg:flex items-center gap-3 mb-3 px-4 py-1.5 rounded-full border text-[11.5px] backdrop-blur-md ${
          isLightMode
            ? "bg-white/80 border-[#D8DEF0] text-ink-2 shadow-sm"
            : "bg-white/[0.07] border-white/10 text-white/75"
        }`}
      >
        <span
          className={`font-extrabold tracking-wider uppercase text-[10px] ${
            isLightMode ? "text-indigo-600" : "text-aqua-light"
          }`}
        >
          Insuro
        </span>
        <Link href="/onboarding" className="hover:opacity-80 transition-opacity">
          Onboarding
        </Link>
        <Link href="/" className="hover:opacity-80 transition-opacity">
          Home
        </Link>
        <Link href="/library" className="hover:opacity-80 transition-opacity">
          Library
        </Link>
        <Link href="/quote" className="hover:opacity-80 transition-opacity">
          Voice Quote
        </Link>
        <Link href="/claims/new" className="hover:opacity-80 transition-opacity">
          Claim Helper
        </Link>
        <Link href="/claims/clm-2048/advocate" className="hover:opacity-80 transition-opacity">
          Advocate
        </Link>
        <Link href="/renewals" className="hover:opacity-80 transition-opacity">
          AutoPay
        </Link>
        <Link href="/merchant/shop-shield" className="hover:opacity-80 transition-opacity">
          Shop Shield
        </Link>
        <Link href="/admin" className="text-indigo-500 font-bold hover:opacity-80 transition-opacity">
          Admin
        </Link>
        <button
          type="button"
          onClick={() => toggleTheme(effectiveTheme)}
          aria-label="Toggle light or dark mode"
          className={`ml-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold cursor-pointer ${
            isLightMode
              ? "bg-[#0B1130] text-white"
              : "bg-white/15 text-aqua-light"
          }`}
        >
          {isLightMode ? <Moon size={12} /> : <Sun size={12} />}
          <span>{isLightMode ? "Dark" : "Light"}</span>
        </button>
      </div>

      {/* Phone frame on sm+, full-bleed mobile-first on small screens */}
      <div className="w-full sm:w-[412px] sm:rounded-[52px] sm:p-[11px] sm:bg-gradient-to-br sm:from-[#43464f] sm:via-[#1d1f26] sm:to-[#32353d] sm:shadow-[0_40px_90px_rgba(0,0,0,0.45),inset_0_0_0_1.5px_rgba(255,255,255,0.2)]">
        <div
          data-theme={effectiveTheme}
          className={`relative w-full min-h-screen sm:min-h-[820px] sm:max-h-[860px] sm:rounded-[42px] overflow-y-auto no-scrollbar flex flex-col ${
            isLightMode ? "screen-light" : "screen-dark"
          } ${className}`}
        >
          {/* Mobile-visible theme toggle pill */}
          <div className="flex lg:hidden justify-end px-5 pt-2.5">
            <button
              type="button"
              onClick={() => toggleTheme(effectiveTheme)}
              aria-label="Switch Light or Dark mode"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                isLightMode
                  ? "bg-white/80 text-ink border border-line shadow-sm"
                  : "bg-white/10 text-aqua-light border border-white/15"
              }`}
            >
              {isLightMode ? <Moon size={11} /> : <Sun size={11} />}
              <span>{isLightMode ? "Dark" : "Light"}</span>
            </button>
          </div>

          {/* Main scrollable content with 20px horizontal padding and safe bottom space */}
          <div className={`flex-1 px-5 pt-1 ${hasBottomSpace ? "pb-32" : "pb-8"}`}>
            {children}
          </div>

          {/* Fixed/sticky bottom CTA with opaque gradient fade */}
          {bottomCta ? (
            <div
              className={`sticky bottom-0 left-0 right-0 px-5 pt-4 pb-5 z-20 ${
                isLightMode
                  ? "bg-gradient-to-t from-[#EEF1FA] via-[#EEF1FA]/95 to-transparent"
                  : "bg-gradient-to-t from-[#06091C] via-[#06091C]/95 to-transparent"
              }`}
            >
              {bottomCta}
            </div>
          ) : null}

          {showTabBar ? (
            <TabBar dark={!isLightMode} onVoiceClick={() => setAskOpen(true)} />
          ) : null}

          <AskInsuroSheet open={askOpen} onClose={() => setAskOpen(false)} />
        </div>
      </div>
    </div>
  );
}
