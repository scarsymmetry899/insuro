"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TabBar } from "./TabBar";
import { AskInsuroSheet } from "./AskInsuroSheet";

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

  const hasBottomSpace = showTabBar || Boolean(bottomCta);

  return (
    <div className="min-h-screen w-full insuro-stage sm:py-6 sm:px-4 flex flex-col items-center justify-start">
      {/* Subtle desktop quick-jump bar for judges & testing */}
      <div className="hidden lg:flex items-center gap-3 mb-3 px-4 py-1.5 rounded-full bg-white/[0.07] border border-white/10 text-[11.5px] text-white/75 backdrop-blur-md">
        <span className="font-extrabold text-aqua-light tracking-wider uppercase text-[10px]">
          Insuro Demo
        </span>
        <Link href="/superapp" className="hover:text-white transition-colors">
          01 Super-app
        </Link>
        <Link href="/" className="hover:text-white transition-colors">
          02 Home
        </Link>
        <Link href="/library" className="hover:text-white transition-colors">
          03 Library
        </Link>
        <Link href="/quote" className="hover:text-white transition-colors">
          08 Voice Quote
        </Link>
        <Link href="/claims/new" className="hover:text-white transition-colors">
          10 Claim Helper
        </Link>
        <Link href="/claims/clm-2048/advocate" className="hover:text-white transition-colors">
          12 Advocate
        </Link>
        <Link href="/renewals" className="hover:text-white transition-colors">
          14 AutoPay
        </Link>
        <Link href="/merchant/shop-shield" className="hover:text-white transition-colors">
          15 Shop Shield
        </Link>
        <Link href="/admin" className="text-indigo-400 hover:text-white transition-colors">
          Admin
        </Link>
      </div>

      {/* Phone frame on sm+, full-bleed 390px mobile-first on small screens */}
      <div className="w-full sm:w-[412px] sm:rounded-[52px] sm:p-[11px] sm:bg-gradient-to-br sm:from-[#43464f] sm:via-[#1d1f26] sm:to-[#32353d] sm:shadow-[0_40px_90px_rgba(0,0,0,0.65),inset_0_0_0_1.5px_rgba(255,255,255,0.2)]">
        <div
          className={`relative w-full min-h-screen sm:min-h-[820px] sm:max-h-[860px] sm:rounded-[42px] overflow-y-auto no-scrollbar flex flex-col ${
            theme === "dark" ? "screen-dark" : "screen-light"
          } ${className}`}
        >
          {/* Main scrollable content with 20px horizontal padding and safe bottom space (R3) */}
          <div
            className={`flex-1 px-5 pt-2 ${
              hasBottomSpace ? "pb-28" : "pb-8"
            }`}
          >
            {children}
          </div>

          {/* Fixed/sticky bottom CTA with backdrop fade so content never hides behind it (R3) */}
          {bottomCta ? (
            <div
              className={`sticky bottom-0 left-0 right-0 px-5 pt-3 pb-5 z-20 ${
                theme === "dark"
                  ? "bg-gradient-to-t from-[#06091C] via-[#06091C]/95 to-transparent"
                  : "bg-gradient-to-t from-[#EEF1FA] via-[#EEF1FA]/95 to-transparent"
              }`}
            >
              {bottomCta}
            </div>
          ) : null}

          {showTabBar ? (
            <TabBar dark={theme === "dark"} onVoiceClick={() => setAskOpen(true)} />
          ) : null}

          <AskInsuroSheet open={askOpen} onClose={() => setAskOpen(false)} />
        </div>
      </div>
    </div>
  );
}
