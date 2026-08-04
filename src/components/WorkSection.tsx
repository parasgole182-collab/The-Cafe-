import React, { useState } from 'react';
import { ArrowUpRight, Filter, Sparkles, X, CheckCircle2, Layers } from 'lucide-react';
import { PROJECTS_DATA } from '../data/contentData';
import { ProjectItem } from '../types';

export const WorkSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = [
    'All',
    'Websites',
    'AI Systems',
    'UGC Ads',
    'Thumbnails',
    'Apps',
    'Motion Graphics',
    'Digital Products',
    'E-commerce'
  ];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="py-24 relative bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <span>Portfolio Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Selected <span className="text-gradient-emerald">Work.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            A selection of digital experiences, creative projects, and systems built by aarambh.tech.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-emerald-400 text-neutral-950 border-emerald-400 font-bold shadow-md shadow-emerald-500/20'
                  : 'bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project: ProjectItem) => (
            <div
              key={project.id}
              className="glass-panel-interactive rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Placeholder Graphic Box */}
                <div className={`relative aspect-video bg-gradient-to-br ${project.imageBg} p-6 flex flex-col justify-between overflow-hidden border-b border-white/10`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-black/60 text-emerald-300 border border-emerald-500/30">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-[10px] font-mono text-cyan-300 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-cyan-400" />
                        Featured Project
                      </span>
                    )}
                  </div>

                  {/* Graphic Wireframe Mock Overlay */}
                  <div className="py-6 text-center my-auto">
                    <div className="inline-block p-3 rounded-2xl bg-black/40 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                      <Layers className="w-8 h-8 text-emerald-400" />
                    </div>
                  </div>

                  {project.metrics && (
                    <div className="text-[11px] font-mono text-neutral-300 bg-black/70 px-2.5 py-1 rounded border border-white/10 self-start">
                      {project.metrics}
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors font-display">
                    {project.title}
                  </h3>

                  <p className="text-xs text-neutral-300 font-light leading-relaxed line-clamp-2">
                    {project.shortDesc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Project Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-emerald-500 text-neutral-200 hover:text-neutral-950 text-xs font-bold transition-all border border-white/10 hover:border-emerald-400"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel max-w-2xl w-full rounded-2xl border border-emerald-500/40 p-6 sm:p-8 relative space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white bg-neutral-900 border border-white/10 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block">
                aarambh.tech Showcase // {selectedProject.category}
              </span>
              <h3 className="text-2xl font-bold text-white font-display">{selectedProject.title}</h3>
            </div>

            <div className={`p-6 rounded-xl bg-gradient-to-r ${selectedProject.imageBg} border border-white/10 text-center space-y-2`}>
              <span className="text-xs font-mono text-emerald-300">Project Execution Highlight</span>
              <p className="text-sm text-neutral-200 font-light">{selectedProject.fullDesc}</p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="text-neutral-400 uppercase tracking-wider">Technical & Strategic Stack:</div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-900 border border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Deliverable Standards by Paras Dudhapachare</span>
              </div>
              <p className="text-neutral-300 font-light">
                Built with zero bloat, high responsiveness, and customized user conversion paths aligned with aarambh.tech standards.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-full bg-neutral-900 text-neutral-300 text-xs font-semibold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
