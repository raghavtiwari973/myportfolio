import React, { useState, useEffect } from 'react';
import {
  Home,
  Globe,
  FolderGit2,
  Cpu,
  Briefcase,
  Award,
  Mail,
  Sparkles,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const navItems: NavItem[] = [
  { id: 'hero-section', label: 'Home', icon: Home },
  { id: 'freelance-projects-section', label: 'Freelance', icon: Globe },
  { id: 'projects-section', label: 'Projects', icon: FolderGit2 },
  { id: 'skills-section', label: 'Skills', icon: Cpu },
  { id: 'journey-hub', label: 'Journey', icon: Briefcase },
  { id: 'certifications-section', label: 'Certs', icon: Award },
  { id: 'contact-section', label: 'Contact', icon: Mail },
];

const NavbarHUD: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero-section');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Minimal Top Status Bar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-gray-900/75 backdrop-blur-xl border-b border-gray-800/80">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => scrollTo('hero-section')}
            className="flex items-center gap-2.5 group text-left"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center font-black text-sm text-white shadow-[0_0_14px_rgba(34,211,238,0.4)] group-hover:scale-105 transition-transform">
              RT
            </span>
            <span className="font-bold text-sm md:text-base text-white tracking-tight hidden sm:inline">
              Raghav Tiwari
            </span>
          </button>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800/90 border border-emerald-500/30 text-xs text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Available for Freelance
            </div>

            <button
              onClick={() => scrollTo('freelance-projects-section')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              5 Live Client Sites
            </button>

            <button
              onClick={() => scrollTo('contact-section')}
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold hover:from-cyan-600 hover:to-purple-700 transition-all shadow-[0_0_16px_rgba(34,211,238,0.25)]"
            >
              Hire Me
            </button>
          </div>
        </div>

        {/* Scroll Progress Rail */}
        <div className="h-[2px] w-full bg-gray-800/80">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-yellow-300 transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Floating Bottom Cyber HUD Dock */}
      <nav
        aria-label="Portfolio sections"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]"
      >
        <div className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-full bg-gray-900/85 backdrop-blur-xl border border-cyan-500/30 shadow-[0_8px_32px_rgba(0,0,0,0.6),0_0_24px_rgba(34,211,238,0.15)] overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all duration-300 shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_16px_rgba(34,211,238,0.4)] scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/80'
                }`}
                title={item.label}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className={`${isActive ? 'inline' : 'hidden md:inline'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default NavbarHUD;
