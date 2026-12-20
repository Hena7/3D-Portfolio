"use client";

import React, { useState, useRef, useEffect } from "react";
import { sound } from "@/lib/audio";
import { Terminal as TerminalIcon, Sparkles, CornerDownLeft } from "lucide-react";
import { personalInfo, timeline } from "@/lib/data";

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "welcome",
      output: (
        <div className="space-y-1 text-xs">
          <p className="text-emerald-700 dark:text-accent-emerald font-semibold">
            HENOK-OS v4.2.0-LTS [Quantum Terminal Active]
          </p>
          <p className="text-slate-600 dark:text-text-secondary">
            Welcome, visitor. Type <span className="text-[#0e7490] dark:text-primary font-bold">help</span> or click a quick-action command below.
          </p>
        </div>
      ),
    },
  ]);

  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll only the terminal output box — NOT the whole page
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd: string) => {
    sound.playClick();
    const cleanCmd = cmd.trim().toLowerCase();

    if (cleanCmd === "clear") {
      setHistory([]);
      return;
    }

    let output: React.ReactNode;

    switch (cleanCmd) {
      case "help":
        output = (
          <div className="space-y-1.5 text-xs text-slate-600 dark:text-text-secondary">
            <p className="text-slate-900 dark:text-white font-semibold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
              <div><span className="text-emerald-700 dark:text-accent-emerald">bio</span> - Who I am</div>
              <div><span className="text-emerald-600 dark:text-emerald-400">experience</span> - INSA work</div>
              <div><span className="text-[#0e7490] dark:text-primary">skills</span> - Tech stack breakdown</div>
              <div><span className="text-violet-700 dark:text-violet-300">projects</span> - Featured architectures</div>
              <div><span className="text-emerald-600 dark:text-emerald-400">contact</span> - Get in touch</div>
              <div><span className="text-cyan-600 dark:text-cyan-400">hire</span> - Employment availability</div>
              <div><span className="text-red-500 dark:text-red-400">clear</span> - Clear terminal window</div>
            </div>
          </div>
        );
        break;

      case "bio":
        output = (
          <div className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
            <p><strong className="text-slate-950 dark:text-white font-bold">Name:</strong> {personalInfo.name}</p>
            <p><strong className="text-slate-950 dark:text-white font-bold">Role:</strong> Full-Stack Developer</p>
            <p><strong className="text-slate-950 dark:text-white font-bold">Education:</strong> B.Sc. in Software Engineering, Mekelle University (2027)</p>
            <p><strong className="text-slate-950 dark:text-white font-bold">Experience:</strong> INSA · AI-assisted Android security analysis (Jul 2026 – Present) · Software Engineering Intern (Feb – Jun 2026)</p>
            <p><strong className="text-slate-950 dark:text-white font-bold">Location:</strong> {personalInfo.location}</p>
            <p className="text-[#008855] dark:text-accent-emerald pt-1 font-semibold">
              &quot;Specializing in React, Next.js, Node.js, and PostgreSQL. Passionate about solving real-world problems through clean architecture and modern development practices.&quot;
            </p>
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
            {timeline.filter(item => item.type === "work").map(item => (
              <div key={item.year}>
                <p className="font-bold text-emerald-700 dark:text-emerald-300">{item.title}</p>
                <p className="my-1">INSA · {item.year}</p>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="text-xs space-y-1.5">
            <p><span className="text-[#0077aa] dark:text-primary font-bold">Frontend:</span> React.js, Next.js, TypeScript, TailwindCSS, HTML5, CSS3, Framer Motion</p>
            <p><span className="text-[#008855] dark:text-accent-emerald font-bold">Backend:</span> Node.js, Express.js, NestJS, Spring Boot</p>
            <p><span className="text-[#2563eb] dark:text-[#60a5fa] font-bold">Database:</span> PostgreSQL, MongoDB, SQL, Redis</p>
            <p><span className="text-violet-700 dark:text-violet-300 font-bold">Tools:</span> Git, GitHub, Docker, Swagger, Trello, VS Code</p>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="text-xs space-y-1.5 text-slate-600 dark:text-text-secondary">
            <p>1. <strong className="text-slate-900 dark:text-white">PlayStation Tournament App</strong> — Swiss-system gaming platform (<a href="https://bekisha.vercel.app" target="_blank" rel="noreferrer" className="text-[#0e7490] dark:text-primary underline">bekisha.vercel.app</a>)</p>
            <p>2. <strong className="text-slate-900 dark:text-white">Maedot Consulting</strong> — Construction consulting & analytics (<a href="https://maedot-consultant.vercel.app" target="_blank" rel="noreferrer" className="text-[#0e7490] dark:text-primary underline">maedot-consultant.vercel.app</a>)</p>
            <p>3. <strong className="text-slate-900 dark:text-white">Yzezun Delivery System</strong> — Real-time food delivery tracking (<a href="https://yzezun.vercel.app" target="_blank" rel="noreferrer" className="text-[#0e7490] dark:text-primary underline">yzezun.vercel.app</a>)</p>
            <p>4. <strong className="text-slate-900 dark:text-white">EasyRentX</strong> — Vehicle rental & booking system (<a href="https://easy-rent-h.vercel.app" target="_blank" rel="noreferrer" className="text-[#0e7490] dark:text-primary underline">easy-rent-h.vercel.app</a>)</p>
            <p>5. <strong className="text-slate-900 dark:text-white">HeniChat</strong> — Real-time chat with Next.js & Firebase (<a href="https://heni-chat-h.vercel.app" target="_blank" rel="noreferrer" className="text-[#0e7490] dark:text-primary underline">heni-chat-h.vercel.app</a>)</p>
            <p>6. <strong className="text-slate-900 dark:text-white">Lena Garment Store</strong> — Luxury e-commerce store with Stripe (<a href="https://lena-luxe-wear.vercel.app" target="_blank" rel="noreferrer" className="text-[#0e7490] dark:text-primary underline">lena-luxe-wear.vercel.app</a>)</p>
            <p className="text-text-muted text-[11px] mt-1">Scroll down to view all 7 live project showcase cards.</p>
          </div>
        );
        break;

      case "contact":
      case "hire":
        output = (
          <div className="text-xs space-y-1">
            <p className="text-emerald-700 dark:text-accent-emerald font-semibold">Status: Available for Full-Time Roles & Consulting</p>
            <p className="text-slate-600 dark:text-text-secondary">Email: <a href={`mailto:${personalInfo.email}`} className="text-[#0e7490] dark:text-primary underline">{personalInfo.email}</a></p>
            <p className="text-slate-600 dark:text-text-secondary">Phone: <a href={`tel:${personalInfo.phoneRaw}`} className="text-emerald-700 dark:text-accent-emerald underline">{personalInfo.phone}</a></p>
            <p className="text-slate-600 dark:text-text-secondary">Telegram: <a href={personalInfo.telegram} target="_blank" rel="noreferrer" className="text-[#0e7490] dark:text-primary underline">{personalInfo.telegramHandle}</a></p>
            <p className="text-slate-600 dark:text-text-secondary">GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-slate-900 dark:text-white underline">{personalInfo.github}</a></p>
            <p className="text-slate-600 dark:text-text-secondary">LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-slate-900 dark:text-white underline">{personalInfo.linkedin}</a></p>
          </div>
        );
        break;

      case "":
        output = null;
        break;

      default:
        output = (
          <p className="text-xs text-red-500 dark:text-red-400">
            command not found: {cleanCmd}. Type <span className="text-emerald-700 dark:text-accent-emerald underline cursor-pointer" onClick={() => executeCommand("help")}>help</span> to see valid commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput("");
  };

  const handleChipClick = (cmd: string) => {
    executeCommand(cmd);
    inputRef.current?.focus();
  };

  const handleKeyDown = () => {
    sound.playTerminalKey();
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0f172a]/90 border border-slate-200 dark:border-white/10 overflow-hidden shadow-2xl flex flex-col font-mono text-sm max-w-full transition-colors duration-300">
      {/* Terminal Title Bar */}
      <div className="px-4 py-3 bg-slate-100/90 dark:bg-black/40 border-b border-slate-200 dark:border-white/10 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-400 transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-accent-emerald/80 hover:bg-accent-emerald transition-colors cursor-pointer" />
          <span className="text-xs text-slate-500 dark:text-text-muted ml-2 font-mono flex items-center gap-1.5">
            <TerminalIcon size={12} className="text-emerald-700 dark:text-accent-emerald" />
            henock@terminal: ~ (zsh)
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[11px] text-emerald-700 dark:text-accent-emerald/70 font-semibold">
          <Sparkles size={11} />
          <span>Interactive CLI</span>
        </div>
      </div>

      {/* Terminal Output Body */}
      <div 
        ref={terminalBodyRef}
        className="p-4 sm:p-5 h-64 overflow-y-auto space-y-3 bg-slate-50/95 dark:bg-[#050816]/80 select-text transition-colors duration-300"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-emerald-700 dark:text-accent-emerald">➜</span>
              <span className="text-[#0e7490] dark:text-primary">~</span>
              <span className="text-slate-900 dark:text-white font-medium">{item.command}</span>
            </div>
            {item.output && <div className="pl-4">{item.output}</div>}
          </div>
        ))}
      </div>

      {/* Quick Action Chips */}
      <div className="px-4 py-2 bg-slate-100/80 dark:bg-black/50 border-t border-slate-200 dark:border-white/5 flex flex-wrap gap-1.5 items-center transition-colors duration-300">
        <span className="text-[10px] text-slate-500 dark:text-text-muted uppercase tracking-wider mr-1">Quick:</span>
        {["help", "bio", "experience", "skills", "projects", "contact", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => handleChipClick(cmd)}
            className="text-[11px] px-2.5 py-0.5 rounded-md bg-white dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-accent-emerald/15 hover:text-emerald-700 dark:hover:text-accent-emerald border border-slate-200 dark:border-white/10 text-slate-600 dark:text-text-secondary transition-colors shadow-sm dark:shadow-none cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Input Bar */}
      <form onSubmit={handleSubmit} className="px-4 py-3 bg-white dark:bg-black/60 border-t border-slate-200 dark:border-white/10 flex items-center gap-2 transition-colors duration-300">
        <span className="text-emerald-700 dark:text-accent-emerald text-sm font-bold">➜</span>
        <span className="text-[#0e7490] dark:text-primary text-xs font-semibold">~</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help' or command..."
          className="flex-1 bg-transparent border-none text-slate-900 dark:text-white text-xs font-mono focus:outline-none placeholder:text-slate-400 dark:placeholder-text-muted/60"
        />
        <button
          type="submit"
          className="text-slate-400 hover:text-emerald-700 dark:text-text-muted dark:hover:text-accent-emerald transition-colors p-1 cursor-pointer"
          aria-label="Send command"
        >
          <CornerDownLeft size={14} />
        </button>
      </form>
    </div>
  );
}
