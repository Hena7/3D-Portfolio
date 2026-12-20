"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { sound } from "@/lib/audio";

// ─── Filter Tabs ───
const categories = ["All", "Full-Stack", "Frontend", "Backend"];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section-padding container-max relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <span className="font-mono text-cyan-700 dark:text-primary text-sm tracking-widest uppercase mb-2 block">
          03. Showcase
        </span>
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle mx-auto">
          Production systems, real-time architectures, and interactive digital experiences
        </p>
      </motion.div>

      {/* ── Filter Tabs ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2 mb-16"
      >
        {categories.map((cat) => {
          const hasProjects = cat === "All" || projects.some((p) => p.category === cat);
          if (!hasProjects) return null;

          const isActive = activeCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setActiveCategory(cat);
              }}
              onMouseEnter={() => sound.playHover()}
              className={cn(
                "relative px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 font-mono",
                isActive
                  ? "text-black font-semibold"
                  : "text-slate-600 dark:text-text-secondary hover:text-slate-900 dark:hover:text-white glass-strong border border-slate-200 dark:border-white/10"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-primary rounded-xl shadow-neon"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </motion.div>

      {/* ── Projects Grid ── */}
      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="h-full"
            >
              <div className="group relative flex flex-col h-full rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-violet-400/60 dark:hover:border-violet-400/60 focus-within:border-violet-400/60 transition-all duration-500 hover:shadow-card-hover dark:hover:shadow-card-hover focus-within:shadow-card-hover bg-white dark:bg-surface shadow-lg dark:shadow-none">
                {/* Simulated Browser Frame Header */}
                <div className="px-4 py-2.5 bg-slate-100/90 dark:bg-black/60 border-b border-slate-200 dark:border-white/10 flex items-center justify-between z-10">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-accent-emerald/70" />
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-text-muted px-2 py-0.5 rounded bg-slate-200/60 dark:bg-white/5 border border-slate-300/60 dark:border-white/5 truncate max-w-[140px] sm:max-w-[210px]">
                    {project.live && project.live !== "#"
                      ? project.live.replace(/^https?:\/\//, "")
                      : `${project.id}.vercel.app`}
                  </div>
                  <div className="w-6" />
                </div>

                {/* Project Screenshot / Visual Header Banner */}
                <div className="h-48 relative overflow-hidden bg-slate-950 group/img">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                    />
                  ) : (
                    <div
                      className={cn(
                        "w-full h-full flex items-center justify-center bg-gradient-to-br",
                        project.gradient || "from-cyan-500/20 to-cyan-500/20"
                      )}
                    >
                      <div className="w-14 h-14 rounded-2xl glass border border-white/15 flex items-center justify-center text-primary">
                        <Code2 size={28} />
                      </div>
                    </div>
                  )}

                  {/* Gradient overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

                  {/* Featured Tag */}
                  {project.featured && (
                    <div className="absolute top-3 left-3 glass px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-cyan-700 dark:text-primary border border-cyan-700/40 dark:border-primary/40 backdrop-blur-md shadow-sm">
                      ★ FEATURED
                    </div>
                  )}

                  {/* Live Quick Link Pill on Hover */}
                  {project.live && project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.playClick()}
                      className="absolute bottom-3 right-3 opacity-0 group-hover/img:opacity-100 transition-all duration-300 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/80 text-white border border-white/20 backdrop-blur-md hover:bg-primary hover:text-black hover:border-transparent shadow-lg"
                    >
                      <span>Visit Live</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                {/* Content Box */}
                <div className="p-6 md:p-7 flex-1 flex flex-col relative z-10 bg-slate-50/70 dark:bg-surface transition-colors duration-300">
                  {/* Top info line */}
                  <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-cyan-800 dark:text-primary tracking-wider uppercase font-bold">
                          {project.category}
                      </span>
                      
                      <div className="flex items-center gap-3">
                         {project.github !== "#" && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              onMouseEnter={() => sound.playHover()}
                              className="text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-all p-1 hover:scale-110"
                              aria-label="GitHub Repository"
                            >
                                <Github size={19} strokeWidth={2.2} />
                            </a>
                         )}
                         {project.live !== "#" && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              onMouseEnter={() => sound.playHover()}
                              className="text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-primary transition-all p-1 hover:scale-110"
                              aria-label="Live Demo"
                            >
                                <ExternalLink size={19} strokeWidth={2.2} />
                            </a>
                         )}
                      </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white mb-2 group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-1 font-medium">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-slate-300/80 dark:border-white/5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-[11px] font-bold rounded-md bg-white dark:bg-white/5 text-[#007799] dark:text-primary font-mono border border-slate-300 dark:border-white/5 shadow-sm dark:shadow-none"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
