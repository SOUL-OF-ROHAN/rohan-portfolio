"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Download, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

type SectionKey = "education" | "goals" | "skills";

export function ResumeWindow() {
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    education: true,
    goals: false,
    skills: false,
  });

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const { personal, professionalGoals, skillGroups, careerInterests } = PORTFOLIO_DATA;

  return (
    <div className="space-y-4">
      {/* Accordion 1: Education (matching Image 9) */}
      <div className="rounded-md overflow-hidden border border-[#8E9665]">
        <button
          type="button"
          onClick={() => toggleSection("education")}
          className="w-full bg-[#A3AA7A] hover:bg-[#979f6e] px-5 py-3 flex items-center justify-between text-left cursor-pointer transition-colors"
        >
          <span className="text-lg sm:text-xl font-medium text-[#FAF7EC] tracking-wide">
            education
          </span>
          <ChevronDown
            className={`w-5 h-5 text-[#2D2D2A] transition-transform duration-200 ${
              openSections.education ? "rotate-180" : ""
            }`}
            strokeWidth={2.5}
          />
        </button>

        <AnimatePresence initial={false}>
          {openSections.education && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden bg-[#FAF7EC]"
            >
              <div className="p-5 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#E8842C]">
                  {personal.degree} — {personal.branch}
                </h3>
                <p className="text-sm font-medium text-[#4A4A44]">
                  {personal.college}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#6B6B62]">
                  <span>{personal.location}</span>
                  <span className="font-semibold text-[#6D734E]">
                    Current Academic Year: {personal.academicYear}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accordion 2: Professional Goals (matching Image 7/10 bar) */}
      <div className="rounded-md overflow-hidden border border-[#8E9665]">
        <button
          type="button"
          onClick={() => toggleSection("goals")}
          className="w-full bg-[#A3AA7A] hover:bg-[#979f6e] px-5 py-3 flex items-center justify-between text-left cursor-pointer transition-colors"
        >
          <span className="text-lg sm:text-xl font-medium text-[#FAF7EC] tracking-wide">
            professional goals
          </span>
          <ChevronDown
            className={`w-5 h-5 text-[#2D2D2A] transition-transform duration-200 ${
              openSections.goals ? "rotate-180" : ""
            }`}
            strokeWidth={2.5}
          />
        </button>

        <AnimatePresence initial={false}>
          {openSections.goals && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden bg-[#FAF7EC]"
            >
              <ul className="p-5 space-y-2.5">
                {professionalGoals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A4A44]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E8842C] shrink-0 mt-0.5" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accordion 3: Technical Skills & Interests (matching Image 7/11 bar) */}
      <div className="rounded-md overflow-hidden border border-[#8E9665]">
        <button
          type="button"
          onClick={() => toggleSection("skills")}
          className="w-full bg-[#A3AA7A] hover:bg-[#979f6e] px-5 py-3 flex items-center justify-between text-left cursor-pointer transition-colors"
        >
          <span className="text-lg sm:text-xl font-medium text-[#FAF7EC] tracking-wide">
            skills &amp; career interests
          </span>
          <ChevronDown
            className={`w-5 h-5 text-[#2D2D2A] transition-transform duration-200 ${
              openSections.skills ? "rotate-180" : ""
            }`}
            strokeWidth={2.5}
          />
        </button>

        <AnimatePresence initial={false}>
          {openSections.skills && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden bg-[#FAF7EC]"
            >
              <div className="p-5 space-y-3 text-xs sm:text-sm text-[#4A4A44]">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <span className="font-bold text-[#E8842C]">{group.label}: </span>
                    <span>{group.items.map((item) => item.name).join(", ")}</span>
                  </div>
                ))}
                <div>
                  <span className="font-bold text-[#6D734E]">Career Interests: </span>
                  <span>{careerInterests.join(" • ")}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Centered Orange RESUME Download Button matching Image 7 */}
      <div className="pt-4 flex flex-col items-center gap-2">
        <a
          href="/Rohan_Yadav_Resume.pdf"
          download="Rohan_Yadav_Resume.pdf"
          className="inline-flex items-center gap-2 px-8 py-2.5 rounded-full bg-[#E8842C] hover:bg-[#d67521] text-[#FAF7EC] text-sm font-extrabold tracking-wider uppercase border-[1.8px] border-[#2D2D2A] shadow-[2.5px_2.5px_0px_#2D2D2A] transition-transform active:translate-y-0.5"
        >
          <Download className="w-4 h-4" />
          RESUME
        </a>
        <span className="text-[11px] text-[#6B6B62]">
          Click to download Rohan Yadav&apos;s PDF resume
        </span>
      </div>
    </div>
  );
}
