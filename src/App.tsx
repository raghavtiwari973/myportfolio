import React, { useState, useEffect } from 'react';
import {
  User,
  Compass,
  Folder,
  Settings,
  FileText,
  Award,
  Mail,
  Terminal,
  Wifi,
  BatteryCharging,
  Command,
  Search,
  SlidersHorizontal,
  Copy,
  Download,
  Github,
  Linkedin,
  Instagram,
  Sparkles,
  X,
} from 'lucide-react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import FreelanceProjects from './components/FreelanceProjects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import RetroWindow from './components/RetroWindow';
import LinuxTerminal from './components/LinuxTerminal';
import MacWallpaper from './components/MacWallpaper';
import DesktopWidgets from './components/DesktopWidgets';
import SpotlightModal from './components/SpotlightModal';
import AskAIPopover from './components/AskAIPopover';

type AppId =
  | 'welcome'
  | 'freelance'
  | 'projects'
  | 'skills'
  | 'journey'
  | 'certs'
  | 'contact'
  | 'terminal';

interface AppDefinition {
  id: AppId;
  desktopLabel: string;
  windowTitle: string;
  iconColor: string;
  iconBg: string;
  icon: React.FC<{ className?: string }>;
  defaultPos: { x: number; y: number };
}

const APPS: AppDefinition[] = [
  {
    id: 'welcome',
    desktopLabel: 'About Me',
    windowTitle: 'About This Mac — Raghav Tiwari',
    iconColor: 'text-sky-300',
    iconBg: 'from-slate-700/70 to-slate-800/80',
    icon: User,
    defaultPos: { x: 120, y: 48 },
  },
  {
    id: 'freelance',
    desktopLabel: 'Safari',
    windowTitle: 'Safari — Freelancing Projects',
    iconColor: 'text-blue-300',
    iconBg: 'from-slate-700/70 to-slate-800/80',
    icon: Compass,
    defaultPos: { x: 155, y: 68 },
  },
  {
    id: 'projects',
    desktopLabel: 'Finder',
    windowTitle: 'Finder — ~/Portfolio/Projects',
    iconColor: 'text-indigo-300',
    iconBg: 'from-slate-700/70 to-slate-800/80',
    icon: Folder,
    defaultPos: { x: 190, y: 88 },
  },
  {
    id: 'skills',
    desktopLabel: 'Settings',
    windowTitle: 'System Settings — Skills & Stack',
    iconColor: 'text-slate-200',
    iconBg: 'from-slate-700/70 to-slate-800/80',
    icon: Settings,
    defaultPos: { x: 220, y: 76 },
  },
  {
    id: 'journey',
    desktopLabel: 'Notes',
    windowTitle: 'Notes — Career & Education',
    iconColor: 'text-emerald-300',
    iconBg: 'from-slate-700/70 to-slate-800/80',
    icon: FileText,
    defaultPos: { x: 250, y: 92 },
  },
  {
    id: 'certs',
    desktopLabel: 'Certificates',
    windowTitle: 'Preview — ~/Documents/Certificates',
    iconColor: 'text-amber-300',
    iconBg: 'from-slate-700/70 to-slate-800/80',
    icon: Award,
    defaultPos: { x: 280, y: 64 },
  },
  {
    id: 'contact',
    desktopLabel: 'Mail',
    windowTitle: 'Mail — New Message to Raghav',
    iconColor: 'text-sky-300',
    iconBg: 'from-slate-700/70 to-slate-800/80',
    icon: Mail,
    defaultPos: { x: 300, y: 84 },
  },
  {
    id: 'terminal',
    desktopLabel: 'Terminal',
    windowTitle: 'Terminal — raghav@MacBook-Pro — zsh',
    iconColor: 'text-emerald-300',
    iconBg: 'from-slate-800/85 to-slate-900/95',
    icon: Terminal,
    defaultPos: { x: 170, y: 60 },
  },
];

