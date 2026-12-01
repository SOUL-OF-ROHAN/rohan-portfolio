"use client";

import React from "react";
import { MapPin, GraduationCap, Sparkles, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA, type WindowId } from "@/data/portfolio";
import Image from "next/image";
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
          {/* Circular Avatar Badge */}
<div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#C6C2B4] border-2 border-[#2D2D2A] shrink-0 overflow-hidden shadow-[3px_3px_0px_#2D2D2A]">
  <Image
    src="/rohan.png"
    alt="Rohan Yadav"
    fill
    className="object-cover"
    priority
  />
</div>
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
