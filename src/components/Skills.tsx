import React, { useState } from 'react';
import { Code, Container, Workflow, Ship, Github, Flame, Cpu, CheckCircle2 } from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      name: 'Python',
      category: 'Programming & AI Automation',
      status: 'Installed • Primary Runtime',
      details: 'Built DevOps automation menus, AI chatbots (Gemini/Gradio), web scrapers, and API bots.',
      icon: Code,
      color: 'from-blue-400 to-yellow-500',
    },
    {
      name: 'Docker',
      category: 'Containerization',
      status: 'Running • Daemon Active',
      details: 'Containerized ML models, CI/CD build pipelines, and reproducible Python environments.',
      icon: Container,
      color: 'from-blue-400 to-cyan-500',
    },
    {
      name: 'Jenkins',
      category: 'CI/CD Automation',
      status: 'Configured • Pipelines Ready',
      details: 'Automated code-commit to production deployment pipelines integrated with GitHub and Docker.',
      icon: Workflow,
      color: 'from-gray-500 to-red-500',
    },
    {
      name: 'Kubernetes',
      category: 'Container Orchestration',
      status: 'Cluster Ready',
      details: 'Deployed and scaled containerized workloads and automated Kubernetes manifests.',
      icon: Ship,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      name: 'GitHub',
      category: 'Version Control & GitOps',
      status: 'Connected • Synced',
      details: 'Managed repositories, CI/CD triggers, Argo CD GitOps workflows, and open-source codebases.',
      icon: Github,
      color: 'from-gray-600 to-gray-800',
    },
    {
      name: 'Firebase',
      category: 'Cloud Backend & Hosting',
      status: 'Online • Ready',
      details: 'Realtime database, authentication, and fast cloud deployment for web applications.',
      icon: Flame,
      color: 'from-yellow-400 to-orange-500',
    },
  ];

  const [selectedSkill, setSelectedSkill] = useState(skills[0]);

  return (
    <section id="skills-section" className="p-4 sm:p-6 bg-gray-900 text-white min-h-full">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Control Panel Address Bar */}
        <div className="bg-gray-800 border border-gray-700 px-3 py-2 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-gray-300">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-gray-400">Address:</span>
            <span className="bg-gray-900 px-2.5 py-1 rounded-lg border border-gray-700 text-cyan-300 font-mono">
              System Settings › Skills &amp; Stack
            </span>
          </div>
          <span className="text-emerald-400 font-semibold hidden sm:inline">
            {skills.length} Modules Active
          </span>
        </div>

        {/* Control Panel Icon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => {
            const Icon = skill.icon;
            const isSelected = selectedSkill.name === skill.name;
            return (
              <button
                key={skill.name}
                onClick={() => setSelectedSkill(skill)}
                className={`text-left p-4 border-2 transition-all duration-200 flex items-start gap-3.5 ${
                  isSelected
                    ? 'bg-gray-800 border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                    : 'bg-gray-800/60 border-gray-700 hover:border-gray-500 hover:bg-gray-800'
                }`}
              >
                <div
                  className={`w-12 h-12 shrink-0 bg-gradient-to-br ${skill.color} border-2 border-t-white/60 border-l-white/60 border-r-black/50 border-b-black/50 flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-base text-white">{skill.name}</h3>
                  <p className="text-xs text-cyan-300 truncate">{skill.category}</p>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 mt-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {skill.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Applet Properties Box */}
        <div className="bg-gray-800 border-2 border-t-white/30 border-l-white/30 border-r-gray-700 border-b-gray-700 p-4">
          <p className="text-xs font-mono text-cyan-400 uppercase mb-1">
            Module Properties — {selectedSkill.name}
          </p>
          <p className="text-sm text-gray-200">{selectedSkill.details}</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
