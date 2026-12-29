import React, { useState } from 'react';
import { Award, ExternalLink, ChevronLeft, ChevronRight, FileCheck, FolderOpen } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      title: 'AWS Certified Devops Engineer Training (DOP-C02)',
      issuer: 'LinuxWorld',
      date: '01 Sep 2024 to 15 Sep 2024',
      category: 'Devops',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-yellow-400 to-orange-500',
      certificateUrl: '/certificates/Raghav Tiwari.pdf',
      credentialId: '#13 - 2024 - 3729',
    },
    {
      id: 2,
      title: 'GITOps-Argo CD Devops Training',
      issuer: 'LinuxWorld',
      date: '05 Oct 2024 to 29 Dec 2024',
      category: 'Devops',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-pink-400 to-red-500',
      certificateUrl: '/certificates/Raghav Tiwari (1).pdf',
      credentialId: '#13 - 2024 - 3761',
    },
    {
      id: 3,
      title: 'Automation Using Ansible',
      issuer: 'LinuxWorld',
      date: '29 Oct 2023 to 20 Jan 2024',
      category: 'Devops',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-green-400 to-blue-500',
      certificateUrl: '/certificates/Raghav Tiwari (2).pdf',
      credentialId: '#13 - 2024 - 3713',
    },
    {
      id: 4,
      title: 'Selenium: DevOps Automation Web Testing Training',
      issuer: 'LinuxWorld',
      date: '23 Nov 2024 to 11 Jan 2024',
      category: 'Devops',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-purple-400 to-indigo-500',
      certificateUrl: '/certificates/Raghav Tiwari (3).pdf',
      credentialId: '#13 - 2024 - 3697',
    },
    {
      id: 5,
      title: 'Prometheus & Grafana Training',
      issuer: 'LinuxWorld',
      date: '01 Mar 2024 to 01 May 2024',
      category: 'Devops',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-cyan-400 to-blue-500',
      certificateUrl: '/certificates/Raghav Tiwari (4).pdf',
      credentialId: '#13 - 2024 - 3745',
    },
    {
      id: 6,
      title: 'Microsoft Azure Cloud Training',
      issuer: 'LinuxWorld',
      date: '05 Apr 2024 to 28 Sep 2024',
      category: 'Cloud',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-blue-400 to-cyan-500',
      certificateUrl: '/certificates/Raghav Tiwari (5).pdf',
      credentialId: '#13 - 2024 - 3665',
    },
    {
      id: 7,
      title: 'C++ Programming',
      issuer: 'LinuxWorld',
      date: '30 Nov 2023 to 24 Jan 2024',
      category: 'Language',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-fuchsia-400 to-pink-500',
      certificateUrl: '/certificates/Raghav Tiwari (6).pdf',
      credentialId: '#13 - 2024 - 3649',
    },
    {
      id: 8,
      title: 'Data Structures & Algorithms (DSA) Training',
      issuer: 'LinuxWorld',
      date: '31 Jan 2024 to 04 May 2024',
      category: 'DSA',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-emerald-400 to-lime-500',
      certificateUrl: '/certificates/Raghav Tiwari (7).pdf',
      credentialId: '#13 - 2024 - 3617',
    },
    {
      id: 9,
      title: 'Machine Learning Training',
      issuer: 'LinuxWorld',
      date: '15 May 2024 to 14 Jun 2024',
      category: 'AI/ML',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-orange-400 to-yellow-500',
      certificateUrl: '/certificates/Raghav Tiwari (8).pdf',
      credentialId: '#13 - 2024 - 3553',
    },
    {
      id: 10,
      title: 'Amazon EKS (Elastic Kubernetes Service) Training',
      issuer: 'LinuxWorld',
      date: '01 Oct 2024 to 04 Oct 2024',
      category: 'AWS',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-teal-400 to-cyan-500',
      certificateUrl: '/certificates/Raghav Tiwari (9).pdf',
      credentialId: '#13 - 2024 - 3569',
    },
    {
      id: 11,
      title: 'MultiCloud Training',
      issuer: 'LinuxWorld',
      date: '15 Feb 2024 to 18 Apr 2024',
      category: 'Cloud',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-indigo-400 to-blue-500',
      certificateUrl: '/certificates/Raghav Tiwari (10).pdf',
      credentialId: '#13 - 2024 - 3521',
    },
    {
      id: 12,
      title: 'Docker Certified Associate Training',
      issuer: 'LinuxWorld',
      date: '15 Oct 2023 to 20 Jan 2024',
      category: 'Docker',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-red-400 to-yellow-500',
      certificateUrl: '/certificates/Raghav Tiwari (11).pdf',
      credentialId: '#13 - 2024 - 3489',
    },
    {
      id: 13,
      title: 'Python Core + Advanced Training',
      issuer: 'LinuxWorld',
      date: '17 Oct 2023 to 24 Jan 2024',
      category: 'Python',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-blue-400 to-violet-500',
      certificateUrl: '/certificates/Raghav Tiwari (12).pdf',
      credentialId: '#13 - 2024 - 3505',
    },
    {
      id: 14,
      title: 'Complete Bash Shell Scripting with Real Use Cases Training',
      issuer: 'LinuxWorld',
      date: '30 Jan 2024 to 18 Feb 2024',
      category: 'Scripting',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-lime-400 to-green-500',
      certificateUrl: '/certificates/Raghav Tiwari (14).pdf',
      credentialId: '#13 - 2024 - 3473',
    },
    {
      id: 15,
      title: 'GITLab-CI/CD Pipeline Training',
      issuer: 'LinuxWorld',
      date: '18 Mar 2024 to 18 May 2024',
      category: 'CI/CD',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-amber-400 to-orange-500',
      certificateUrl: '/certificates/Raghav Tiwari (15).pdf',
      credentialId: '#13 - 2025 - 3457',
    },
    {
      id: 16,
      title: 'Managing Infrastructure using Terraform',
      issuer: 'LinuxWorld',
      date: '14 Apr 2024 to 2 Jun 2024',
      category: 'Terraform',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-rose-400 to-pink-500',
      certificateUrl: '/certificates/Raghav Tiwari (16).pdf',
      credentialId: '#13 - 2024 - 3441',
    },
    {
      id: 17,
      title: 'Mastering Jenkins-CI/CD using Pipelines',
      issuer: 'LinuxWorld',
      date: '2 Mar 2024 to 17 Mar 2024',
      category: 'Jenkins',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-sky-400 to-blue-500',
      certificateUrl: '/certificates/Raghav Tiwari (17).pdf',
      credentialId: '#13 - 2024 - 3425',
    },
    {
      id: 18,
      title: 'OpenShift Foundation Training',
      issuer: 'LinuxWorld',
      date: '02 Mar 2025',
      category: 'OpenShift',
      description: 'Completed a certified training program from LinuxWorld Informatics Pvt. Ltd., an authorized Red Hat Training & Examination Partner. The program focused on hands-on practical sessions and real-time project implementation under expert guidance.',
      color: 'from-violet-400 to-fuchsia-500',
      certificateUrl: '/certificates/img.jpg',
      credentialId: 'LW-JPR-2025-3048',
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filterCat, setFilterCat] = useState<string>('All');

  const categories = ['All', 'Devops', 'Cloud', 'AI/ML', 'Python'];

  const filteredCerts =
    filterCat === 'All'
      ? certifications
      : certifications.filter((c) => {
          if (filterCat === 'Cloud') return ['Cloud', 'AWS', 'OpenShift', 'Terraform'].includes(c.category);
          if (filterCat === 'Devops') return ['Devops', 'Docker', 'CI/CD', 'Jenkins', 'Scripting'].includes(c.category);
          if (filterCat === 'Python') return ['Python', 'Language', 'DSA'].includes(c.category);
          return c.category === filterCat;
        });

  const activeCert = filteredCerts[selectedIndex] || filteredCerts[0];

  const handleSelectFilter = (cat: string) => {
    setFilterCat(cat);
    setSelectedIndex(0);
  };

  const prevCert = () => {
    setSelectedIndex((prev) => (prev - 1 + filteredCerts.length) % filteredCerts.length);
  };

  const nextCert = () => {
    setSelectedIndex((prev) => (prev + 1) % filteredCerts.length);
  };

  return (
    <section id="certifications-section" className="bg-gray-900 text-white min-h-full flex flex-col">
      {/* Explorer Address & Filter Bar */}
      <div className="bg-gray-800 border-b border-gray-700 p-2.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <FolderOpen className="w-4 h-4 text-yellow-300 shrink-0" />
            <span className="text-gray-400 shrink-0">Address:</span>
            <span className="bg-gray-900 px-2.5 py-1 rounded-lg border border-gray-700 text-cyan-300 font-mono truncate">
              ~/Documents/Certificates/{filterCat} ({filteredCerts.length} files)
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={prevCert}
              className="p-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-600 text-gray-300"
              title="Previous Certificate"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={nextCert}
              className="p-1.5 bg-gray-900 hover:bg-gray-700 border border-gray-600 text-gray-300"
              title="Next Certificate"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-1 border-t border-gray-700/80">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleSelectFilter(cat)}
              className={`px-2.5 py-0.5 text-[11px] font-semibold border transition-colors ${
                filterCat === cat
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                  : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Split-Pane Certificate Explorer */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* Left Pane: Certificate File List */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-gray-800 bg-gray-900/70 max-h-[300px] lg:max-h-[540px] overflow-y-auto p-2 space-y-1">
          {filteredCerts.map((cert, idx) => {
            const isSelected = activeCert?.id === cert.id;
            return (
              <button
                key={cert.id}
                onClick={() => setSelectedIndex(idx)}
                className={`w-full px-3 py-2 text-left flex items-start gap-2.5 border transition-colors ${
                  isSelected
                    ? 'bg-[#000080]/60 border-cyan-400 text-white'
                    : 'bg-transparent border-transparent hover:bg-gray-800 text-gray-300'
                }`}
              >
                <FileCheck
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isSelected ? 'text-yellow-300' : 'text-cyan-400'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold truncate">{cert.title}</p>
                  <p className="text-[11px] text-gray-400 truncate">
                    {cert.issuer} • {cert.category}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Pane: Selected Certificate Viewer */}
        {activeCert && (
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-5 bg-gray-900">
            <div className="bg-gray-800/90 border-2 border-t-white/30 border-l-white/30 border-r-gray-700 border-b-gray-700 p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`w-14 h-14 shrink-0 bg-gradient-to-br ${activeCert.color} border-2 border-t-white/60 border-l-white/60 border-r-black/50 border-b-black/50 flex items-center justify-center`}
                >
                  <Award className="w-8 h-8 text-white" />
                </div>
                <span className="px-2.5 py-1 bg-gray-900 border border-gray-700 text-xs font-mono text-yellow-300">
                  {activeCert.credentialId}
                </span>
              </div>

              <div>
                <span className="inline-block px-2.5 py-0.5 bg-cyan-500/15 border border-cyan-500/40 text-[11px] font-semibold text-cyan-300 mb-2">
                  {activeCert.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {activeCert.title}
                </h3>
                <p className="text-sm text-purple-300 font-medium mt-1">
                  Issued by {activeCert.issuer} • {activeCert.date}
                </p>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed border-t border-gray-700 pt-4">
                {activeCert.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs font-mono text-gray-400">
                  Certificate {selectedIndex + 1} of {filteredCerts.length}
                </span>
                <a
                  href={activeCert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Official Certificate
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
