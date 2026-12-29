import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Globe,
  Maximize2,
  X,
  Monitor,
  Smartphone,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Home,
  Star,
} from 'lucide-react';

export interface FreelanceProject {
  id: number;
  title: string;
  client: string;
  category: string;
  description: string;
  highlights: string[];
  url: string;
  technologies: string[];
  previewImage?: string;
}

const freelanceProjects: FreelanceProject[] = [
  {
    id: 1,
    title: 'Indore Management Association (IMA)',
    client: 'Indore Management Association',
    category: 'Organization Website',
    description:
      'Official digital presence for IMA — a leading business management association in Indore fostering excellence and innovation since 1963.',
    highlights: ['Membership & event showcase UI', 'Fast Vercel edge deployment'],
    url: 'https://imaindore.vercel.app/',
    technologies: ['React', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 2,
    title: 'SAPCON Instruments',
    client: 'SAPCON Instruments',
    category: 'Corporate Website',
    description:
      'Corporate web platform for an industrial instrumentation company specializing in level measurement, speed monitoring, and process measurement solutions.',
    highlights: ['Industrial product catalog layout', 'B2B inquiry & technical specs'],
    url: 'https://sapconinstruments.vercel.app/',
    technologies: ['React', 'TypeScript', 'Modern UI'],
  },
  {
    id: 3,
    title: 'K2B Gifting Solution',
    client: 'Key2Brand',
    category: 'Corporate Gifting',
    description:
      'Thoughtfully curated corporate gifting showcase designed to help businesses appreciate employees, delight clients, and create lasting impressions.',
    highlights: ['Curated gifting collection grid', 'Mobile-first responsive design'],
    url: 'https://key2brand.netlify.app/',
    technologies: ['Web Design', 'Interactive Catalog', 'Responsive UI'],
  },
  {
    id: 4,
    title: 'Titli — Sustainable Events & Giftings',
    client: 'Titli Studio',
    category: 'Events & Gifting Studio',
    description:
      'Brand website for a sustainable event planning and gifting studio creating intentional, zero-waste celebrations and locally sourced gifts.',
    highlights: ['Eco-brand storytelling layout', 'Wedding & corporate gala showcase'],
    url: 'https://titlii.netlify.app/',
    technologies: ['React', 'Brand Storytelling', 'Tailwind CSS'],
  },
  {
    id: 5,
    title: 'Priyanka Dubey — Nutrition Expert',
    client: 'Priyanka Dubey',
    category: 'Personal Portfolio',
    description:
      'Personal brand and consultation website for a nutrition expert, highlighting wellness programs, expertise, and client inquiries.',
    highlights: ['Consultation & program sections', 'Clean personal branding UI'],
    url: 'https://priyankadubey.vercel.app/',
    technologies: ['React', 'Portfolio Design', 'Responsive UI'],
  },
];

const FreelanceProjects: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | 'all'>('all');
  const [previewProject, setPreviewProject] = useState<FreelanceProject | null>(null);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (previewProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [previewProject]);

  const formatDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  };

  const activeSite =
    selectedId === 'all'
      ? null
      : freelanceProjects.find((p) => p.id === selectedId) || null;

  const visibleProjects =
    selectedId === 'all'
      ? freelanceProjects
      : freelanceProjects.filter((p) => p.id === selectedId);

  return (
    <section id="freelance-projects-section" className="bg-gray-900 text-white min-h-full flex flex-col">
      {/* Internet Explorer Navigation & Address Toolbar */}
      <div className="sticky top-0 z-20 bg-gray-800 border-b border-gray-700 p-2.5 space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSelectedId('all')}
              title="All Sites (Home)"
              className="p-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-600 text-gray-300"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              disabled
              className="p-1.5 bg-gray-900 border border-gray-700 text-gray-600 cursor-not-allowed"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setSelectedId(selectedId)}
              title="Refresh"
              className="p-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-600 text-gray-300"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setSelectedId('all')}
              title="Home (All 5 Sites)"
              className="p-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-600 text-cyan-300"
            >
              <Home className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Address Bar */}
          <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-gray-900 border border-gray-600 px-2.5 py-1 text-xs">
            <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="text-gray-400 shrink-0">Address:</span>
            <span className="text-cyan-300 font-mono truncate">
              {activeSite ? activeSite.url : 'safari://raghavos/freelancing-projects (All 5 Live Homepages)'}
            </span>
          </div>

          {activeSite && (
            <a
              href={activeSite.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-bold flex items-center gap-1.5 border border-white/20"
            >
              Go
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        {/* IE Favorites Bar (Quick Links to all 5 client sites) */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs pt-1 border-t border-gray-700/80">
          <span className="inline-flex items-center gap-1 text-[11px] text-yellow-300 font-semibold mr-1">
            <Star className="w-3 h-3 fill-yellow-300" />
            Favorites:
          </span>
          <button
            onClick={() => setSelectedId('all')}
            className={`px-2.5 py-0.5 border text-[11px] font-semibold transition-colors ${
              selectedId === 'all'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-500'
            }`}
          >
            All 5 Homepages
          </button>
          {freelanceProjects.map((site) => (
            <button
              key={site.id}
              onClick={() => setSelectedId(site.id)}
              className={`px-2.5 py-0.5 border text-[11px] font-medium transition-colors truncate max-w-[160px] ${
                selectedId === site.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-semibold'
                  : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-500'
              }`}
            >
              {formatDomain(site.url)}
            </button>
          ))}
        </div>
      </div>

      {/* IE Browser Viewport */}
      <div className="p-4 sm:p-6 flex-1">
        <div
          className={`grid gap-6 ${
            visibleProjects.length === 1 ? 'grid-cols-1 max-w-4xl mx-auto' : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {visibleProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-gray-800/85 border-2 border-gray-700 hover:border-cyan-400 transition-colors flex flex-col overflow-hidden shadow-lg"
            >
              {/* Sub-frame Browser Bar */}
              <div className="bg-gray-900 px-3 py-2 border-b border-gray-700 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-mono text-[10px]">
                    0{index + 1}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-cyan-300 font-mono truncate"
                  >
                    {project.url}
                  </a>
                </div>
                <button
                  onClick={() => {
                    setDeviceMode('desktop');
                    setPreviewProject(project);
                  }}
                  className="p-1 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-gray-300 hover:text-cyan-300 shrink-0"
                  title="Expand Interactive View"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Live Homepage Preview */}
              <div className="relative w-full aspect-[16/10] bg-gray-950 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-xs">
                  Loading homepage...
                </div>
                <iframe
                  src={project.url}
                  title={`${project.title} Homepage`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-popups"
                  className="w-[250%] h-[250%] origin-top-left scale-[0.4] border-0 pointer-events-none bg-white"
                />

                <div className="absolute inset-0 bg-gray-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setDeviceMode('desktop');
                      setPreviewProject(project);
                    }}
                    className="px-3.5 py-1.5 bg-gray-900 border border-cyan-400 text-cyan-300 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Interactive Mode
                  </button>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Visit Site
                  </a>
                </div>
              </div>

              {/* Details */}
              <div className="p-4 space-y-2.5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono text-cyan-400 uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="space-y-1 text-[11px] text-sky-300/90">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="text-emerald-400">✓</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-gray-900 border border-gray-700 text-[11px] text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 pt-2">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Visit Live Website
                  </a>
                  <button
                    onClick={() => {
                      setDeviceMode('desktop');
                      setPreviewProject(project);
                    }}
                    className="px-3.5 py-2 bg-gray-900 hover:bg-gray-700 border border-cyan-500/60 text-cyan-300 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Interactive Modal */}
      {previewProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[99999] p-4"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="bg-gray-900 w-full max-w-6xl h-[88vh] flex flex-col overflow-hidden border-2 border-gray-600 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-gray-800 border-b border-gray-700 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 min-w-0">
                <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-sm font-bold text-white truncate">{previewProject.title}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setDeviceMode('desktop')}
                  className={`p-1.5 border ${
                    deviceMode === 'desktop'
                      ? 'bg-cyan-500 text-white border-cyan-400'
                      : 'bg-gray-700 text-gray-300 border-gray-600'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeviceMode('mobile')}
                  className={`p-1.5 border ${
                    deviceMode === 'mobile'
                      ? 'bg-cyan-500 text-white border-cyan-400'
                      : 'bg-gray-700 text-gray-300 border-gray-600'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                </button>
                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Tab
                </a>
                <button
                  onClick={() => setPreviewProject(null)}
                  className="p-1.5 hover:bg-red-500 text-gray-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-gray-950 flex items-center justify-center p-3 overflow-hidden">
              <iframe
                src={previewProject.url}
                title={`${previewProject.title} Interactive Preview`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                className={`bg-white border border-gray-700 h-full transition-all duration-300 ${
                  deviceMode === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
                }`}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FreelanceProjects;
