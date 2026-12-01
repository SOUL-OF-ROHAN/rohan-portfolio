"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronDown, ExternalLink, Globe, Code2 } from "lucide-react";
import { PORTFOLIO_DATA, ProjectFilterCategory } from "@/data/portfolio";
import { ToolTileIcon } from "@/components/RetroIcons";

type FilterOption = "all" | ProjectFilterCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend & UI" },
  { id: "systems-db", label: "Java & DBMS" },
];

export function WorksWindow() {
  const [showFeatures, setShowFeatures] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const { tools, skillGroups, featuredProject, projects, links } = PORTFOLIO_DATA;

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <div className="space-y-8">
      {/* TOOLS section */}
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

      {/* TECHNICAL SKILLS (LANGUAGES) */}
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

      {/* DEVELOPMENT (Featured Project) */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#4A4A44] text-center">
          FEATURED DEVELOPMENT
        </h2>

        <div className="flex flex-col sm:flex-row gap-5 items-start">
          {/* Screenshot Preview Card */}
          <div className="w-full sm:w-56 shrink-0 rounded-2xl bg-[#D6B48E] border-2 border-[#2D2D2A] p-2.5 flex flex-col items-center justify-center shadow-[3px_3px_0px_#2D2D2A]">
            <div className="w-full aspect-video rounded-lg overflow-hidden border-[1.5px] border-[#2D2D2A] bg-[#0B0F19]">
              <img
                src={featuredProject.image}
                alt={featuredProject.name}
                className="w-full h-full object-cover"
              />
            </div>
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
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8842C] hover:bg-[#d67521] text-[#FAF7EC] text-xs font-bold border-[1.5px] border-[#2D2D2A] shadow-[1.5px_1.5px_0px_#2D2D2A]"
              >
                <Globe className="w-3.5 h-3.5" />
                Live Demo
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={featuredProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF7EC] hover:bg-[#EFECE0] text-[#2D2D2A] text-xs font-bold border-[1.5px] border-[#2D2D2A] shadow-[1.5px_1.5px_0px_#2D2D2A]"
              >
                <Code2 className="w-3.5 h-3.5" />
                GitHub Repo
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
      </section>

      <div className="border-t border-[#DCD6C2]" />

      {/* ALL GITHUB PROJECTS SHOWCASE */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold tracking-wide uppercase text-[#4A4A44]">
              ALL PROJECTS ({projects.length})
            </h2>
            <p className="text-xs text-[#6B6B62]">
              Complete GitHub repository showcase with live Netlify deployments.
            </p>
          </div>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-[#2D2D2A] text-[#FAF7EC] text-[11px] font-bold hover:bg-[#4A4A44]"
          >
            {links.githubHandle}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold border-[1.5px] border-[#2D2D2A] cursor-pointer transition-colors ${
                  active
                    ? "bg-[#E8842C] text-[#FAF7EC] shadow-[1.5px_1.5px_0px_#2D2D2A]"
                    : "bg-[#F5F1E3] text-[#3A3A36] hover:bg-[#EFECE0]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="rounded-xl border-[1.8px] border-[#2D2D2A] bg-[#FAF7EC] shadow-[2.5px_2.5px_0px_#2D2D2A] overflow-hidden flex flex-col"
            >
              {/* Project Preview Screenshot */}
              <div className="relative aspect-video w-full bg-[#0B0F19] border-b-[1.5px] border-[#2D2D2A] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#FAF7EC]/95 text-[#2D2D2A] border border-[#2D2D2A]">
                  {project.category}
                </span>
              </div>

              {/* Project Body */}
              <div className="p-3.5 flex-1 flex flex-col gap-2">
                <h3 className="text-sm font-extrabold text-[#2D2D2A]">
                  {project.name}
                </h3>
                <p className="text-xs text-[#5A5A52] leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 pt-0.5 mt-auto">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#EFECE0] border border-[#2D2D2A]/30 text-[#4A4A44]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DCD6C2]">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E8842C] hover:bg-[#d67521] text-[#FAF7EC] text-[11px] font-bold border border-[#2D2D2A] shadow-[1px_1px_0px_#2D2D2A]"
                    >
                      <Globe className="w-3 h-3" />
                      Netlify Live
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#777D59] hover:bg-[#646949] text-[#FAF7EC] text-[11px] font-bold border border-[#2D2D2A] shadow-[1px_1px_0px_#2D2D2A]"
                  >
                    <Code2 className="w-3 h-3" />
                    GitHub
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
