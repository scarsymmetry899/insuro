"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bell,
  Clock,
  Home,
  Landmark,
  Lock,
  QrCode,
  Search,
  Send,
  Shield,
  Smartphone,
  User,
  X,
  Zap,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { ScoreRing } from "@/components/ui/ScoreRing";

export default function SuperAppHomePage() {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const daysPct = 0.2; // 6 of 30 days left
  const r = 37;
  const c = 2 * Math.PI * r;

  const quickLinks = [
    { label: "Bike renewal (₹2,184)", href: "/renewals" },
    { label: "Voice health quote", href: "/quote" },
    { label: "Trip delay cover (₹49)", href: "/pay/checkout" },
    { label: "Family health plans", href: "/family" },
    { label: "Shop Shield", href: "/merchant/shop-shield" },
  ].filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <PhoneShell theme="dark">
      {/* Top bar: RS avatar + Sample super-app + concept badge + search/bell */}
      <div className="flex items-center justify-between pt-3 pb-4 gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-[14px] text-white shrink-0"
            style={{
              background: "linear-gradient(135deg, #F8B05C 0%, #E8822A 100%)",
            }}
            aria-hidden="true"
          >
            RS
          </div>
          <div className="min-w-0">
            <h1 className="text-[16px] font-extrabold text-white tracking-[-0.02em] leading-tight truncate">
              Sample super-app
            </h1>
            <span className="inline-flex items-center mt-1 rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.06em] text-aqua-light bg-aqua/10 border border-aqua/35">
              Super-app integration (concept)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowSearch((v) => !v)}
            aria-label={showSearch ? "Close search" : "Search super-app"}
            aria-expanded={showSearch}
            className={`w-10 h-10 rounded-[14px] border flex items-center justify-center transition-colors cursor-pointer ${
              showSearch
                ? "bg-aqua/20 border-aqua/45 text-aqua-light"
                : "bg-white/[0.08] border-white/[0.14] text-white/85 hover:text-white"
            }`}
          >
            {showSearch ? <X size={17} /> : <Search size={17} />}
          </button>
          <Link
            href="/renewals"
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-[14px] bg-white/[0.08] border border-white/[0.14] flex items-center justify-center text-white"
          >
            <Bell size={17} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-aqua ring-2 ring-[#0A0F2C]" />
          </Link>
        </div>
      </div>

      {showSearch ? (
        <GlassCard dark className="p-3 mb-3.5 space-y-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search insurance, renewals, trip cover..."
            className="w-full h-10 rounded-xl bg-white/10 border border-white/15 px-3 text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua"
          />
          <div className="flex flex-wrap gap-1.5">
            {quickLinks.length > 0 ? (
              quickLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-bold text-aqua-light transition-colors"
                >
                  {item.label} →
                </Link>
              ))
            ) : (
              <span className="text-[11.5px] text-white/60">
                No matching shortcuts. Try &quot;bike&quot; or &quot;trip&quot;.
              </span>
            )}
          </div>
        </GlassCard>
      ) : null}

      {/* UPI money transfer */}
      <GlassCard dark className="p-4 mb-3.5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[14.5px] font-extrabold text-white">
            UPI money transfer
          </h2>
          <span className="rounded-full px-2.5 py-0.5 text-[10.5px] font-bold bg-indigo/25 text-[#C3CAFF] border border-indigo/35">
            Sample
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { icon: QrCode, label: "Scan & Pay", href: "/pay/success" },
            { icon: Smartphone, label: "To Mobile", href: "/pay/success" },
            { icon: Landmark, label: "To Bank A/c", href: "/pay/success" },
            { icon: Clock, label: "Balance", href: "/pay/success" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1.5 py-1 rounded-2xl hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/85">
                <item.icon size={20} strokeWidth={1.9} />
              </div>
              <span className="text-[11px] font-bold text-white/80 leading-tight">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </GlassCard>

      {/* INSURO · COVER GAP Hero Card */}
      <div
        className="rounded-[24px] p-4 mb-3.5 border border-indigo-400/35 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(150deg, rgba(75,91,255,0.34) 0%, rgba(16,32,72,0.88) 60%, rgba(14,45,68,0.85) 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.2), 0 18px 36px -16px rgba(75,91,255,0.5)",
        }}
      >
        {/* Top row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white shadow-sm"
              style={{
                background: "linear-gradient(135deg, #6B78FF 0%, #4B5BFF 100%)",
              }}
            >
              <Shield size={14} strokeWidth={2.3} />
            </div>
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#C3CAFF]">
              Insuro · Cover gap
            </span>
          </div>
          <Chip variant="red" dark sm icon={<AlertTriangle size={11} />}>
            Gap
          </Chip>
        </div>

        {/* Middle row: 6 DAYS ring + Bike cover ending + 3D bike */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-[84px] h-[84px] shrink-0 flex items-center justify-center">
              <svg
                width={84}
                height={84}
                viewBox="0 0 84 84"
                style={{ transform: "rotate(-90deg)" }}
                aria-label="6 days left"
              >
                <circle
                  cx={42}
                  cy={42}
                  r={r}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth={6}
                  fill="none"
                />
                <circle
                  cx={42}
                  cy={42}
                  r={r}
                  stroke="#F5A524"
                  strokeWidth={6}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${c} ${c}`}
                  strokeDashoffset={c * (1 - daysPct)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="num text-[22px] font-extrabold text-white">6</span>
                <span className="text-[9px] font-extrabold tracking-[0.1em] text-white/60 mt-1">
                  DAYS
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-[17px] font-extrabold text-white leading-[1.2]">
                Bike cover ending
              </p>
              <p className="text-[11.5px] text-white/70 mt-0.5 leading-snug">
                Renew in 6 days to avoid late fees
              </p>
              <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full bg-aqua/12 border border-aqua/30 text-aqua-light text-[11.5px] font-bold num">
                <Lock size={11} /> Locked price · ₹2,184
              </span>
            </div>
          </div>

          <img
            src="/3d/bike.png"
            alt="Two-wheeler"
            className="w-22 h-22 object-contain shrink-0 drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Bottom CTAs */}
        <div className="grid grid-cols-[1fr_auto] gap-2.5 mt-3.5">
          <Link
            href="/renewals"
            className="btn-aqua h-12 rounded-2xl font-extrabold text-[14.5px] flex items-center justify-center num transition-transform active:scale-[0.98]"
          >
            Renew · ₹2,184
          </Link>
          <Link
            href="/"
            className="h-12 px-5 rounded-2xl bg-white/10 border border-white/15 text-white text-[14px] font-bold flex items-center justify-center hover:bg-white/15 transition-colors"
          >
            Later
          </Link>
        </div>
      </div>

      {/* Recharges & services */}
      <GlassCard dark className="p-4 mb-3.5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[14.5px] font-extrabold text-white">
            Recharges &amp; services
          </h2>
          <Link href="/library" className="text-[12px] font-bold text-aqua-light">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { icon: Smartphone, label: "Mobile", href: "/pay/success" },
            { icon: Zap, label: "Electricity", href: "/pay/success" },
            { icon: Send, label: "Travel", href: "/pay/checkout" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1.5 py-1 rounded-2xl hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/85">
                <item.icon size={19} strokeWidth={1.9} />
              </div>
              <span className="text-[11px] font-bold text-white/80">
                {item.label}
              </span>
            </Link>
          ))}

          <Link
            href="/"
            className="relative flex flex-col items-center gap-1.5 py-1 rounded-2xl"
          >
            <span className="absolute -top-1 right-0.5 z-10 px-1.5 py-0.5 rounded-full bg-aqua text-[#04141A] text-[8.5px] font-extrabold tracking-wider">
              NEW
            </span>
            <div className="w-12 h-12 rounded-2xl bg-indigo/25 border border-aqua/45 flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(67,227,208,0.4)]">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white"
                style={{
                  background: "linear-gradient(135deg, #6B78FF 0%, #4B5BFF 100%)",
                }}
              >
                <Shield size={16} strokeWidth={2.3} />
              </div>
            </div>
            <span className="text-[11px] font-extrabold text-aqua-light">
              Insuro
            </span>
          </Link>
        </div>
      </GlassCard>

      {/* Protection score mini card */}
      <Link href="/" className="block mb-4">
        <GlassCard dark className="p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ScoreRing score={68} size={52} strokeWidth={5} dark />
            <div className="min-w-0">
              <p className="text-[14px] font-extrabold text-white">
                Protection score
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <Chip variant="red" dark sm>
                  2 gaps
                </Chip>
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-bold bg-white/10 text-white/85 border border-white/15">
                  3 policies
                </span>
              </div>
            </div>
          </div>
          <span className="text-[12.5px] font-extrabold text-aqua-light shrink-0">
            Open →
          </span>
        </GlassCard>
      </Link>

      {/* Super-app bottom navigation pill (Concept) */}
      <div className="rounded-[24px] px-3 py-2.5 bg-white/[0.08] border border-white/12 backdrop-blur-xl grid grid-cols-5 gap-1 text-center">
        {[
          { icon: Home, label: "Home", href: "/superapp", active: true },
          { icon: Clock, label: "History", href: "/pay/success", active: false },
          { icon: QrCode, label: "Scan", href: "/pay/success", active: false },
          { icon: Shield, label: "Insuro", href: "/", active: false },
          { icon: User, label: "Profile", href: "/profile", active: false },
        ].map((nav) => (
          <Link
            key={nav.label}
            href={nav.href}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-xl ${
              nav.active ? "text-aqua-light" : "text-white/60 hover:text-white/85"
            }`}
          >
            <nav.icon size={18} strokeWidth={nav.active ? 2.3 : 1.9} />
            <span className="text-[10px] font-bold">{nav.label}</span>
          </Link>
        ))}
      </div>
    </PhoneShell>
  );
}
