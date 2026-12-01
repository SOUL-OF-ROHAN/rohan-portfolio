"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronDown, ExternalLink, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ToolTileIcon } from "@/components/RetroIcons";

export function WorksWindow() {
  const [showFeatures, setShowFeatures] = useState(true);
  const { tools, skillGroups, featuredProject, links } = PORTFOLIO_DATA;

  return (
    <div className="space-y-8">
      {/* TOOLS section matching Image 5 */}
      <section className="text-center space-y-5">
        <div className="inline-block w-full bg-[#F2B06B]/70 h-3 rounded-sm -mb-2" />
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#4A4A44]">
          TOOLS &amp; TECHNOLOGIES
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 pt-1">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="group flex flex-col items-center gap-1.5 text-center"
            >
              <ToolTileIcon name={tool.name} />
              <span className="text-xs font-bold text-[#3A3A36] mt-0.5">
                {tool.name}
              </span>
              <span className="text-[11px] text-[#6B6B62] leading-tight">
                {tool.subtitle}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#DCD6C2]" />

      {/* TECHNICAL SKILLS (LANGUAGES) matching Image 2 */}
      <section className="text-center space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#4A4A44]">
          TECHNICAL SKILLS
        </h2>
        <div className="space-y-4">
          {skillGroups.map((group) => (
            <div key={group.label} className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6B6B62]">
                {group.label}
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {group.items.map((pill) => (
                  <span
                    key={pill.name}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-[1.6px] border-[#2D2D2A] shadow-[1.5px_1.5px_0px_#2D2D2A] ${
                      pill.tone === "peach"
                        ? "bg-[#F2B06B] text-[#2D2D2A]"
                        : "bg-[#777D59] text-[#FAF7EC]"
                    }`}
                  >
                    {pill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#DCD6C2]" />

      {/* DEVELOPMENT (Featured Project) matching Image 3 */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#4A4A44] text-center">
          DEVELOPMENT
        </h2>

        <div className="flex flex-col sm:flex-row gap-5 items-start">
          {/* Warm Tan Preview Card matching Image 3 */}
          <div className="w-full sm:w-48 shrink-0 rounded-2xl bg-[#D6B48E] border-2 border-[#2D2D2A] p-4 flex flex-col items-center justify-center shadow-[3px_3px_0px_#2D2D2A]">
            {/* Mini Laptop + Phone CareerVector AI Mockup */}
            <div className="w-full bg-[#FAF7EC] rounded-lg border-2 border-[#2D2D2A] p-2.5 space-y-1.5 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#DCD6C2] pb-1">
                <span className="text-[9px] font-mono font-bold text-[#6D734E]">
                  CareerVector AI
                </span>
                <Sparkles className="w-3 h-3 text-[#E8842C]" />
              </div>
              <div className="text-[9px] font-bold text-[#3A3A36]">
                Career DNA Score
              </div>
              <div className="w-full h-2 bg-[#E8E2CF] rounded-full overflow-hidden border border-[#2D2D2A]/40">
                <div className="h-full w-4/5 bg-[#E8842C]" />
              </div>
              <div className="grid grid-cols-2 gap-1 pt-0.5">
                <div className="rounded bg-[#A3AA7A]/40 px-1.5 py-1 text-[8px] font-semibold text-[#2D2D2A]">
                  Skill Gap
                </div>
                <div className="rounded bg-[#F2B06B]/60 px-1.5 py-1 text-[8px] font-semibold text-[#2D2D2A]">
                  Roadmap
                </div>
              </div>
            </div>
            <div className="w-16 h-1.5 bg-[#2D2D2A] rounded-b-md mt-0.5" />
            <span className="mt-2 text-[10px] font-mono font-bold text-[#2D2D2A] text-center">
              AI Career Platform
            </span>
          </div>

          {/* Project Details */}
          <div className="flex-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#E8842C]">
                {featuredProject.name}
              </h3>
              <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-md bg-[#E8E4D4] border border-[#2D2D2A]/50 text-[#4A4A44]">
                {featuredProject.category}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#4A4A44] leading-relaxed">
              {featuredProject.description}
            </p>

            {/* Tech Stack pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {featuredProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-[#EFECE0] border border-[#2D2D2A]/40 text-[#4A4A44]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowFeatures((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#777D59] hover:bg-[#646949] text-[#FAF7EC] text-xs font-bold border-[1.5px] border-[#2D2D2A] shadow-[1.5px_1.5px_0px_#2D2D2A] cursor-pointer"
              >
                {showFeatures ? "Hide Key Features" : "View Key Features"}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    showFeatures ? "rotate-180" : ""
                  }`}
                />
              </button>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8842C] hover:bg-[#d67521] text-[#FAF7EC] text-xs font-bold border-[1.5px] border-[#2D2D2A] shadow-[1.5px_1.5px_0px_#2D2D2A]"
              >
                GitHub Profile
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Expandable Key Features Panel */}
        <AnimatePresence initial={false}>
          {showFeatures && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="rounded-xl border-[1.6px] border-[#A3AA7A] bg-[#F5F1E3] p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#6D734E]">
                  CareerVector AI — Key Features
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {featuredProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-xs font-medium text-[#3A3A36]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E8842C] shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Other Works matching Image 3 bottom */}
        <div className="pt-2 space-y-1.5">
          <p className="text-sm font-extrabold text-[#E8842C]">other works...</p>
          <ul className="text-xs sm:text-sm text-[#4A4A44] space-y-1 pl-1">
            <li>• this interactive retro OS portfolio website (Next.js, TypeScript, Tailwind CSS, Framer Motion).</li>
            <li>
              • open-source builds &amp; experiments on{" "}
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#E8842C] font-semibold hover:text-[#E8842C]"
              >
                {links.githubHandle}
              </a>
              .
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
