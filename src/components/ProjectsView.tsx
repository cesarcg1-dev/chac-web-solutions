import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/studioData';

interface ProjectsViewProps {
  onSelectProject: (projectId: string) => void;
}

type CategoryFilter = 'todos' | ProjectItem['category'];

const PROJECT_STAGE_STYLES: Record<
  string,
  { container: string; darkText: boolean; accentBar: string; overlayLabel: string; overlayItems: string[] }
> = {
  '16wood': {
    container: 'bg-[#FFFDF8] border-[#E8D9C5]',
    darkText: false,
    accentBar: '#C76F4B',
    overlayLabel: 'Muestras · Catálogo',
    overlayItems: ['Nogal Americano', 'Roble Europeo', 'Parota Sólida'],
  },
  'maquina-util': {
    container: 'bg-[#292725] border-[#43352F]',
    darkText: true,
    accentBar: '#82C4D9',
    overlayLabel: 'Fichas técnicas B2B',
    overlayItems: ['Centro CNC V40', 'Láser Fibra F2', 'Compresor T10'],
  },
  'mtto-mex': {
    container: 'bg-[#E8D9C5] border-[#B5A18C]/50',
    darkText: false,
    accentBar: '#78866A',
    overlayLabel: 'Flujo de órdenes',
    overlayItems: ['Pendiente', 'En atención', 'Resuelto'],
  },
  'to-do-f1': {
    container: 'bg-[#12364A] border-[#347F9D]/40',
    darkText: true,
    accentBar: '#A0B85B',
    overlayLabel: 'Tablero operativo',
    overlayItems: ['Compras', 'Almacén', 'Operaciones'],
  },
  'ruta-4x4': {
    container: 'bg-[#FFFDF8] border-[#E8D9C5]',
    darkText: false,
    accentBar: '#C76F4B',
    overlayLabel: 'Equipamiento 4x4',
    overlayItems: ['Suspensión', 'Iluminación LED', 'Carga'],
  },
};

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<CategoryFilter>('todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'todos' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      {/* Cabecera editorial */}
      <section className="studio-grid-bg border-b border-[#E8D9C5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-mono text-[#347F9D]">Portafolio demostrativo</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#43352F] tracking-tight leading-[1.03] [text-wrap:balance]">
                Cinco sistemas y plataformas en gran formato
              </h1>
              <p className="text-base text-[#292725]/80 leading-relaxed">
                Cada proyecto presenta una interfaz pensada para su giro comercial u operativo.
                Selecciona cualquiera para probar su maqueta interactiva.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar proyectos por tipo"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E8D9C5]/70 border border-[#E8D9C5] self-start lg:self-auto"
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
                  className={`px-4 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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
        </div>
      </section>

      {/* Showcases editoriales alternados */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleProjects.map((project, index) => {
            const imgFailed = failedImages[project.id];
            const style = PROJECT_STAGE_STYLES[project.id] ?? PROJECT_STAGE_STYLES['16wood'];
            const reversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${style.container}`}
              >
                {/* Escenario del mockup gran formato + capa flotante */}
                <div className={`lg:col-span-7 relative ${reversed ? 'lg:order-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="group relative block w-full rounded-xl overflow-hidden border border-[#292725]/15 bg-[#292725] text-left shadow-[0_22px_50px_-22px_rgba(41,39,37,0.35)]"
                  >
                    <div className="px-4 py-2 bg-[#292725] border-b border-[#43352F] flex items-center justify-between text-[11px] font-mono text-[#E8D9C5]/80">
                      <span>{project.name}</span>
                      <span>{project.status}</span>
                    </div>

                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={`Maqueta del proyecto ${project.name}: ${project.description}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    ) : (
                      <div
                        className={`w-full aspect-[16/10] bg-gradient-to-br ${project.fallbackTone} p-8 flex flex-col justify-between text-[#FFFDF8]`}
                      >
                        <Layers className="w-7 h-7 opacity-80" />
                        <div>
                          <p className="font-display font-bold text-2xl">{project.name}</p>
                          <p className="text-sm opacity-85 mt-1">{project.mockupSubtitle}</p>
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Tarjeta flotante de interfaz */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 rounded-xl bg-[#FFFDF8] text-[#292725] border border-[#E8D9C5] px-4 py-3 shadow-[0_14px_34px_-12px_rgba(41,39,37,0.28)] max-w-xs">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: style.accentBar }}
                      />
                      <span className="font-mono text-[11px] text-[#43352F]/75">
                        {style.overlayLabel}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#43352F]">
                      {style.overlayItems.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Columna tipográfica editorial */}
                <div
                  className={`lg:col-span-5 space-y-6 ${reversed ? 'lg:order-1' : ''}`}
                >
                  <div className="space-y-3">
                    <div
                      className={`flex flex-wrap items-center gap-2 text-xs ${
                        style.darkText ? 'text-[#E8D9C5]/80' : 'text-[#43352F]/70'
                      }`}
                    >
                      <span className="font-mono tabular-nums">
                        0{PROJECTS.findIndex((p) => p.id === project.id) + 1}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{project.solutionType}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-medium ${
                          style.darkText ? 'text-[#A0B85B]' : 'text-[#78866A]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h2
                      className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
                        style.darkText ? 'text-[#FFFFFF]' : 'text-[#43352F]'
                      }`}
                    >
                      {project.name}
                    </h2>

                    <p
                      className={`text-base leading-relaxed ${
                        style.darkText ? 'text-[#E8D9C5]/90' : 'text-[#292725]/85'
                      }`}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t space-y-4 ${
                      style.darkText ? 'border-[#FFFDF8]/15' : 'border-[#B5A18C]/35'
                    }`}
                  >
                    <p
                      className={`text-sm ${
                        style.darkText ? 'text-[#82C4D9]' : 'text-[#347F9D]'
                      }`}
                    >
                      {project.mockupSubtitle}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
                        style.darkText
                          ? 'bg-[#FFFDF8] text-[#12364A] hover:bg-[#E8D9C5]'
                          : 'bg-[#173B53] text-[#FFFDF8] hover:bg-[#12364A]'
                      }`}
                    >
                      Explorar maqueta interactiva
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
