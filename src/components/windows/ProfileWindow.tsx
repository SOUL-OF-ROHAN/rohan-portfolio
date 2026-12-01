"use client";

import React from "react";
import { MapPin, GraduationCap, Sparkles, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA, type WindowId } from "@/data/portfolio";

interface ProfileWindowProps {
  onOpenWindow: (id: WindowId) => void;
}

export function ProfileWindow({ onOpenWindow }: ProfileWindowProps) {
  const { personal, careerInterests } = PORTFOLIO_DATA;

  return (
    <div className="space-y-7">
      {/* Hero Profile Header matching Image 4 */}
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
        {/* Circular Avatar Badge */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#C6C2B4] border-2 border-[#2D2D2A] shrink-0 overflow-hidden flex items-center justify-center shadow-[3px_3px_0px_#2D2D2A]">
          <svg
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-label="Rohan Yadav Avatar"
          >
            {/* Soft warm backdrop */}
            <rect width="180" height="180" fill="#CFCAC0" />
            <circle cx="90" cy="90" r="78" fill="#DED9CC" />
            {/* Stylized minimalist portrait silhouette */}
            <path
              d="M36 172C39 138 61 122 90 122C119 122 141 138 144 172"
              fill="#323330"
              stroke="#2D2D2A"
              strokeWidth="2.5"
            />
            {/* Collar accent */}
            <path d="M74 124L90 144L106 124" fill="#6D734E" stroke="#2D2D2A" strokeWidth="2" />
            {/* Neck */}
            <rect x="78" y="102" width="24" height="24" rx="8" fill="#E8B896" stroke="#2D2D2A" strokeWidth="2" />
            {/* Head */}
            <circle cx="90" cy="76" r="31" fill="#F0C4A2" stroke="#2D2D2A" strokeWidth="2.2" />
            {/* Hair */}
            <path
              d="M59 74C59 52 73 40 91 40C110 40 122 52 121 73C117 61 106 55 91 55C75 55 64 62 59 74Z"
              fill="#2D2D2A"
            />
            {/* Glasses / Coder details */}
            <rect x="70" y="70" width="16" height="11" rx="3" stroke="#2D2D2A" strokeWidth="2" fill="#FAF7EC" fillOpacity="0.35" />
            <rect x="94" y="70" width="16" height="11" rx="3" stroke="#2D2D2A" strokeWidth="2" fill="#FAF7EC" fillOpacity="0.35" />
            <line x1="86" y1="75" x2="94" y2="75" stroke="#2D2D2A" strokeWidth="2" />
            {/* Smile */}
            <path d="M82 91C86 95 94 95 98 91" stroke="#2D2D2A" strokeWidth="2.2" strokeLinecap="round" />
            {/* Monogram badge */}
            <circle cx="140" cy="138" r="17" fill="#E8842C" stroke="#2D2D2A" strokeWidth="2" />
            <text
              x="140"
              y="143"
              textAnchor="middle"
              fill="#FAF7EC"
              fontSize="13"
              fontWeight="800"
              fontFamily="var(--font-mono), monospace"
            >
              RY
            </text>
          </svg>
        </div>

        {/* Name & Tagline */}
        <div className="text-center sm:text-left">
          <p className="text-lg sm:text-xl font-bold text-[#4C4C46]">hi! i&apos;m</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#E8842C] leading-tight mt-0.5">
            {personal.fullName}
          </h1>
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#5E5E56] mt-1.5">
            {personal.profession}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-[#6B6B62]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#6D734E]" />
              {personal.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-[#E8842C]" />
              {personal.academicYear} • {personal.branch}
            </span>
          </div>
          <p className="mt-3.5 text-sm italic text-[#52524B] leading-relaxed">
            &ldquo;{personal.tagline}&rdquo;
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#DCD6C2]" />

      {/* About Me Section */}
      <section className="space-y-3">
        <h2 className="text-sm font-extrabold tracking-widest uppercase text-[#4C4C46]">
          About Me
        </h2>
        <div className="space-y-2.5 text-sm leading-relaxed text-[#4A4A44]">
          {personal.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* Career Interests */}
      <section className="space-y-3">
        <h2 className="text-sm font-extrabold tracking-widest uppercase text-[#4C4C46] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#E8842C]" />
          Career Interests
        </h2>
        <div className="flex flex-wrap gap-2">
          {careerInterests.map((interest, idx) => {
            const isPeach = idx % 2 === 0;
            return (
              <span
                key={interest}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border-[1.5px] border-[#2D2D2A] ${
                  isPeach
                    ? "bg-[#F2B06B] text-[#2D2D2A]"
                    : "bg-[#777D59] text-[#FAF7EC]"
                }`}
              >
                {interest}
              </span>
            );
          })}
        </div>
      </section>

      {/* Quick Navigation Actions */}
      <div className="pt-2 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onOpenWindow("works")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8842C] hover:bg-[#d67521] text-[#FAF7EC] text-xs font-bold border-[1.8px] border-[#2D2D2A] shadow-[2px_2px_0px_#2D2D2A] transition-transform active:translate-y-0.5 cursor-pointer"
        >
          Explore CareerVector AI & Skills
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow("resume")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#A3AA7A] hover:bg-[#8d9564] text-[#FAF7EC] text-xs font-bold border-[1.8px] border-[#2D2D2A] shadow-[2px_2px_0px_#2D2D2A] transition-transform active:translate-y-0.5 cursor-pointer"
        >
          Education & Resume
        </button>
      </div>
    </div>
  );
}
