import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  User,
  Compass,
  Folder,
  Settings,
  FileText,
  Award,
  Mail,
  Terminal,
  ExternalLink,
  Download,
  CornerDownLeft,
} from 'lucide-react';

interface SpotlightItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: React.FC<{ className?: string }>;
  action: () => void;
}

interface SpotlightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (appId: 'welcome' | 'freelance' | 'projects' | 'skills' | 'journey' | 'certs' | 'contact' | 'terminal') => void;
}

const SpotlightModal: React.FC<SpotlightModalProps> = ({ isOpen, onClose, onOpenApp }) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: SpotlightItem[] = [
    {
      id: 'app-welcome',
      title: 'About Me',
      subtitle: 'Overview, bio, and system report',
      category: 'Application',
      icon: User,
      action: () => onOpenApp('welcome'),
    },
    {
      id: 'app-freelance',
      title: 'Safari — Freelancing Projects',
      subtitle: 'Preview all 5 live client websites',
      category: 'Application',
      icon: Compass,
      action: () => onOpenApp('freelance'),
    },
    {
      id: 'app-projects',
      title: 'Finder — Projects & Blogs',
      subtitle: 'Major DevOps, AI, and Python projects',
      category: 'Application',
      icon: Folder,
      action: () => onOpenApp('projects'),
    },
    {
      id: 'app-skills',
      title: 'System Settings — Skills',
      subtitle: 'Python, Docker, Jenkins, Kubernetes, GitHub, Firebase',
      category: 'Application',
      icon: Settings,
      action: () => onOpenApp('skills'),
    },
    {
      id: 'app-journey',
      title: 'Notes — Career & Education',
      subtitle: 'Experience & academic timeline',
      category: 'Application',
      icon: FileText,
      action: () => onOpenApp('journey'),
    },
    {
      id: 'app-certs',
      title: 'Certificates',
      subtitle: '18 verified DevOps, Cloud & AI certificates',
      category: 'Application',
      icon: Award,
      action: () => onOpenApp('certs'),
    },
    {
      id: 'app-contact',
      title: 'Mail — Contact Raghav',
      subtitle: 'Send a message or copy email',
      category: 'Application',
      icon: Mail,
      action: () => onOpenApp('contact'),
    },
    {
      id: 'app-terminal',
      title: 'Terminal (zsh)',
      subtitle: 'Run commands: neofetch, freelance, ls, cat',
      category: 'Application',
      icon: Terminal,
      action: () => onOpenApp('terminal'),
    },
    {
      id: 'site-ima',
      title: 'Indore Management Association (IMA)',
      subtitle: 'https://imaindore.vercel.app/',
      category: 'Client Website',
      icon: ExternalLink,
      action: () => window.open('https://imaindore.vercel.app/', '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'site-sapcon',
      title: 'SAPCON Instruments',
      subtitle: 'https://sapconinstruments.vercel.app/',
      category: 'Client Website',
      icon: ExternalLink,
      action: () => window.open('https://sapconinstruments.vercel.app/', '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'site-k2b',
      title: 'K2B Gifting Solution (Key2Brand)',
      subtitle: 'https://key2brand.netlify.app/',
      category: 'Client Website',
      icon: ExternalLink,
      action: () => window.open('https://key2brand.netlify.app/', '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'site-titli',
      title: 'Titli — Sustainable Events & Giftings',
      subtitle: 'https://titlii.netlify.app/',
      category: 'Client Website',
      icon: ExternalLink,
      action: () => window.open('https://titlii.netlify.app/', '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'site-priyanka',
      title: 'Priyanka Dubey — Nutrition Expert',
      subtitle: 'https://priyankadubey.vercel.app/',
      category: 'Client Website',
      icon: ExternalLink,
      action: () => window.open('https://priyankadubey.vercel.app/', '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'action-resume',
      title: 'Download Resume (PDF)',
      subtitle: 'Raghav_Tiwari_CV.pdf',
      category: 'Document',
      icon: Download,
      action: () => {
        const a = document.createElement('a');
        a.href = '/Raghav_Tiwari_CV.pdf';
        a.download = 'Raghav_Tiwari_CV.pdf';
        a.click();
      },
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
    : items.slice(0, 8);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].action();
      onClose();
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[10000] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[14vh] p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl overflow-hidden bg-[#1c2028]/95 backdrop-blur-2xl border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-5 h-5 text-[#9ca3af] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Spotlight Search — apps, client sites, skills, resume..."
            className="flex-1 bg-transparent text-[#e6edf3] text-sm sm:text-base outline-none placeholder:text-[#6b7280]"
          />
          <kbd className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-[#9ca3af] font-mono">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="text-center text-xs text-[#9ca3af] py-8">
              No results found for &ldquo;{query}&rdquo;
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors ${
                    isSelected ? 'bg-[#2563eb] text-white' : 'text-[#e6edf3] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/20' : 'bg-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium truncate">{item.title}</p>
                      <p
                        className={`text-[11px] truncate ${
                          isSelected ? 'text-blue-100' : 'text-[#9ca3af]'
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-[#9ca3af]'
                      }`}
                    >
                      {item.category}
                    </span>
                    {isSelected && <CornerDownLeft className="w-3.5 h-3.5 opacity-80" />}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default SpotlightModal;
