import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, Zap, Globe, Download, Instagram, Monitor, CheckCircle } from 'lucide-react';
import profileImg from './img.jpg';

interface HeroProps {
  onOpenApp?: (appId: 'freelance' | 'projects' | 'contact' | 'terminal') => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenApp }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [activeTab, setActiveTab] = useState<'general' | 'specs'>('general');

  const toRotate = [
    'Full Stack Developer',
    'Python Developer',
    'AWS',
    'DevOps',
  ];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % toRotate.length;
      const fullText = toRotate[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="hero-section" className="p-4 sm:p-6 bg-[#14171c] text-[#e6edf3] min-h-full">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#1e232c] px-4 py-3 rounded-t-xl border border-white/10 mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Monitor className="w-5 h-5 text-sky-400" />
            <span className="font-semibold text-sm sm:text-base tracking-wide text-[#e6edf3]">
              Overview — Raghav Tiwari
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Available for Work
          </span>
        </div>

        {/* Classic Windows Property Tabs */}
        <div className="flex items-end gap-1 px-1">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 py-1.5 text-xs font-bold border-2 rounded-t ${
              activeTab === 'general'
                ? 'bg-gray-800 text-cyan-300 border-t-white/60 border-l-white/60 border-r-gray-700 border-b-gray-800 -mb-[2px] pb-2 z-10'
                : 'bg-gray-900 text-gray-400 border-gray-700 hover:text-white'
            }`}
          >
            General
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-4 py-1.5 text-xs font-bold border-2 rounded-t ${
              activeTab === 'specs'
                ? 'bg-gray-800 text-cyan-300 border-t-white/60 border-l-white/60 border-r-gray-700 border-b-gray-800 -mb-[2px] pb-2 z-10'
                : 'bg-gray-900 text-gray-400 border-gray-700 hover:text-white'
            }`}
          >
            System Specs
          </button>
        </div>

        {/* Tab Body */}
        <div className="bg-gray-800 border-2 border-t-white/50 border-l-white/50 border-r-gray-700 border-b-gray-700 p-5 sm:p-8">
          {activeTab === 'general' ? (
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Left: Beveled Windows Picture Frame */}
              <div className="shrink-0 flex flex-col items-center gap-3">
                <div className="p-1.5 bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-[#404040] border-b-[#404040] shadow-xl">
                  <img
                    src={profileImg}
                    alt="Raghav Tiwari"
                    className="w-44 h-44 sm:w-52 sm:h-52 object-cover border-2 border-t-[#404040] border-l-[#404040] border-r-white border-b-white"
                  />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-300">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Indore, India • Remote</span>
                </div>
              </div>

              {/* Right: System Identity & Actions */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div>
                  <p className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
                    Registered User:
                  </p>
                  <h1 className="text-3xl sm:text-5xl font-bold text-[#f0f6fc]">
                    Raghav Tiwari
                  </h1>
                  <div className="text-lg sm:text-xl text-gray-200 font-mono mt-2 h-8">
                    <span className="text-emerald-400">&gt; </span>
                    <span className="border-r-2 border-cyan-400 pr-1">{text}</span>
                  </div>
                </div>

                <div className="bg-gray-900/80 border border-gray-700 p-4 text-sm text-gray-300 leading-relaxed">
                  From backend logic to user experience, I bring digital ideas to life using automation, code, and creative strategy.
                </div>

                {/* Quick Launch Windows Buttons */}
                <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-1">
                  <button
                    onClick={() => onOpenApp?.('freelance')}
                    className="px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 shadow-sm"
                  >
                    <Globe className="w-4 h-4" />
                    Open Freelance Sites (5)
                  </button>
                  <button
                    onClick={() => onOpenApp?.('projects')}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-xs sm:text-sm font-semibold border border-gray-500 transition-all flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4 text-yellow-300" />
                    My Projects
                  </button>
                  <a
                    href="/Raghav_Tiwari_CV.pdf"
                    download
                    className="px-4 py-2 bg-gray-900 hover:bg-gray-700 text-cyan-300 text-xs sm:text-sm font-semibold border border-cyan-500/60 transition-all flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                </div>

                {/* Social Links Bar */}
                <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2 border-t border-gray-700/80">
                  <a
                    href="https://github.com/raghavtiwari974"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-700 text-xs text-gray-200 hover:text-cyan-300 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/theraghavtiwari973/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-700 text-xs text-gray-200 hover:text-cyan-300 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/theraghavtiwari973"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-700 text-xs text-gray-200 hover:text-cyan-300 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    Instagram
                  </a>
                  <button
                    onClick={() => onOpenApp?.('contact')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-700 text-xs text-gray-200 hover:text-cyan-300 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-900/90 border border-gray-700 p-4 space-y-2">
                  <p className="text-xs font-mono text-cyan-400 uppercase">System</p>
                  <p className="font-semibold text-white">RaghavOS 98 Portfolio Edition</p>
                  <p className="text-gray-400 text-xs">Freelance AI Developer &amp; Digital Solutions Consultant</p>
                </div>
                <div className="bg-gray-900/90 border border-gray-700 p-4 space-y-2">
                  <p className="text-xs font-mono text-cyan-400 uppercase">Education</p>
                  <p className="font-semibold text-white">MCA (2026 - 2028)</p>
                  <p className="text-gray-400 text-xs">BCA — Renaissance University (2022 - 2025)</p>
                </div>
                <div className="bg-gray-900/90 border border-gray-700 p-4 space-y-2">
                  <p className="text-xs font-mono text-cyan-400 uppercase">Client Deployments</p>
                  <p className="font-semibold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4" /> 5 Live Websites Deployed
                  </p>
                  <p className="text-gray-400 text-xs">IMA Indore, SAPCON, Key2Brand, Titli, Priyanka Dubey</p>
                </div>
                <div className="bg-gray-900/90 border border-gray-700 p-4 space-y-2">
                  <p className="text-xs font-mono text-cyan-400 uppercase">Shell Access</p>
                  <p className="font-semibold text-white">Bash Terminal Available</p>
                  <button
                    onClick={() => onOpenApp?.('terminal')}
                    className="text-xs text-cyan-300 underline hover:text-cyan-200"
                  >
                    Launch Terminal.app →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
