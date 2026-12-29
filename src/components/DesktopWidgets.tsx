import React from 'react';
import { Globe, Folder, Award, Mail, Download, ExternalLink } from 'lucide-react';
import profileImg from './img.jpg';

interface DesktopWidgetsProps {
  onOpenApp: (appId: 'welcome' | 'freelance' | 'projects' | 'skills' | 'journey' | 'certs' | 'contact' | 'terminal') => void;
}

const CLIENT_SITES = [
  { label: 'IMA Indore', url: 'https://imaindore.vercel.app/' },
  { label: 'SAPCON Instruments', url: 'https://sapconinstruments.vercel.app/' },
  { label: 'Key2Brand Gifting', url: 'https://key2brand.netlify.app/' },
  { label: 'Titli Studio', url: 'https://titlii.netlify.app/' },
  { label: 'Priyanka Dubey', url: 'https://priyankadubey.vercel.app/' },
];

const DesktopWidgets: React.FC<DesktopWidgetsProps> = ({ onOpenApp }) => {
  return (
    <aside className="hidden lg:flex flex-col gap-3 fixed top-12 right-6 z-[5] w-72 pointer-events-auto">
      {/* Availability & Quick Actions Widget */}
      <div className="rounded-2xl bg-[#181b20]/75 backdrop-blur-2xl border border-white/15 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.35)] space-y-3">
        <div className="flex items-center gap-3">
          <img
            src={profileImg}
            alt="Raghav Tiwari"
            className="w-11 h-11 rounded-full object-cover border border-white/20 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#e6edf3] truncate">Raghav Tiwari</p>
            <p className="text-[11px] text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Available for Freelance
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onOpenApp('contact')}
            className="flex-1 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Hire Me
          </button>
          <a
            href="/Raghav_Tiwari_CV.pdf"
            download
            className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 text-[#e6edf3] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
        </div>
      </div>

      {/* Portfolio Stats Widget */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => onOpenApp('freelance')}
          className="rounded-2xl bg-[#181b20]/75 backdrop-blur-2xl border border-white/15 p-3 text-left hover:bg-[#22262e]/85 transition-colors"
        >
          <Globe className="w-4 h-4 text-sky-400 mb-1.5" />
          <p className="text-lg font-bold text-[#e6edf3] leading-none">5</p>
          <p className="text-[10px] text-[#9ca3af] mt-1">Client Sites</p>
        </button>
        <button
          onClick={() => onOpenApp('projects')}
          className="rounded-2xl bg-[#181b20]/75 backdrop-blur-2xl border border-white/15 p-3 text-left hover:bg-[#22262e]/85 transition-colors"
        >
          <Folder className="w-4 h-4 text-blue-400 mb-1.5" />
          <p className="text-lg font-bold text-[#e6edf3] leading-none">30+</p>
          <p className="text-[10px] text-[#9ca3af] mt-1">Projects</p>
        </button>
        <button
          onClick={() => onOpenApp('certs')}
          className="rounded-2xl bg-[#181b20]/75 backdrop-blur-2xl border border-white/15 p-3 text-left hover:bg-[#22262e]/85 transition-colors"
        >
          <Award className="w-4 h-4 text-amber-300 mb-1.5" />
          <p className="text-lg font-bold text-[#e6edf3] leading-none">18</p>
          <p className="text-[10px] text-[#9ca3af] mt-1">Certs</p>
        </button>
      </div>

      {/* Quick Client Links Widget */}
      <div className="rounded-2xl bg-[#181b20]/75 backdrop-blur-2xl border border-white/15 p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[#9ca3af] uppercase tracking-wider">
            Live Client Work
          </span>
          <button
            onClick={() => onOpenApp('freelance')}
            className="text-[11px] text-sky-400 hover:text-sky-300 font-medium"
          >
            Open Safari →
          </button>
        </div>

        <div className="space-y-1">
          {CLIENT_SITES.map((site) => (
            <a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-[#e6edf3] transition-colors"
            >
              <span className="truncate">{site.label}</span>
              <ExternalLink className="w-3 h-3 text-[#9ca3af] shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default DesktopWidgets;