interface WindowState {
  id: AppId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

function App() {
  const isMobileInit = typeof window !== 'undefined' && window.innerWidth < 768;

  const [windows, setWindows] = useState<Record<AppId, WindowState>>(() => ({
    welcome: { id: 'welcome', isOpen: true, isMinimized: false, isMaximized: isMobileInit, zIndex: 20 },
    freelance: { id: 'freelance', isOpen: true, isMinimized: true, isMaximized: isMobileInit, zIndex: 19 },
    projects: { id: 'projects', isOpen: false, isMinimized: false, isMaximized: isMobileInit, zIndex: 10 },
    skills: { id: 'skills', isOpen: false, isMinimized: false, isMaximized: isMobileInit, zIndex: 10 },
    journey: { id: 'journey', isOpen: false, isMinimized: false, isMaximized: isMobileInit, zIndex: 10 },
    certs: { id: 'certs', isOpen: false, isMinimized: false, isMaximized: isMobileInit, zIndex: 10 },
    contact: { id: 'contact', isOpen: false, isMinimized: false, isMaximized: isMobileInit, zIndex: 10 },
    terminal: { id: 'terminal', isOpen: false, isMinimized: false, isMaximized: isMobileInit, zIndex: 10 },
  }));

  const [topZ, setTopZ] = useState(21);
  const [activeId, setActiveId] = useState<AppId | null>('welcome');
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [controlOpen, setControlOpen] = useState(false);
  const [askAIOpen, setAskAIOpen] = useState(false);
  const [showToast, setShowToast] = useState(true);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [timeStr, setTimeStr] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
        setControlOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const focusWindow = (id: AppId) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setActiveId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
  };

  const minimizeWindow = (id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
    if (activeId === id) setActiveId(null);
  };

