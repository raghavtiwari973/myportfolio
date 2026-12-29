import React, { useState } from 'react';
import { Sparkles, Send, ArrowUpRight, X } from 'lucide-react';

type AppId = 'welcome' | 'freelance' | 'projects' | 'skills' | 'journey' | 'certs' | 'contact' | 'terminal';

interface AskAIPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (appId: AppId) => void;
}

interface QAResponse {
  answer: string;
  actionLabel?: string;
  actionApp?: AppId;
}

const QUICK_PROMPTS = [
  'Why hire Raghav?',
  'Show freelance client work',
  'DevOps & AI stack?',
  'Education & availability?',
];

const getAnswer = (question: string): QAResponse => {
  const q = question.toLowerCase();

  if (q.includes('freelance') || q.includes('client') || q.includes('website') || q.includes('work')) {
    return {
      answer:
        'Raghav has delivered 5 live client websites: Indore Management Association (IMA), SAPCON Instruments, Key2Brand Gifting, Titli Studio, and Priyanka Dubey. Every site is live and previewable directly in Safari.',
      actionLabel: 'Open Safari (5 Live Sites)',
      actionApp: 'freelance',
    };
  }

  if (q.includes('devops') || q.includes('docker') || q.includes('k8s') || q.includes('kubernetes') || q.includes('stack') || q.includes('skill') || q.includes('ai')) {
    return {
      answer:
        'Core stack: Python, React, TypeScript, Docker (including DIND & Flask containers), Jenkins CI/CD, Kubernetes, GitOps/Argo CD, AWS, and Gemini/LangChain AI tooling — backed by 18 LinuxWorld certifications.',
      actionLabel: 'Open Projects in Finder',
      actionApp: 'projects',
    };
  }

  if (q.includes('edu') || q.includes('college') || q.includes('avail') || q.includes('mca') || q.includes('bca') || q.includes('hire') || q.includes('why')) {
    return {
      answer:
        'Raghav is pursuing his MCA (2026–2028) after completing his BCA at Renaissance University, with hands-on freelance delivery, an IMA internship, and 30+ DevOps/AI builds. He is immediately available for full-time roles and freelance projects.',
      actionLabel: 'Open Career & Education',
      actionApp: 'journey',
    };
  }

  if (q.includes('cert') || q.includes('aws') || q.includes('linux')) {
    return {
      answer:
        'He holds 18 verified training certificates from LinuxWorld (Red Hat Partner) covering AWS DevOps, Argo CD GitOps, Ansible, Terraform, Docker, Kubernetes (EKS), Python, and Machine Learning.',
      actionLabel: 'View Certificates',
      actionApp: 'certs',
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
    return {
      answer:
        'You can reach Raghav at raghavtiwari972003@email.com or +91 9993800465 (Remote / Indore, India). Same-day response.',
      actionLabel: 'Open Mail Composer',
      actionApp: 'contact',
    };
  }

  return {
    answer:
      'Raghav Tiwari is a Freelance AI Developer & Full-Stack/DevOps Engineer with 5 live client websites, 30+ technical projects, and 18 verified certifications. Ask about his freelance work, DevOps stack, or certificates!',
    actionLabel: 'Open About Me',
    actionApp: 'welcome',
  };
};

const AskAIPopover: React.FC<AskAIPopoverProps> = ({ isOpen, onClose, onOpenApp }) => {
  const [input, setInput] = useState('');
  const [activePrompt, setActivePrompt] = useState<string>('Why hire Raghav?');
  const [response, setResponse] = useState<QAResponse>(() => getAnswer('Why hire Raghav?'));

  if (!isOpen) return null;

  const ask = (q: string) => {
    if (!q.trim()) return;
    setActivePrompt(q);
    setResponse(getAnswer(q));
    setInput('');
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-[9999]">
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed top-9 right-3 sm:right-28 w-[calc(100vw-24px)] sm:w-80 rounded-2xl bg-[#1c2028]/95 backdrop-blur-2xl border border-white/15 p-4 shadow-2xl space-y-3 text-xs"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-semibold text-[#e6edf3] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            Portfolio Assistant
          </span>
          <button
            onClick={onClose}
            className="text-[#9ca3af] hover:text-white"
            aria-label="Close assistant"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick Interviewer Prompts */}
        <div className="flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => ask(prompt)}
              className={`px-2.5 py-1 rounded-full border text-[11px] transition-colors ${
                activePrompt === prompt
                  ? 'bg-[#2563eb] border-[#2563eb] text-white'
                  : 'bg-white/5 border-white/10 text-[#d1d5db] hover:bg-white/10'
              }`}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Answer Card */}
        <div className="rounded-xl bg-[#14171c] border border-white/10 p-3 space-y-2.5">
          <p className="text-[11px] text-sky-400 font-medium">{activePrompt}</p>
          <p className="text-xs text-[#e6edf3] leading-relaxed">{response.answer}</p>
          {response.actionApp && response.actionLabel && (
            <button
              onClick={() => {
                onOpenApp(response.actionApp!);
                onClose();
              }}
              className="w-full py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              {response.actionLabel}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Custom Question Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-center gap-1.5 bg-[#14171c] border border-white/10 rounded-xl px-2.5 py-1.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about skills, projects, availability..."
            className="flex-1 bg-transparent text-xs text-[#e6edf3] outline-none placeholder:text-[#6b7280]"
          />
          <button
            type="submit"
            className="p-1 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white"
            aria-label="Send question"
          >
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AskAIPopover;
