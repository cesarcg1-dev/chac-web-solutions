import React, { useState } from 'react';
import { ArrowRight, Layers, Monitor, ShoppingBag } from 'lucide-react';
import { ChacLogo } from './ChacLogo';
import { HERO_IMAGE, PROJECTS, SERVICES, ViewId } from '../data/studioData';

interface HomeViewProps {
  onNavigate: (view: ViewId) => void;
  onSelectProject: (projectId: string) => void;
}

type MockupPreviewKey = 'sitio' | 'catalogo' | 'sistema';

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  const [activeMockup, setActiveMockup] = useState<MockupPreviewKey>('sitio');
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="space-y-20 pb-20">
      {/* Portada editorial */}
      <section className="pt-10 sm:pt-14 lg:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Columna comercial */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-7">
                <div>
                  <ChacLogo variant="horizontal" size="md" />
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-medium text-[#78866A]">
                    Estudio de desarrollo web, comercio digital y gestión
                  </p>
                  <h1 className="font-display font-bold text-[#43352F] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight [text-wrap:balance]">
                    Soluciones digitales para tu negocio.
                  </h1>
                  <p className="text-base sm:text-lg text-[#292725]/85 leading-relaxed max-w-xl">
                    Desarrollamos herramientas y experiencias digitales que ayudan a
                    los negocios a mejorar su presencia, organizar sus operaciones y
                    crecer.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('servicios')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#173B53] text-[#FFFDF8] text-sm font-medium hover:bg-[#12364A] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Conocer servicios
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contacto')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#B5A18C] bg-[#FFFDF8] text-[#43352F] text-sm font-medium hover:border-[#43352F] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Solicitar contacto
                  </button>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[#E8D9C5] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#43352F]/75">
                <span>Comercios establecidos</span>
                <span aria-hidden="true">·</span>
                <span>Empresas de servicios</span>
                <span aria-hidden="true">·</span>
                <span>Talleres y distribuidores</span>
                <span aria-hidden="true">·</span>
                <span>Negocios industriales</span>
              </div>
            </div>

            {/* Columna visual: composición con mockup realista */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 rounded-xl overflow-hidden border border-[#E8D9C5] bg-[#FFFDF8]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Maqueta realista de sitio web comercial y panel de operaciones digitales desarrollado por Chac Web Solutions"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full min-h-[300px] lg:min-h-[440px] object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[340px] bg-gradient-to-br from-[#173B53] via-[#12364A] to-[#292725] p-8 flex flex-col justify-between text-[#FFFDF8]">
                    <div className="flex items-center justify-between border-b border-[#347F9D]/40 pb-4">
                      <span className="font-display font-semibold text-sm tracking-wide">
                        CHAC · Arquitectura de Interfaces
                      </span>
                      <span className="font-mono text-xs text-[#82C4D9]">
                        Web · Catálogo · Gestión
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 my-auto py-8">
                      <div className="bg-[#FFFDF8]/10 border border-[#82C4D9]/25 rounded-lg p-4">
                        <Monitor className="w-5 h-5 text-[#82C4D9] mb-2" />
                        <p className="text-xs font-medium">Sitio Comercial</p>
                      </div>
                      <div className="bg-[#FFFDF8]/10 border border-[#82C4D9]/25 rounded-lg p-4">
                        <ShoppingBag className="w-5 h-5 text-[#A0B85B] mb-2" />
                        <p className="text-xs font-medium">Catálogo Digital</p>
                      </div>
                      <div className="bg-[#FFFDF8]/10 border border-[#82C4D9]/25 rounded-lg p-4">
                        <Layers className="w-5 h-5 text-[#D6A94D] mb-2" />
                        <p className="text-xs font-medium">Control Operativo</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Franja interactiva de maquetas de arquitectura digital */}
          <div className="mt-10 bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E8D9C5]">
              <div>
                <h2 className="font-display font-semibold text-lg text-[#43352F]">
                  Arquitectura visual aplicada a negocios
                </h2>
                <p className="text-sm text-[#43352F]/75 mt-1">
                  Explora cómo estructuramos sitios comerciales, catálogos y sistemas operativos.
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Tipo de maqueta digital"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F7F1E8] border border-[#E8D9C5] self-start"
              >
                {[
                  { key: 'sitio' as const, label: 'Sitio comercial' },
                  { key: 'catalogo' as const, label: 'Catálogo digital' },
                  { key: 'sistema' as const, label: 'Gestión operativa' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeMockup === tab.key}
                    onClick={() => setActiveMockup(tab.key)}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeMockup === tab.key
                        ? 'bg-[#FFFDF8] text-[#12364A] border border-[#E8D9C5]'
                        : 'text-[#43352F]/75 hover:text-[#12364A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-4">
                {activeMockup === 'sitio' && (
                  <>
                    <p className="text-xs font-mono text-[#347F9D]">
                      01 · Presencia institucional y comercial
                    </p>
                    <h3 className="font-display font-semibold text-xl text-[#43352F]">
                      Páginas web diseñadas para explicar tu oferta con claridad
                    </h3>
                    <p className="text-sm text-[#292725]/80 leading-relaxed">
                      Estructuramos mensajes directos, navegación simple y botones visibles de
                      cotización para que cualquier cliente entienda lo que haces en segundos.
                    </p>
                  </>
                )}
                {activeMockup === 'catalogo' && (
                  <>
                    <p className="text-xs font-mono text-[#347F9D]">
                      02 · Exhibición y ventas en línea
                    </p>
                    <h3 className="font-display font-semibold text-xl text-[#43352F]">
                      Catálogos y tiendas con búsqueda rápida y fichas ordenadas
                    </h3>
                    <p className="text-sm text-[#292725]/80 leading-relaxed">
                      Tus clientes filtran por categoría, revisan especificaciones técnicas y
                      envían solicitudes o pedidos sin depender de archivos PDF pesados.
                    </p>
                  </>
                )}
                {activeMockup === 'sistema' && (
                  <>
                    <p className="text-xs font-mono text-[#347F9D]">
                      03 · Control interno y seguimiento
                    </p>
                    <h3 className="font-display font-semibold text-xl text-[#43352F]">
                      Aplicaciones administrativas adaptadas a tu operación diaria
                    </h3>
                    <p className="text-sm text-[#292725]/80 leading-relaxed">
                      Centraliza órdenes de servicio, inventarios, entregas y tareas pendientes en
                      tableros claros accesibles desde escritorio o móvil.
                    </p>
                  </>
                )}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('proyectos')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#173B53] hover:text-[#C76F4B] transition-colors"
                  >
                    Explorar proyectos demostrativos
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Maqueta UI renderizada en código */}
              <div className="lg:col-span-7">
                <div className="rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] overflow-hidden">
                  <div className="px-4 py-2.5 bg-[#FFFDF8] border-b border-[#E8D9C5] flex items-center justify-between text-xs text-[#43352F]/70">
                    <span className="font-mono">
                      {activeMockup === 'sitio'
                        ? 'vista-comercial.ejemplo'
                        : activeMockup === 'catalogo'
                          ? 'catalogo-productos.ejemplo'
                          : 'panel-operativo.ejemplo'}
                    </span>
                    <span>Maqueta de interfaz</span>
                  </div>

                  {activeMockup === 'sitio' && (
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2 bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg p-4 space-y-3">
                        <div className="w-16 h-1.5 rounded bg-[#173B53]" />
                        <p className="font-display font-semibold text-base text-[#43352F]">
                          Presentación clara de servicios
                        </p>
                        <p className="text-xs text-[#43352F]/75 leading-relaxed">
                          Propuesta de valor, beneficios directos y botón visible para solicitar
                          atención comercial.
                        </p>
                        <div className="flex gap-2 pt-1">
                          <span className="px-3 py-1.5 rounded bg-[#173B53] text-[#FFFDF8] text-[11px] font-medium">
                            Cotizar servicio
                          </span>
                          <span className="px-3 py-1.5 rounded border border-[#E8D9C5] text-[#43352F] text-[11px]">
                            Ver catálogo
                          </span>
                        </div>
                      </div>
                      <div className="bg-[#292725] text-[#FFFDF8] rounded-lg p-4 flex flex-col justify-between">
                        <span className="text-[11px] font-mono text-[#82C4D9]">Contacto directo</span>
                        <div className="space-y-2 mt-4">
                          <div className="h-2 rounded bg-[#43352F]" />
                          <div className="h-2 w-3/4 rounded bg-[#43352F]" />
                          <div className="pt-2">
                            <span className="inline-block px-2.5 py-1 rounded bg-[#83A94B] text-[#FFFDF8] text-[11px] font-medium">
                              WhatsApp
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMockup === 'catalogo' && (
                    <div className="p-5 grid grid-cols-3 gap-3">
                      {[
                        { title: 'Tablero Nogal', spec: '2.40 × 1.22 m', tag: 'Línea madera' },
                        { title: 'Torno CNC-40', spec: 'Motor 7.5 HP', tag: 'Industrial' },
                        { title: 'Kit Suspensión', spec: 'Serie 4x4', tag: 'Accesorios' },
                      ].map((card) => (
                        <div
                          key={card.title}
                          className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg p-3.5 space-y-2"
                        >
                          <div className="h-14 rounded bg-[#E8D9C5]/60 flex items-center justify-center text-[11px] font-mono text-[#43352F]/70">
                            {card.tag}
                          </div>
                          <p className="font-display font-semibold text-xs text-[#43352F] truncate">
                            {card.title}
                          </p>
                          <p className="text-[11px] text-[#43352F]/70 font-mono tabular-nums">
                            {card.spec}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeMockup === 'sistema' && (
                    <div className="p-5 space-y-2.5">
                      {[
                        { code: 'ORD-104', task: 'Mantenimiento preventivo compresor', state: 'Programado' },
                        { code: 'ORD-105', task: 'Revisión eléctrica nave poniente', state: 'En proceso' },
                        { code: 'ORD-106', task: 'Entrega de refacciones almacén', state: 'Completado' },
                      ].map((row) => (
                        <div
                          key={row.code}
                          className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg px-4 py-2.5 flex items-center justify-between gap-4 text-xs"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono text-[#347F9D] tabular-nums shrink-0">
                              {row.code}
                            </span>
                            <span className="text-[#43352F] truncate">{row.task}</span>
                          </div>
                          <span className="text-[#78866A] font-medium shrink-0">{row.state}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resumen curado de servicios */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E8D9C5]">
          <div>
            <p className="text-xs font-mono text-[#347F9D] mb-2">Áreas de trabajo</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#43352F]">
              Seis líneas de servicio para tu empresa
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('servicios')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#173B53] hover:text-[#C76F4B] transition-colors self-start sm:self-auto"
          >
            Ver detalle de servicios
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#B5A18C] transition-colors"
            >
              <div className="space-y-2.5">
                <span className="font-mono text-xs text-[#347F9D] tabular-nums">
                  {srv.number}
                </span>
                <h3 className="font-display font-semibold text-lg text-[#43352F]">
                  {srv.title}
                </h3>
                <p className="text-sm text-[#292725]/80 leading-relaxed">{srv.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('servicios')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173B53] hover:text-[#C76F4B] transition-colors self-start"
              >
                Explorar servicio
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Adelanto de proyectos demostrativos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E8D9C5]">
          <div>
            <p className="text-xs font-mono text-[#347F9D] mb-2">Muestra digital</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#43352F]">
              Proyectos demostrativos
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('proyectos')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#173B53] hover:text-[#C76F4B] transition-colors self-start sm:self-auto"
          >
            Ver los cinco proyectos
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.slice(0, 3).map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.id)}
              className="group text-left bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl overflow-hidden hover:border-[#173B53] transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8D9C5]">
                <img
                  src={project.image}
                  alt={`Maqueta del proyecto ${project.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#43352F]/70 mb-1.5">
                    <span>{project.solutionType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-[#43352F]">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#292725]/80 mt-1">{project.description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173B53] pt-3">
                  Abrir maqueta interactiva
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
