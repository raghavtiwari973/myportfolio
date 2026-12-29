import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

interface TerminalLine {
  id: number;
  type: 'input' | 'output' | 'error';
  content: React.ReactNode;
}

interface LinuxTerminalProps {
  onOpenApp?: (app: string) => void;
}

const QUICK_COMMANDS = [
  'help',
  'neofetch',
  'whoami',
  'freelance',
  'skills',
  'experience',
  'education',
  'contact',
  'clear',
];

const FREELANCE_SITES = [
  { name: 'Indore Management Association (IMA)', url: 'https://imaindore.vercel.app/' },
  { name: 'SAPCON Instruments', url: 'https://sapconinstruments.vercel.app/' },
  { name: 'K2B Gifting Solution', url: 'https://key2brand.netlify.app/' },
  { name: 'Titli — Sustainable Events & Giftings', url: 'https://titlii.netlify.app/' },
  { name: 'Priyanka Dubey — Nutrition Expert', url: 'https://priyankadubey.vercel.app/' },
];

const ALL_COMMANDS = [
  'help',
  'whoami',
  'neofetch',
  'ls',
  'cat',
  'freelance',
  'projects',
  'skills',
  'experience',
  'education',
  'contact',
  'open',
  'pwd',
  'uname',
  'date',
  'clear',
];

