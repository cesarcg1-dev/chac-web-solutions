import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/studioData';

interface ProjectsViewProps {
  onSelectProject: (projectId: string) => void;
}

type CategoryFilter = 'todos' | ProjectItem['category'];

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<CategoryFilter>('todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'todos' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E8D9C5]">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-mono text-[#347F9D]">Portafolio demostrativo</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#43352F] tracking-tight [text-wrap:balance]">
              Proyectos propios y prototipos interactivos
            </h1>
            <p className="text-base text-[#292725]/80 leading-relaxed">
              Cinco conceptos desarrollados para mostrar cómo aterrizamos catálogos comerciales,
              marketplaces y herramientas de gestión. Haz clic en cualquiera para explorar su
              maqueta interactiva.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar proyectos por tipo"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E8D9C5]/50 border border-[#E8D9C5] self-start lg:self-auto"
          >
            {[
              { id: 'todos' as const, label: 'Todos (5)' },
              { id: 'comercio' as const, label: 'Comercio' },
              { id: 'marketplace' as const, label: 'Marketplace' },
              { id: 'gestion' as const, label: 'Gestión' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#FFFDF8] text-[#12364A] border border-[#E8D9C5]'
                    : 'text-[#43352F]/80 hover:text-[#12364A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => {
            const imgFailed = failedImages[project.id];
            const isFeatured = filter === 'todos' && idx === 0;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                className={`group text-left bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl overflow-hidden hover:border-[#173B53] transition-colors flex flex-col ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`w-full overflow-hidden bg-[#E8D9C5] ${
                    isFeatured ? 'aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[4/3]'
                  }`}
                >
                  {!imgFailed ? (
                    <img
                      src={project.image}
                      alt={`Maqueta del proyecto ${project.name}: ${project.description}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${project.fallbackTone} p-6 flex flex-col justify-between text-[#FFFDF8]`}
                    >
                      <Layers className="w-6 h-6 opacity-80" />
                      <div>
                        <p className="font-display font-bold text-xl">{project.name}</p>
                        <p className="text-xs opacity-80 mt-1">{project.mockupSubtitle}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#43352F]/70">
                      <span>{project.solutionType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#78866A]">{project.status}</span>
                    </div>
                    <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#43352F]">
                      {project.name}
                    </h2>
                    <p className="text-sm text-[#292725]/80 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8D9C5] flex items-center justify-between text-xs font-medium text-[#173B53]">
                    <span>Abrir vista previa interactiva</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
