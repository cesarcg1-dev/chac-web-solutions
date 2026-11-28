import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers, Monitor, ShoppingBag } from 'lucide-react';
import { ChacLogo, ChacSymbol } from './ChacLogo';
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
    <div className="overflow-x-hidden">
      {/* 1. PORTADA DE ALTO IMPACTO VISUAL */}
      <section className="relative studio-grid-bg border-b border-[#E8D9C5] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Columna tipográfica editorial */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-8 relative z-10"
            >
              <div className="flex items-center justify-between gap-4">
                <ChacLogo variant="horizontal" size="md" />
              </div>

              <div className="space-y-5">
                <p className="text-xs sm:text-sm font-mono text-[#347F9D] tracking-wide">
                  Diseño web · Comercio electrónico · Sistemas operativos
                </p>

                <h1 className="font-display font-bold text-[#43352F] text-[clamp(2.55rem,5vw,4.35rem)] leading-[1.01] tracking-[-0.03em] [text-wrap:balance]">
                  Soluciones digitales para tu negocio.
                </h1>

                <p className="text-base sm:text-lg text-[#292725]/85 leading-relaxed max-w-xl">
                  Desarrollamos herramientas y experiencias digitales que ayudan a los
                  negocios a mejorar su presencia, organizar sus operaciones y crecer.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('servicios')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#173B53] text-[#FFFDF8] text-sm font-medium hover:bg-[#12364A] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explorar servicios
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[#43352F]/35 bg-[#FFFDF8] text-[#43352F] text-sm font-medium hover:border-[#43352F] hover:bg-[#E8D9C5]/40 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Solicitar cotización
                </button>
              </div>

              {/* Segmentos objetivos con tipografía limpia */}
              <div className="pt-6 border-t border-[#B5A18C]/40 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#43352F]/75">
                <span>Pequeños negocios</span>
                <span aria-hidden="true">·</span>
                <span>Comercios establecidos</span>
                <span aria-hidden="true">·</span>
                <span>Talleres y distribuidores</span>
                <span aria-hidden="true">·</span>
                <span>Negocios industriales</span>
              </div>
            </motion.div>

            {/* Columna visual: composición en capas con mockups flotantes y geometría */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative lg:pl-4"
            >
              {/* Fondo geométrico arquitectónico */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-4 w-4/5 h-4/5 rounded-2xl bg-[#E8D9C5] border border-[#B5A18C]/40"
              />
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -bottom-4 left-6 w-24 h-24 rounded-xl bg-[#C76F4B] items-center justify-center opacity-90"
              >
                <ChacSymbol mode="monocromatica" monoTone="light" sizePx={42} />
              </div>

              {/* Ventana principal de estudio con la composición de dispositivos */}
              <div className="relative z-10 rounded-xl overflow-hidden border border-[#292725]/15 bg-[#292725] shadow-[0_24px_60px_-24px_rgba(41,39,37,0.35)]">
                <div className="px-4 py-2.5 bg-[#292725] border-b border-[#43352F] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#E8D9C5]/80">
                    Chac Studio · Vista de producto
                  </span>
                  <span className="font-mono text-[11px] text-[#82C4D9]">
                    Web &amp; Aplicaciones
                  </span>
                </div>

                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Composición de sitio web comercial y panel de control empresarial"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full aspect-[16/10] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#173B53] to-[#12364A] p-8 flex flex-col justify-between text-[#FFFDF8]">
                    <Monitor className="w-8 h-8 text-[#82C4D9]" />
                    <p className="font-display font-bold text-2xl">
                      Interfaces diseñadas para operar y vender
                    </p>
                  </div>
                )}
              </div>

              {/* Capa flotante 1: Tarjeta móvil de catálogo comercial (abajo izquierda) */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="relative sm:absolute sm:-bottom-8 sm:-left-6 z-20 mt-4 sm:mt-0 w-full sm:w-64 rounded-xl bg-[#FFFDF8] border border-[#E8D9C5] p-4 shadow-[0_18px_40px_-15px_rgba(41,39,37,0.22)]"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E8D9C5]">
                  <span className="font-display font-semibold text-xs text-[#43352F]">
                    Catálogo comercial
                  </span>
                  <ShoppingBag className="w-3.5 h-3.5 text-[#C76F4B]" />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-md bg-[#F7F1E8] p-2 border border-[#E8D9C5]">
                    <div className="h-8 rounded bg-[#E8D9C5] mb-1.5" />
                    <p className="text-[11px] font-medium text-[#43352F] truncate">
                      Línea Nogal
                    </p>
                  </div>
                  <div className="rounded-md bg-[#173B53] p-2 text-[#FFFDF8]">
                    <div className="h-8 rounded bg-[#347F9D]/50 mb-1.5" />
                    <p className="text-[11px] font-medium truncate">Serie 4X4</p>
                  </div>
                </div>
              </motion.div>

              {/* Capa flotante 2: Tarjeta de seguimiento operativo (arriba derecha) */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="hidden md:block absolute -top-6 -right-4 z-20 w-56 rounded-xl bg-[#12364A] text-[#FFFDF8] border border-[#347F9D]/40 p-4 shadow-[0_18px_40px_-15px_rgba(18,54,74,0.45)]"
              >
                <div className="flex items-center justify-between text-[11px] text-[#82C4D9] font-mono mb-2.5">
                  <span>Flujo operativo</span>
                  <Layers className="w-3.5 h-3.5 text-[#A0B85B]" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#FFFDF8]/90">Órdenes activas</span>
                    <span className="font-mono text-[#A0B85B]">Ordenado</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#173B53] overflow-hidden">
                    <div className="h-full w-3/4 bg-[#83A94B] rounded-full" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BANDA OSCURA DE CONTRASTE: LABORATORIO DE INTERFACES */}
      <section className="bg-[#292725] text-[#FFFDF8] studio-grid-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#43352F]">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs text-[#82C4D9]">
                Arquitectura digital aplicada
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FFFFFF] tracking-tight [text-wrap:balance]">
                Interfaces diseñadas para explicar, vender y organizar
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Tipo de interfaz digital"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#1F1D1B] border border-[#43352F] self-start"
            >
              {[
                { key: 'sitio' as const, label: 'Sitio comercial' },
                { key: 'catalogo' as const, label: 'Catálogo en línea' },
                { key: 'sistema' as const, label: 'Sistema de gestión' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeMockup === tab.key}
                  onClick={() => setActiveMockup(tab.key)}
                  className={`px-4 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeMockup === tab.key
                      ? 'bg-[#FFFDF8] text-[#292725]'
                      : 'text-[#E8D9C5]/80 hover:text-[#FFFFFF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-6">
              {activeMockup === 'sitio' && (
                <>
                  <span className="font-mono text-4xl font-bold text-[#C76F4B] tabular-nums block">
                    01
                  </span>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    Presencia comercial clara y persuasiva
                  </h3>
                  <p className="text-sm sm:text-base text-[#E8D9C5]/85 leading-relaxed">
                    Sitios web con jerarquía editorial, mensajes directos y rutas de contacto
                    visibles que convierten visitas en conversaciones comerciales reales.
                  </p>
                </>
              )}
              {activeMockup === 'catalogo' && (
                <>
                  <span className="font-mono text-4xl font-bold text-[#D6A94D] tabular-nums block">
                    02
                  </span>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    Catálogos y tiendas con estructura intuitiva
                  </h3>
                  <p className="text-sm sm:text-base text-[#E8D9C5]/85 leading-relaxed">
                    Presenta líneas completas de producto con filtros útiles, fichas claras y
                    selección rápida para cotizar o comprar sin complicaciones.
                  </p>
                </>
              )}
              {activeMockup === 'sistema' && (
                <>
                  <span className="font-mono text-4xl font-bold text-[#A0B85B] tabular-nums block">
                    03
                  </span>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    Herramientas administrativas a la medida
                  </h3>
                  <p className="text-sm sm:text-base text-[#E8D9C5]/85 leading-relaxed">
                    Organiza solicitudes, mantenimientos, inventarios y pendientes de equipo desde
                    interfaces limpias adaptadas a escritorio y dispositivos móviles.
                  </p>
                </>
              )}

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('proyectos')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFFDF8] text-[#292725] text-sm font-medium hover:bg-[#E8D9C5] transition-colors"
                >
                  Ver proyectos demostrativos
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Composición de mockup ancho + móvil superpuesto */}
            <div className="lg:col-span-7 relative">
              <div className="rounded-xl border border-[#43352F] bg-[#FFFDF8] text-[#292725] overflow-hidden">
                <div className="px-5 py-3 bg-[#F7F1E8] border-b border-[#E8D9C5] flex items-center justify-between text-xs text-[#43352F]/75">
                  <span className="font-mono">
                    {activeMockup === 'sitio'
                      ? 'estudio-comercial.web'
                      : activeMockup === 'catalogo'
                        ? 'catalogo-digital.web'
                        : 'panel-control.app'}
                  </span>
                  <span>Arquitectura de vista</span>
                </div>

                {activeMockup === 'sitio' && (
                  <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                    <div className="sm:col-span-7 space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="w-12 h-1 bg-[#C76F4B]" />
                        <h4 className="font-display font-bold text-xl text-[#43352F]">
                          Propuesta de valor en primer plano
                        </h4>
                        <p className="text-xs text-[#292725]/75 leading-relaxed">
                          Navegación clara, presentación ordenada de servicios y botones visibles
                          para iniciar contacto inmediato.
                        </p>
                      </div>
                      <div className="flex gap-2.5">
                        <span className="px-3.5 py-2 rounded-md bg-[#173B53] text-[#FFFDF8] text-xs font-medium">
                          Solicitar cotización
                        </span>
                        <span className="px-3.5 py-2 rounded-md border border-[#E8D9C5] text-[#43352F] text-xs">
                          Catálogo
                        </span>
                      </div>
                    </div>
                    <div className="sm:col-span-5 rounded-lg bg-[#E8D9C5] p-4 flex flex-col justify-between">
                      <ChacSymbol mode="color" sizePx={36} />
                      <div className="space-y-1.5 mt-6">
                        <div className="h-2.5 w-4/5 rounded bg-[#43352F]/20" />
                        <div className="h-2.5 w-3/5 rounded bg-[#43352F]/15" />
                      </div>
                    </div>
                  </div>
                )}

                {activeMockup === 'catalogo' && (
                  <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { name: 'Tablero Nogal', sub: 'Maderas arquitectónicas', tone: '#43352F' },
                      { name: 'Torno V40', sub: 'Maquinaria industrial', tone: '#173B53' },
                      { name: 'Kit 4X4 Pro', sub: 'Equipamiento exterior', tone: '#C76F4B' },
                    ].map((card) => (
                      <div
                        key={card.name}
                        className="rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] p-4 space-y-3"
                      >
                        <div
                          className="h-20 rounded-md flex items-end p-2.5"
                          style={{ backgroundColor: card.tone }}
                        >
                          <span className="text-[11px] font-mono text-[#FFFDF8]">
                            Ficha técnica
                          </span>
                        </div>
                        <div>
                          <p className="font-display font-semibold text-sm text-[#43352F]">
                            {card.name}
                          </p>
                          <p className="text-xs text-[#43352F]/70 mt-0.5">{card.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeMockup === 'sistema' && (
                  <div className="p-6 sm:p-8 space-y-3">
                    {[
                      { id: 'SOL-104', area: 'Mantenimiento preventivo · Planta B', tag: 'En curso', color: '#347F9D' },
                      { id: 'SOL-105', area: 'Control de inventario · Sucursal Norte', tag: 'Al día', color: '#78866A' },
                      { id: 'SOL-106', area: 'Seguimiento comercial · Cotizaciones', tag: 'Prioritario', color: '#C76F4B' },
                    ].map((row) => (
                      <div
                        key={row.id}
                        className="rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] px-4 py-3 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs text-[#173B53] tabular-nums shrink-0">
                            {row.id}
                          </span>
                          <span className="text-sm font-medium text-[#43352F] truncate">
                            {row.area}
                          </span>
                        </div>
                        <span
                          className="text-xs font-medium shrink-0"
                          style={{ color: row.color }}
                        >
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ADELANTO ASIMÉTRICO DE SERVICIOS */}
      <section className="py-16 sm:py-24 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#E8D9C5]">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs text-[#347F9D]">Capacidades del estudio</p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#43352F] tracking-tight [text-wrap:balance]">
                Seis áreas de servicio con enfoque comercial
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('servicios')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#43352F] text-[#FFFDF8] text-sm font-medium hover:bg-[#292725] transition-colors"
              >
                Ver mapa completo de servicios
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Composición bento editorial mixta */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-[#FFFDF8] border border-[#E8D9C5] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-8 hover:border-[#B5A18C] transition-colors">
              <div className="flex items-start justify-between gap-4">
                <span className="font-display font-bold text-5xl text-[#E8D9C5] leading-none tabular-nums">
                  01
                </span>
                <ChacSymbol mode="color" sizePx={36} />
              </div>
              <div className="space-y-2.5 max-w-lg">
                <h3 className="font-display font-semibold text-2xl text-[#43352F]">
                  {SERVICES[0].title}
                </h3>
                <p className="text-base text-[#292725]/80 leading-relaxed">
                  {SERVICES[0].description}
                </p>
              </div>
            </div>

            <div className="md:col-span-5 bg-[#C76F4B] text-[#FFFDF8] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-8">
              <span className="font-display font-bold text-5xl text-[#FFFDF8]/35 leading-none tabular-nums">
                02
              </span>
              <div className="space-y-2.5">
                <h3 className="font-display font-semibold text-2xl text-[#FFFFFF]">
                  {SERVICES[1].title}
                </h3>
                <p className="text-sm sm:text-base text-[#FFFDF8]/90 leading-relaxed">
                  {SERVICES[1].description}
                </p>
              </div>
            </div>

            <div className="md:col-span-5 bg-[#173B53] text-[#FFFDF8] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-8">
              <span className="font-display font-bold text-5xl text-[#82C4D9]/40 leading-none tabular-nums">
                03
              </span>
              <div className="space-y-2.5">
                <h3 className="font-display font-semibold text-2xl text-[#FFFFFF]">
                  {SERVICES[2].title}
                </h3>
                <p className="text-sm sm:text-base text-[#E8D9C5]/90 leading-relaxed">
                  {SERVICES[2].description}
                </p>
              </div>
            </div>

            <div className="md:col-span-7 bg-[#E8D9C5] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-8">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-5xl text-[#43352F]/25 leading-none tabular-nums">
                  04
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('servicios')}
                  className="text-xs font-medium text-[#173B53] hover:text-[#43352F] inline-flex items-center gap-1"
                >
                  Explorar 04, 05 y 06
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-[#B5A18C]/40">
                {SERVICES.slice(3).map((srv) => (
                  <div key={srv.id} className="space-y-1.5">
                    <span className="font-mono text-xs text-[#173B53] tabular-nums">
                      {srv.number}
                    </span>
                    <h3 className="font-display font-semibold text-base text-[#43352F]">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-[#292725]/80 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MUESTRA EDITORIAL DE PROYECTOS DE GRAN FORMATO */}
      <section className="py-16 sm:py-24 bg-[#FFFDF8] border-t border-[#E8D9C5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs text-[#347F9D]">
                Portafolio demostrativo
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#43352F] tracking-tight [text-wrap:balance]">
                Cinco proyectos para explorar en detalle
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('proyectos')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#173B53] hover:text-[#C76F4B] transition-colors self-start sm:self-auto"
            >
              Ver los cinco proyectos
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dos showcases de gran escala */}
          <div className="space-y-12">
            {PROJECTS.slice(0, 2).map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <div
                  key={project.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F7F1E8] border border-[#E8D9C5] rounded-2xl p-6 sm:p-8 lg:p-10"
                >
                  <div
                    className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="group relative block w-full rounded-xl overflow-hidden border border-[#E8D9C5] bg-[#292725] text-left"
                    >
                      <img
                        src={project.image}
                        alt={`Maqueta visual de ${project.name}`}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </button>
                  </div>

                  <div
                    className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : ''}`}
                  >
                    <div className="flex items-center gap-2 text-xs text-[#43352F]/70">
                      <span>{project.solutionType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#78866A]">{project.status}</span>
                    </div>
                    <h3 className="font-display font-bold text-3xl text-[#43352F]">
                      {project.name}
                    </h3>
                    <p className="text-base text-[#292725]/85 leading-relaxed">
                      {project.description}
                    </p>
                    <p className="text-sm text-[#43352F]/75">
                      {project.mockupSubtitle}
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#173B53] text-[#FFFDF8] text-sm font-medium hover:bg-[#12364A] transition-colors"
                      >
                        Abrir maqueta interactiva
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tira horizontal para los otros 3 proyectos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.slice(2).map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                className="group text-left rounded-xl border border-[#E8D9C5] bg-[#F7F1E8] overflow-hidden hover:border-[#173B53] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#292725]">
                  <img
                    src={project.image}
                    alt={`Maqueta de ${project.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#43352F]/70 mb-1">
                      <span>{project.solutionType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#78866A] font-medium">{project.status}</span>
                    </div>
                    <h3 className="font-display font-semibold text-xl text-[#43352F]">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#292725]/80 mt-1">{project.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173B53] pt-2">
                    Probar maqueta
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