const LinuxTerminal: React.FC<LinuxTerminalProps> = ({ onOpenApp }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'output',
      content: (
        <div className="space-y-1 text-emerald-300">
          <p className="font-bold">macOS Terminal — zsh (Raghav&apos;s MacBook Pro)</p>
          <p className="text-gray-300">
            Type <span className="text-cyan-300 font-semibold">help</span> or click any quick command below to explore Raghav&apos;s portfolio.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const pushLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: nextIdRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const promptLine: Omit<TerminalLine, 'id'> = {
      type: 'input',
      content: (
        <span>
          <span className="text-emerald-400 font-semibold">raghav@MacBook-Pro</span>
          <span className="text-white">:</span>
          <span className="text-cyan-400 font-semibold">~</span>
          <span className="text-white">% {trimmed}</span>
        </span>
      ),
    };

    if (!trimmed) {
      pushLines([promptLine]);
      return;
    }

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(' ').toLowerCase();

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    let output: React.ReactNode = null;
    let isError = false;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-gray-200">
            <p className="text-cyan-300 font-semibold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 pl-2">
              <div><span className="text-emerald-400">whoami</span> — Developer profile &amp; role</div>
              <div><span className="text-emerald-400">neofetch</span> — System &amp; portfolio specs</div>
              <div><span className="text-emerald-400">freelance</span> — Live client websites (5)</div>
              <div><span className="text-emerald-400">projects</span> — AI &amp; DevOps projects</div>
              <div><span className="text-emerald-400">skills</span> — Tech stack &amp; tools</div>
              <div><span className="text-emerald-400">experience</span> — Work &amp; leadership</div>
              <div><span className="text-emerald-400">education</span> — Academic background</div>
              <div><span className="text-emerald-400">contact</span> — Socials &amp; links</div>
              <div><span className="text-emerald-400">ls</span> / <span className="text-emerald-400">cat &lt;file&gt;</span> — Inspect virtual files</div>
              <div><span className="text-emerald-400">open &lt;app&gt;</span> — Launch GUI window</div>
              <div><span className="text-emerald-400">clear</span> — Clear terminal screen</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="space-y-1 text-gray-200">
            <p className="text-cyan-300 font-bold">Raghav Tiwari</p>
            <p>Freelance AI Developer &amp; Digital Solutions Consultant</p>
            <p className="text-gray-400">
              Specializing in websites, portfolios, DevOps automation (Docker, Kubernetes, Jenkins), and AI-assisted development.
            </p>
          </div>
        );
        break;

      case 'neofetch':
        output = (
          <div className="flex flex-col sm:flex-row gap-4 text-xs sm:text-sm py-1">
            <pre className="text-cyan-400 leading-tight font-mono shrink-0">
{`   ____             __                ____  _____
  / __ \\____ _____ / /_  ____ __   __/ __ \\/ ___/
 / /_/ / __ \`/ __ \`/ __ \\/ __ \`/ | / / / / /\\__ \\ 
/ _, _/ /_/ / /_/ / / / / /_/ /| |/ / /_/ /___/ / 
/_/ |_|\\__,_/\\__, /_/ /_/\\__,_/ |___/\\____//____/  
            /____/                                `}
            </pre>
            <div className="space-y-0.5 text-gray-200">
              <p><span className="text-emerald-400 font-bold">raghav</span>@<span className="text-emerald-400 font-bold">raghavos</span></p>
              <p className="text-gray-500">--------------------</p>
              <p><span className="text-cyan-300">OS:</span> macOS Sequoia (RaghavOS)</p>
              <p><span className="text-cyan-300">Role:</span> Freelance AI &amp; Full-Stack Dev</p>
              <p><span className="text-cyan-300">Education:</span> MCA (2026-2028) • BCA</p>
              <p><span className="text-cyan-300">Client Sites:</span> 5 Live Deployments</p>
              <p><span className="text-cyan-300">Stack:</span> Python, React, Docker, K8s</p>
              <p><span className="text-cyan-300">Status:</span> <span className="text-emerald-400">Available for Freelance</span></p>
            </div>
          </div>
        );
        break;

      case 'ls':
        output = (
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="text-cyan-300 font-semibold">freelance_sites/</span>
            <span className="text-cyan-300 font-semibold">projects/</span>
            <span className="text-cyan-300 font-semibold">certificates/</span>
            <span className="text-gray-200">about.txt</span>
            <span className="text-gray-200">skills.json</span>
            <span className="text-gray-200">experience.log</span>
            <span className="text-gray-200">education.txt</span>
            <span className="text-gray-200">contact.txt</span>
          </div>
        );
        break;

      case 'cat':
        if (arg === 'about.txt') {
          output = 'Raghav Tiwari — Freelance AI Developer & Digital Solutions Consultant. Building modern client websites, portfolios, and DevOps/AI automation tools.';
        } else if (arg === 'skills.json') {
          output = JSON.stringify(
            {
              languages: ['Python', 'TypeScript', 'JavaScript'],
              frontend: ['React', 'Tailwind CSS', 'Vite'],
              devops: ['Docker', 'Kubernetes', 'Jenkins', 'GitOps / Argo CD'],
              cloud: ['AWS', 'Firebase', 'Vercel', 'Netlify'],
            },
            null,
            2
          );
        } else if (arg === 'experience.log') {
          output = (
            <div className="space-y-1">
              <p>[2025 - Present] Freelance AI Developer &amp; Digital Solutions Consultant @ Self-Employed</p>
              <p>[Feb 2026 - Apr 2026] Intern @ Indore Management Association (IMA)</p>
            </div>
          );
        } else if (arg === 'education.txt') {
          output = (
            <div className="space-y-1">
              <p>• MCA — Indore International College (2026 - 2028)</p>
              <p>• BCA — Renaissance University, Indore (2022 - 2025)</p>
              <p>• Arth 4.0 Learner — ARTH The School of Technologies</p>
              <p>• Higher Secondary — Mastermind Convent School (2021 - 2022)</p>
            </div>
          );
        } else if (arg === 'contact.txt') {
          output = (
            <div className="space-y-1">
              <p>Portfolio: https://raghavtiwari.netlify.app/</p>
              <p>Instagram: https://instagram.com/theraghavtiwari973</p>
              <p>GitHub: https://github.com/raghavtiwari974</p>
            </div>
          );
        } else {
          isError = true;
          output = `cat: ${args[0] || '<missing file>'}: No such file or directory. Try "ls" first.`;
        }
        break;

      case 'freelance':
        output = (
          <div className="space-y-1.5">
            <p className="text-cyan-300 font-semibold">Live Freelancing Websites ({FREELANCE_SITES.length}):</p>
            {FREELANCE_SITES.map((s, idx) => (
              <div key={s.url} className="flex flex-wrap items-center gap-2 pl-2">
                <span className="text-emerald-400">[{idx + 1}]</span>
                <span className="text-white">{s.name}</span>
                <span className="text-gray-500">→</span>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 underline hover:text-cyan-300"
                >
                  {s.url}
                </a>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-1 text-gray-200">
            <p className="text-cyan-300 font-semibold">Featured Engineering Projects:</p>
            <p>• CI/CD Pipeline (Git, Jenkins, Docker, Kubernetes)</p>
            <p>• Google Search Engine - Intelio (Python, Streamlit)</p>
            <p>• Dockerized Linear Regression (Python, scikit-learn, Docker)</p>
            <p>• Senso AI Emotional Support Chatbot (Python, Gemini API, Gradio)</p>
            <p>• DevOps Automation Menu using Python</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1 text-gray-200">
            <p className="text-cyan-300 font-semibold">Core Skills &amp; Stack:</p>
            <p>Python • Docker • Jenkins • Kubernetes • GitHub • Firebase • React • TypeScript • Tailwind CSS</p>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-2 text-gray-200">
            <div>
              <p className="text-emerald-400 font-semibold">Freelance AI Developer &amp; Digital Solutions Consultant (2025 - Present)</p>
              <p className="text-gray-400 pl-2">Built websites, portfolios, and AI-assisted digital solutions for corporate &amp; individual clients.</p>
            </div>
            <div>
              <p className="text-emerald-400 font-semibold">Intern — Indore Management Association (Feb 2026 - Apr 2026)</p>
              <p className="text-gray-400 pl-2">Created marketing portfolio, lead generation strategies, and outreach campaigns.</p>
            </div>
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-1 text-gray-200">
            <p>• Master of Computer Applications (MCA) — Indore International College (2026 - 2028)</p>
            <p>• Bachelor of Computer Applications (BCA) — Renaissance University (2022 - 2025)</p>
            <p>• Arth 4.0 Learner — ARTH The School of Technologies</p>
            <p>• Higher Secondary — Mastermind Convent School (2021 - 2022)</p>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1">
            <p>Instagram: <a href="https://instagram.com/theraghavtiwari973" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">@theraghavtiwari973</a></p>
            <p>GitHub: <a href="https://github.com/raghavtiwari974" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">github.com/raghavtiwari974</a></p>
            <p>Tip: Run <span className="text-emerald-400">open contact</span> to open the Mail composer.</p>
          </div>
        );
        break;

      case 'open':
        if (onOpenApp && arg) {
          const map: Record<string, string> = {
            welcome: 'welcome',
            home: 'welcome',
            about: 'welcome',
            freelance: 'freelance',
            sites: 'freelance',
            projects: 'projects',
            skills: 'skills',
            journey: 'journey',
            experience: 'journey',
            education: 'journey',
            certs: 'certs',
            certificates: 'certs',
            contact: 'contact',
            themes: 'themes',
          };
          const target = map[arg];
          if (target) {
            onOpenApp(target);
            output = <span className="text-emerald-400">Launching {target} window...</span>;
          } else {
            isError = true;
            output = `open: unknown app "${arg}". Try: freelance, projects, skills, journey, certs, contact, themes`;
          }
        } else {
          isError = true;
          output = 'Usage: open <app> (e.g., open freelance, open projects, open themes)';
        }
        break;

      case 'pwd':
        output = '/home/raghav/portfolio';
        break;

      case 'uname':
        output = 'RaghavOS 98 x86_64 GNU/Linux (Web Edition)';
        break;

      case 'date':
        output = new Date().toString();
        break;

      case 'echo':
        output = args.join(' ');
        break;

      default:
        isError = true;
        output = `bash: ${cmd}: command not found. Type "help" to see available commands.`;
    }

    pushLines([promptLine, { type: isError ? 'error' : 'output', content: output }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const lower = input.trim().toLowerCase();
      if (!lower) return;
      const match = ALL_COMMANDS.find((c) => c.startsWith(lower));
      if (match) setInput(match);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="min-h-full bg-[#0a0f14] text-gray-100 font-mono text-xs sm:text-sm flex flex-col cursor-text"
    >
      {/* Quick Command Bar */}
      <div className="sticky top-0 z-10 bg-[#111821] border-b border-gray-800 px-3 py-2 flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mr-1">
          <TerminalIcon className="w-3.5 h-3.5" />
          Quick Run:
        </span>
        {QUICK_COMMANDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(q);
            }}
            className="px-2 py-0.5 rounded bg-gray-800 hover:bg-emerald-600/30 border border-gray-700 hover:border-emerald-400 text-[11px] text-cyan-300 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Terminal Output */}
      <div className="flex-1 p-4 space-y-2.5 whitespace-pre-wrap break-words">
        {lines.map((line) => (
          <div
            key={line.id}
            className={line.type === 'error' ? 'text-rose-400' : 'text-gray-200'}
          >
            {line.content}
          </div>
        ))}

        {/* Active Input Prompt */}
        <div className="flex items-center gap-1.5 pt-1">
          <span className="shrink-0">
            <span className="text-emerald-400 font-semibold">raghav@MacBook-Pro</span>
            <span className="text-white">:</span>
            <span className="text-cyan-400 font-semibold">~</span>
            <span className="text-white">%</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            aria-label="Linux terminal command input"
            placeholder="type 'help' or 'neofetch'..."
            className="flex-1 bg-transparent text-white outline-none caret-emerald-400 placeholder:text-gray-600"
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default LinuxTerminal;
