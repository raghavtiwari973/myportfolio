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
  const [timeStr, setTimeStr] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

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
    <div className="h-screen w-screen overflow-hidden relative text-[#e6edf3] select-none">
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

        <div className="flex items-center gap-3 text-[11px]">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#30d158] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#30d158] animate-pulse" />
            Available
          </span>
          <Wifi className="w-3.5 h-3.5 text-white/80 hidden sm:block" />
          <BatteryCharging className="w-3.5 h-3.5 text-[#30d158] hidden sm:block" />
          <span className="font-medium">{timeStr}</span>
        </div>
      </header>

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
