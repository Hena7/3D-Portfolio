"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  Send,
  TerminalSquare,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  X,
} from "lucide-react";
import { personalInfo, projects } from "@/lib/data";
import { sound } from "@/lib/audio";
import {
  scenes,
  layers,
  branches,
  type SceneMode,
} from "@/components/3d/sceneOptions";

// Lazy-load the 3D canvas — prevents SSR issues with Three.js
const HeroScene = dynamic(
  () =>
    import("@/components/3d/HeroScene").then((m) => ({ default: m.HeroScene })),
  {
    ssr: false,
    loading: () => <div className="w-full h-full bg-transparent" />,
  },
);

const socialLinks = [
  { href: personalInfo.github, Icon: Github, label: "GitHub" },
  { href: personalInfo.linkedin, Icon: Linkedin, label: "LinkedIn" },
  { href: personalInfo.telegram, Icon: Send, label: "Telegram" },
  { href: `mailto:${personalInfo.email}`, Icon: Mail, label: "Email" },
];

// Framer Motion variants
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function Hero() {
  const [sceneMode, setSceneMode] = useState<SceneMode>("workspace");
  const [selected, setSelected] = useState(0);
  const options = sceneMode === "git" ? branches : layers;
  const [terminal, setTerminal] = useState(false);
  const [projectIndex, setProjectIndex] = useState<number | null>(null);
  const project = projectIndex === null ? undefined : projects[projectIndex];
  function browse(step: number) {
    setProjectIndex(
      (current) => ((current ?? 0) + step + projects.length) % projects.length,
    );
  }
  function toggle() {
    if (project) browse(1);
    else setTerminal((value) => !value);
  }
  const control =
    "inline-flex items-center justify-center gap-2 min-h-10 px-3 rounded-lg border border-cyan-500/40 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/10";

  const scrollToProjects = () => {
    sound.playClick();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    sound.playClick();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16 lg:py-28"
    >
      <div className="container-max w-full px-4 sm:px-6 lg:px-8 grid items-center gap-8 lg:gap-0 lg:grid-cols-[45%_55%]">
        <div className="lg:order-last flex flex-col items-center min-w-0">
          <div className="relative z-20">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/85 dark:bg-surface/85 glass border border-slate-200 dark:border-white/10 backdrop-blur-md shadow-card transition-colors duration-300">
              {scenes.map((mode) => (
                <button
                  key={mode.id}
                  aria-pressed={sceneMode === mode.id}
                  onClick={() => {
                    sound.playModeSwitch();
                    if (sceneMode !== mode.id) setSelected(0);
                    setSceneMode(mode.id);
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-mono font-medium transition-all whitespace-nowrap ${
                    sceneMode === mode.id
                      ? "bg-primary text-black shadow-neon font-semibold"
                      : "text-slate-600 dark:text-text-secondary hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full aspect-[1.32] relative">
            <div className="absolute inset-0">
              <HeroScene
                activeScene={sceneMode}
                selected={selected}
                onSelect={setSelected}
                project={project}
                terminal={terminal}
                toggle={toggle}
              />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-300 w-full">
            {sceneMode !== "workspace" ? (
              <>
                <div
                  role="group"
                  aria-label={
                    sceneMode === "git" ? "Git branches" : "Server layers"
                  }
                  className="flex justify-center gap-2"
                >
                  {options.map(({ name, color }, i) => (
                    <button
                      key={name}
                      type="button"
                      className={
                        control +
                        " aria-pressed:bg-cyan-500/10 aria-pressed:font-bold"
                      }
                      aria-pressed={selected === i}
                      style={{
                        borderColor: selected === i ? color : undefined,
                      }}
                      onClick={() => setSelected(i)}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                      {name}
                    </button>
                  ))}
                </div>
                <span aria-live="polite" className="text-center">
                  {options[selected].detail}
                </span>
                <span>
                  Drag to rotate · Tap a{" "}
                  {sceneMode === "git" ? "branch" : "layer"}
                </span>
              </>
            ) : project && projectIndex !== null ? (
              <div
                role="group"
                aria-label="Project explorer"
                className="max-w-full text-center space-y-2"
                onKeyDown={(event) => {
                  if (event.key === "ArrowLeft") browse(-1);
                  if (event.key === "ArrowRight") browse(1);
                  if (event.key === "Escape") setProjectIndex(null);
                }}
              >
                <div aria-live="polite" aria-atomic="true">
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    {projectIndex + 1}/{projects.length} · {project.title}
                  </p>
                  <p className="mt-1">{project.tags.join(" · ")}</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button
                    className={control}
                    aria-label="Previous project"
                    onClick={() => browse(-1)}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <a
                    className={control}
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo <ExternalLink size={14} />
                  </a>
                  <button
                    className={control}
                    aria-label="Next project"
                    onClick={() => browse(1)}
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    className={control}
                    aria-label="Close explorer"
                    onClick={() => setProjectIndex(null)}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    className={control}
                    onClick={() => setProjectIndex(0)}
                  >
                    <FolderOpen size={15} />
                    Explore projects
                  </button>
                  <button className={control} onClick={toggle}>
                    <TerminalSquare size={15} />
                    {terminal ? "Show code" : "Open terminal"}
                  </button>
                </div>
                <span>Drag to rotate · Tap the monitor to switch</span>
              </>
            )}
          </div>
        </div>
        <div className="relative z-10 min-w-0">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl sm:text-6xl lg:text-[clamp(2.6rem,4.4vw,4.3rem)] font-black tracking-tight mb-3 sm:mb-4 leading-[1.08]"
            >
              <span className="block text-slate-900 dark:text-white">
                Hi, I&apos;m
              </span>
              <span className="block gradient-text mt-1">
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Typing Role */}
            <motion.div
              variants={itemVariants}
              className="font-mono text-lg sm:text-2xl font-bold text-[#0077aa] dark:text-primary mb-4 sm:mb-6 min-h-[2rem]"
            >
              <TypeAnimation
                sequence={[
                  "Full-Stack Developer",
                  2000,
                  "React.js & Next.js Engineer",
                  2000,
                  "Node.js & Express Specialist",
                  2000,
                  "Spring Boot & PostgreSQL Dev",
                  2000,
                  "Software Engineering @ Mekelle Univ",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="border-r-2 border-cyan-700 dark:border-primary pr-1"
              />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-slate-700 dark:text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-10 max-w-xl font-medium"
            >
              {personalInfo.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-12"
            >
              <button
                onClick={scrollToProjects}
                onMouseEnter={() => sound.playHover()}
                id="hero-view-projects"
                className="btn-primary text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 font-bold justify-center"
              >
                View Projects
              </button>
              <button
                onClick={scrollToContact}
                onMouseEnter={() => sound.playHover()}
                id="hero-contact-me"
                className="btn-outline text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 font-bold text-slate-900 dark:text-white justify-center"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              {socialLinks.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  onMouseEnter={() => sound.playHover()}
                  onClick={() => sound.playClick()}
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-white dark:bg-white/5 rounded-xl flex items-center justify-center text-slate-800 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-primary border border-slate-300 dark:border-white/10 hover:border-cyan-700 dark:hover:border-primary transition-all duration-200 hover:shadow-md hover:scale-110 shadow-sm dark:shadow-none"
                >
                  <Icon size={18} strokeWidth={2.3} />
                </a>
              ))}

              <span className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm ml-1 sm:ml-2 font-mono font-bold truncate">
                {/* @{personalInfo.github.split("/").pop()} */}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
      {/* ── Scroll indicator (desktop only) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="hidden lg:flex absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-text-muted"
      >
        <span className="text-xs tracking-widest uppercase font-mono text-cyan-800 dark:text-primary/80">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-cyan-800 dark:text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
