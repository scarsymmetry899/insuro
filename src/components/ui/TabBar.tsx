"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Mic, ShieldCheck, User } from "lucide-react";

interface TabBarProps {
  dark?: boolean;
  onVoiceClick?: () => void;
}

export function TabBar({ dark = true, onVoiceClick }: TabBarProps) {
  const pathname = usePathname();

  const isHome = pathname === "/" || pathname === "/home";
  const isLib = pathname.startsWith("/library");
  const isClaims = pathname.startsWith("/claims");
  const isProfile = pathname.startsWith("/profile");

  const itemClass = (active: boolean) =>
    `flex flex-col items-center justify-center gap-1 w-[58px] text-[10.5px] font-bold transition-colors ${
      active
        ? dark
          ? "text-aqua-light"
          : "text-indigo-600"
        : dark
          ? "text-white/55 hover:text-white/85"
          : "text-muted hover:text-ink"
    }`;

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed sm:sticky bottom-4 left-4 right-4 mx-auto max-w-[358px] h-[68px] rounded-[26px] flex items-center justify-around px-2 z-30 ${
        dark ? "glass-dark" : "glass-light"
      }`}
    >
      <Link href="/" className={itemClass(isHome)}>
        <Home size={20} strokeWidth={isHome ? 2.4 : 2} aria-hidden="true" />
        <span>Home</span>
      </Link>

      <Link href="/library" className={itemClass(isLib)}>
        <BookOpen size={20} strokeWidth={isLib ? 2.4 : 2} aria-hidden="true" />
        <span>Library</span>
      </Link>

      <button
        type="button"
        onClick={onVoiceClick}
        aria-label="Ask Insuro by voice"
        className="relative -top-3 w-[54px] h-[54px] rounded-full flex items-center justify-center text-white shadow-[0_14px_28px_-8px_rgba(75,91,255,0.85)] transition-transform active:scale-95 cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #7DF0E1 0%, #4B5BFF 65%, #3B49E6 100%)",
          border: "2px solid rgba(255,255,255,0.35)",
        }}
      >
        <Mic size={22} strokeWidth={2.3} />
      </button>

      <Link href="/claims/new" className={itemClass(isClaims)}>
        <ShieldCheck size={20} strokeWidth={isClaims ? 2.4 : 2} aria-hidden="true" />
        <span>Claims</span>
      </Link>

      <Link href="/profile" className={itemClass(isProfile)}>
        <User size={20} strokeWidth={isProfile ? 2.4 : 2} aria-hidden="true" />
        <span>Profile</span>
      </Link>
    </nav>
  );
}
