import React from 'react';
import { Briefcase, Calendar, Award, Bold, Italic, Underline, AlignLeft, FileText } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'Freelance AI Developer & Digital Solutions Consultant',
      company: 'Self-Employed',
      duration: '2025 - Present',
      type: 'EXPERIENCE',
      responsibilities: [
        'Developed websites, portfolios, and digital solutions for professionals and corporate clients.',
        'Leveraged AI-assisted development (Vibe Coding) tools to accelerate project delivery.',
        'Designed branding materials, presentations and marketing assets.',
        'Managed client requirements, project delivery and support while ensuring customer satisfaction.',
      ],
    },
    {
      id: 2,
      role: 'Intern',
      company: 'Indore Management Association',
      duration: 'Feb 2026 - Apr 2026',
      type: 'LEADERSHIP EXPERIENCE',
      responsibilities: [
        'Created a marketing portfolio to help increase membership.',
        'Proposed lead generation strategies to increase membership growth.',
        'Developed campaigns and improved branding.',
        'Improved audience engagement through targeted campaigns and outreach strategies.',
      ],
    },
  ];

  return (
    <section id="experience-section" className="p-4 sm:p-6 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* WordPad Formatting Toolbar */}
        <div className="bg-gray-800 border border-gray-700 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-gray-300">Segoe UI</span>
            <span className="bg-gray-900 border border-gray-700 px-2 py-0.5 text-gray-300">11pt</span>
            <div className="h-4 w-[1px] bg-gray-700 mx-1" />
            <span className="p-1 bg-gray-900 border border-gray-700 text-gray-300"><Bold className="w-3 h-3" /></span>
            <span className="p-1 bg-gray-900 border border-gray-700 text-gray-300"><Italic className="w-3 h-3" /></span>
            <span className="p-1 bg-gray-900 border border-gray-700 text-gray-300"><Underline className="w-3 h-3" /></span>
            <span className="p-1 bg-gray-900 border border-gray-700 text-gray-300"><AlignLeft className="w-3 h-3" /></span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400">Notes › Career &amp; Education</span>
        </div>

        {/* Document Page */}
        <div className="bg-gray-800/80 border-2 border-gray-700 p-5 sm:p-7 space-y-6">
          <div className="border-b border-gray-700 pb-3 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white">Professional Experience</h2>
          </div>

          <div className="space-y-5">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="bg-gray-900/90 border-l-4 border-l-cyan-400 border border-gray-700 p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-bold text-cyan-300 mb-1.5">
                      {exp.type === 'LEADERSHIP EXPERIENCE' ? (
                        <Award className="w-3 h-3" />
                      ) : (
                        <Briefcase className="w-3 h-3" />
                      )}
                      {exp.type}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sm text-purple-300 font-medium">{exp.company}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-cyan-300 font-mono bg-gray-800 px-2.5 py-1 border border-gray-700 self-start">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.duration}
                  </div>
                </div>

                <ul className="space-y-1.5 text-sm text-gray-300 border-t border-gray-800 pt-3">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">›</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