  const toggleMaximize = (id: AppId) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setActiveId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMaximized: !prev[id].isMaximized,
        zIndex: nextZ,
      },
    }));
  };

  const closeWindow = (id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMinimized: false },
    }));
    if (activeId === id) setActiveId(null);
  };

  const toggleFromDock = (id: AppId) => {
    const win = windows[id];
    if (!win.isOpen || win.isMinimized || activeId !== id) {
      focusWindow(id);
    } else {
      minimizeWindow(id);
    }
  };

  const renderAppContent = (id: AppId) => {
    switch (id) {
      case 'welcome':
        return <Hero onOpenApp={(target) => focusWindow(target)} />;
      case 'freelance':
        return <FreelanceProjects />;
      case 'projects':
        return <Projects />;
      case 'skills':
        return <Skills />;
      case 'journey':
        return (
          <div className="space-y-4">
            <Experience />
            <Education />
          </div>
        );
      case 'certs':
        return <Certifications />;
      case 'contact':
        return <Contact />;
      case 'terminal':
        return (
          <LinuxTerminal
            onOpenApp={(target) => {
              if (target in windows) {
                focusWindow(target as AppId);
              }
            }}
          />
        );
    }
  };

  return (
    <div
      onClick={() => {
        if (contextMenu) setContextMenu(null);
      }}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest('input, textarea, iframe, a, button')) return;
        e.preventDefault();
        setContextMenu({
          x: Math.min(e.clientX, window.innerWidth - 220),
          y: Math.min(e.clientY, window.innerHeight - 230),
        });
      }}
      className="h-screen w-screen overflow-hidden relative text-[#e6edf3] select-none"
    >
      {/* Calm Global Apple macOS Wallpaper */}
      <MacWallpaper />

      {/* macOS Top Menu Bar */}
      <header className="fixed top-0 inset-x-0 h-7 z-[9998] bg-black/45 backdrop-blur-2xl border-b border-white/10 px-4 flex items-center justify-between text-xs text-white">
        <div className="flex items-center gap-4">
          <button
            onClick={() => focusWindow('welcome')}
            className="flex items-center gap-1.5 font-bold hover:text-[#64d2ff] transition-colors"
          >
            <Command className="w-3.5 h-3.5" />
            <span>RaghavOS</span>
          </button>
          <span className="font-semibold text-[#64d2ff] hidden sm:inline">
            {APPS.find((a) => a.id === activeId)?.desktopLabel || 'Finder'}
          </span>
          <span className="text-white/70 hidden md:inline cursor-default">File</span>
          <span className="text-white/70 hidden md:inline cursor-default">Edit</span>
          <span className="text-white/70 hidden md:inline cursor-default">View</span>
          <span className="text-white/70 hidden md:inline cursor-default">Window</span>
        </div>

        <div className="flex items-center gap-2.5 text-[11px]">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Available
          </span>
          <button
            onClick={() => {
              setAskAIOpen((prev) => !prev);
              setSpotlightOpen(false);
              setControlOpen(false);
            }}
            className="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/15 text-sky-300 flex items-center gap-1 transition-colors"
            title="Portfolio Assistant"
          >
            <Sparkles className="w-3 h-3" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
          <button
            onClick={() => {
              setSpotlightOpen(true);
              setControlOpen(false);
              setAskAIOpen(false);
            }}
            className="p-1 rounded hover:bg-white/10 text-white/85 flex items-center gap-1 transition-colors"
            title="Spotlight Search (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setControlOpen((prev) => !prev);
              setSpotlightOpen(false);
              setAskAIOpen(false);
            }}
            className="p-1 rounded hover:bg-white/10 text-white/85 flex items-center gap-1.5 transition-colors"
            title="Control Center"
          >
            <Wifi className="w-3.5 h-3.5 hidden sm:block" />
            <BatteryCharging className="w-3.5 h-3.5 text-emerald-400 hidden sm:block" />
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
          <span className="font-medium">{timeStr}</span>
        </div>
      </header>

      {/* Apple Control Center Popover */}
      {controlOpen && (
        <div
          onClick={() => setControlOpen(false)}
          className="fixed inset-0 z-[9999]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed top-9 right-3 w-72 rounded-2xl bg-[#1c2028]/95 backdrop-blur-2xl border border-white/15 p-4 shadow-2xl space-y-3 text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-semibold text-[#e6edf3]">Control Center</span>
              <span className="text-[11px] text-emerald-400">Online</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText('raghavtiwari972003@email.com');
                  setEmailCopied(true);
                  setTimeout(() => setEmailCopied(false), 2000);
                }}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex flex-col items-start gap-1 transition-colors"
              >
                <Copy className="w-4 h-4 text-sky-400" />
                <span className="font-medium">{emailCopied ? 'Copied!' : 'Copy Email'}</span>
              </button>
              <a
                href="/Raghav_Tiwari_CV.pdf"
                download
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex flex-col items-start gap-1 transition-colors"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span className="font-medium">Resume PDF</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com/raghavtiwari974"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/theraghavtiwari973/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-1.5"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/theraghavtiwari973"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                Insta
              </a>
            </div>
          </div>
        </div>
      )}

      {/* macOS Desktop Icons */}
      <div className="relative z-10 p-4 sm:p-6 pt-12 pb-24 h-[calc(100vh-70px)] flex flex-col flex-wrap content-start gap-4 w-fit">
        {APPS.map((app) => {
          const Icon = app.icon;
          const isSelected = activeId === app.id && windows[app.id].isOpen && !windows[app.id].isMinimized;
          return (
            <button
              key={app.id}
              onClick={() => focusWindow(app.id)}
              className={`group w-20 p-2 rounded-2xl flex flex-col items-center gap-1.5 text-center transition-all duration-200 ${
                isSelected
                  ? 'bg-white/15 backdrop-blur-md ring-1 ring-white/30'
                  : 'hover:bg-white/10'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${app.iconBg} backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}
              >
                <Icon className={`w-6 h-6 ${app.iconColor}`} />
              </div>
              <span className="text-[11px] font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] leading-tight">
                {app.desktopLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* macOS Desktop Widgets (Right Side) */}
      <DesktopWidgets onOpenApp={(target) => focusWindow(target)} />

      {/* Desktop Watermark */}
      <div className="fixed bottom-24 right-6 z-0 text-right pointer-events-none hidden md:block opacity-50">
        <p className="text-xs font-medium text-white/80">macOS Sequoia • Raghav Tiwari</p>
        <p className="text-[11px] text-white/60">Click any Dock or Desktop icon to open apps</p>
      </div>

      {/* Open macOS Windows */}
      {APPS.map((app) => {
        const win = windows[app.id];
        if (!win.isOpen) return null;
        const Icon = app.icon;
        return (
          <RetroWindow
            key={app.id}
            id={app.id}
            title={app.windowTitle}
            icon={<Icon className={`w-4 h-4 ${app.iconColor}`} />}
            isActive={activeId === app.id}
            isMinimized={win.isMinimized}
            isMaximized={win.isMaximized}
            zIndex={win.zIndex}
            initialPos={app.defaultPos}
            onFocus={() => focusWindow(app.id)}
            onMinimize={() => minimizeWindow(app.id)}
            onMaximize={() => toggleMaximize(app.id)}
            onClose={() => closeWindow(app.id)}
          >
            {renderAppContent(app.id)}
          </RetroWindow>
        );
      })}

      {/* Ask AI Recruiter Assistant Popover */}
      <AskAIPopover
        isOpen={askAIOpen}
        onClose={() => setAskAIOpen(false)}
        onOpenApp={(target) => focusWindow(target)}
      />

      {/* Subtle macOS Notification Banner */}
      {showToast && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-6 z-[9990] w-[calc(100vw-24px)] max-w-sm rounded-2xl bg-[#1c2028]/90 backdrop-blur-2xl border border-white/15 p-3 shadow-2xl flex items-center justify-between gap-3 text-xs">
          <div className="min-w-0">
            <p className="font-semibold text-[#e6edf3]">5 Live Client Websites Ready</p>
            <p className="text-[11px] text-[#9ca3af] truncate">
              Preview every homepage in Safari or press Ctrl+K
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => {
                focusWindow('freelance');
                setShowToast(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-[11px]"
            >
              Open Safari
            </button>
            <button
              onClick={() => setShowToast(false)}
              className="p-1 text-[#9ca3af] hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Right-Click macOS Desktop Context Menu */}
      {contextMenu && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
          className="fixed z-[10001] w-52 rounded-xl bg-[#1c2028]/95 backdrop-blur-2xl border border-white/15 p-1.5 shadow-2xl text-xs text-[#e6edf3]"
        >
          <button
            onClick={() => {
              focusWindow('freelance');
              setContextMenu(null);
            }}
            className="w-full px-3 py-1.5 rounded-lg text-left hover:bg-[#2563eb] hover:text-white transition-colors"
          >
            Open Safari (Client Sites)
          </button>
          <button
            onClick={() => {
              focusWindow('projects');
              setContextMenu(null);
            }}
            className="w-full px-3 py-1.5 rounded-lg text-left hover:bg-[#2563eb] hover:text-white transition-colors"
          >
            Open Finder (Projects)
          </button>
          <button
            onClick={() => {
              focusWindow('terminal');
              setContextMenu(null);
            }}
            className="w-full px-3 py-1.5 rounded-lg text-left hover:bg-[#2563eb] hover:text-white transition-colors"
          >
            Open Terminal (zsh)
          </button>
          <div className="my-1 border-t border-white/10" />
          <button
            onClick={() => {
              setSpotlightOpen(true);
              setContextMenu(null);
            }}
            className="w-full px-3 py-1.5 rounded-lg text-left hover:bg-[#2563eb] hover:text-white transition-colors"
          >
            Spotlight Search (Ctrl+K)
          </button>
          <button
            onClick={() => {
              navigator.clipboard?.writeText('raghavtiwari972003@email.com');
              setContextMenu(null);
            }}
            className="w-full px-3 py-1.5 rounded-lg text-left hover:bg-[#2563eb] hover:text-white transition-colors"
          >
            Copy Email Address
          </button>
        </div>
      )}

      {/* Spotlight Search Modal (Ctrl+K) */}
      <SpotlightModal
        isOpen={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onOpenApp={(target) => focusWindow(target)}
      />

      {/* Apple macOS Floating Glass Dock */}
      <nav
        aria-label="macOS Dock"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[9998] max-w-[95vw]"
      >
        <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.6)] overflow-x-auto">
          {APPS.map((app) => {
            const Icon = app.icon;
            const win = windows[app.id];
            const isRunning = win.isOpen;
            const isFocused = activeId === app.id && !win.isMinimized;
            return (
                <button
                  key={app.id}
                  onClick={() => toggleFromDock(app.id)}
                  title={app.desktopLabel}
                  className="group relative flex flex-col items-center shrink-0"
                >
                  <span className="pointer-events-none absolute -top-8 px-2.5 py-0.5 rounded-lg bg-[#1c2028]/95 border border-white/15 text-[11px] font-medium text-[#e6edf3] opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-150 whitespace-nowrap shadow-lg">
                    {app.desktopLabel}
                  </span>
                  <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 border ${
                    isFocused
                      ? 'bg-[#2563eb]/35 border-sky-400/50 scale-110 -translate-y-1 shadow-[0_6px_16px_rgba(37,99,235,0.28)]'
                      : 'bg-[#1c1f26]/85 border-white/15 hover:scale-125 hover:-translate-y-1.5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${app.iconColor}`} />
                </div>
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1 transition-opacity ${
                    isRunning ? 'bg-white/90 opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
