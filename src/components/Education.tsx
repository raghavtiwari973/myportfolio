import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const education = [
    {
      id: 4,
      degree: 'Master of Computer Applications',
      field: 'Computer Applications',
      institution: 'Indore International College',
      location: 'Indore, India',
      duration: '2026 - 2028',
      achievements: [],
    },
    {
      id: 1,
      degree: 'Bachelor of Computer Applications',
      field: 'Computer Science Engineering',
      institution: 'Renaissance University',
      location: 'Indore, India',
      duration: '2022 - 2025',
      achievements: [
        "Dean's List for Academic Excellence",
        'Winner of National Coding Competition',
        'President of Programming Club',
      ],
    },
    {
      id: 3,
      degree: 'Arth 4.0 Learner',
      field: 'ARTH - The School of Technologies · Internship',
      institution: 'LinuxWorld Informatics Pvt Ltd',
      location: 'Remote',
      duration: 'Sept 2023 - Aug 2024 · 12 months',
      achievements: [
        'C++',
        'DevOps',
        'Jenkins',
        'Kubernetes',
        'Ansible',
        'Python',
        'Docker',
        'AWS',
        'Red Hat Linux',
        'Web Development',
      ],
    },
    {
      id: 2,
      degree: 'Higher Secondary',
      field: 'Commerce',
      institution: 'Mastermind Convent School',
      location: 'Sarangpur, India',
      duration: '2021 - 2022',
      achievements: [
        'Science Olympiad Gold Medal',
        'Mathematics Excellence Award',
        'School Topper in Computer Science',
      ],
    },
  ];

  return (
    <section id="education-section" className="px-4 sm:px-6 pb-6 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gray-800/80 border-2 border-gray-700 p-5 sm:p-7 space-y-6">
          <div className="border-b border-gray-700 pb-3 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-purple-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white">Education &amp; Training</h2>
          </div>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="bg-gray-900/90 border-l-4 border-l-purple-500 border border-gray-700 p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                    <p className="text-sm text-cyan-300 font-medium">{edu.field}</p>
                    <p className="text-xs text-gray-300 mt-0.5">{edu.institution}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 text-xs text-gray-300 font-mono">
                    <span className="inline-flex items-center gap-1.5 bg-gray-800 px-2.5 py-1 border border-gray-700 text-cyan-300">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-400">
                      <MapPin className="w-3 h-3" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {edu.achievements.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-800">
                    {edu.achievements.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 bg-gray-800 border border-gray-700 text-xs text-gray-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
