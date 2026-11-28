import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ServiceItem, SERVICES } from '../data/studioData';

interface ServicesViewProps {
  onRequestServiceInfo: (serviceTitle: string) => void;
}

const ServiceVisualBlock: React.FC<{ type: ServiceItem['graphicType']; dark?: boolean }> = ({
  type,
  dark = false,
}) => {
  switch (type) {
    case 'presence':
      return (
        <div className="rounded-xl border border-[#E8D9C5] bg-[#F7F1E8] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#E8D9C5] pb-2.5">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <polygon points="32,4 56,17.5 48.5,22 32,12.5 16.5,21.5 9,17" fill="#12364A" />
                <polygon points="9,17 16.5,21.5 16.5,42.5 9,47" fill="#347F9D" />
                <polygon points="9,47 16.5,42.5 32,51.5 48.5,42 56,46.5 32,60" fill="#173B53" />
                <polygon points="47,26.5 52,29.4 52,34.6 47,37.5 42,34.6 42,29.4" fill="#83A94B" />
              </svg>
              <span className="font-display font-semibold text-xs text-[#12364A]">
                Identidad + Web
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#347F9D]">Diseño corporativo</span>
          </div>
          <div className="grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-7 bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg p-3 space-y-2">
              <div className="w-10 h-1 bg-[#C76F4B]" />
              <div className="h-3 w-4/5 rounded bg-[#43352F]/80" />
              <div className="h-2 w-3/5 rounded bg-[#B5A18C]/60" />
              <div className="pt-1 flex gap-1.5">
                <span className="px-2 py-1 rounded bg-[#173B53] text-[#FFFDF8] text-[10px]">
                  Contacto
                </span>
                <span className="px-2 py-1 rounded border border-[#E8D9C5] text-[10px] text-[#43352F]">
                  Servicios
                </span>
              </div>
            </div>
            <div className="col-span-5 bg-[#173B53] rounded-lg p-3 flex flex-col justify-between text-[#FFFDF8]">
              <span className="text-[10px] font-mono text-[#82C4D9]">Paleta</span>
              <div className="flex gap-1.5 pt-4">
                <span className="w-4 h-4 rounded-sm bg-[#82C4D9]" />
                <span className="w-4 h-4 rounded-sm bg-[#83A94B]" />
                <span className="w-4 h-4 rounded-sm bg-[#FFFDF8]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'marketing':
      return (
        <div className="rounded-xl bg-[#292725]/20 border border-[#FFFDF8]/20 p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#FFFDF8]/80">
            <span>Campaña comercial</span>
            <span className="text-[#D6A94D]">Temporada</span>
          </div>
          <div className="bg-[#FFFDF8] text-[#292725] rounded-lg p-3.5 space-y-2">
            <div className="h-2.5 w-2/3 rounded bg-[#C76F4B]" />
            <div className="h-2 w-full rounded bg-[#E8D9C5]" />
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] font-mono text-[#43352F]/70">Anuncios y redes</span>
              <span className="px-2 py-0.5 rounded bg-[#D6A94D] text-[#292725] text-[10px] font-medium">
                Promoción
              </span>
            </div>
          </div>
        </div>
      );

    case 'commerce':
      return (
        <div className="rounded-xl bg-[#FFFDF8]/5 border border-[#FFFDF8]/15 p-4 grid grid-cols-3 gap-2.5">
          {[
            { name: 'Producto A', accent: '#C76F4B' },
            { name: 'Producto B', accent: '#83A94B' },
            { name: 'Producto C', accent: '#82C4D9' },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-lg bg-[#FFFDF8] text-[#292725] p-2.5 space-y-2"
            >
              <div
                className="h-10 rounded"
                style={{ backgroundColor: item.accent, opacity: 0.85 }}
              />
              <div className="h-2 w-4/5 rounded bg-[#43352F]/75" />
              <div className="h-1.5 w-1/2 rounded bg-[#B5A18C]" />
            </div>
          ))}
        </div>
      );

    case 'management':
      return (
        <div className="rounded-xl bg-[#FFFDF8] border border-[#B5A18C]/40 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-[#E8D9C5]">
            <span className="font-display font-semibold text-[#43352F]">
              Tablero operativo
            </span>
            <span className="font-mono text-[10px] text-[#347F9D]">Inventario · Órdenes</span>
          </div>
          {[
            { code: 'INV-01', label: 'Control de existencias', state: 'Actualizado', tone: '#78866A' },
            { code: 'ORD-18', label: 'Solicitudes de servicio', state: 'En proceso', tone: '#347F9D' },
            { code: 'ENT-09', label: 'Entregas programadas', state: 'Pendiente', tone: '#C76F4B' },
          ].map((row) => (
            <div
              key={row.code}
              className="flex items-center justify-between bg-[#F7F1E8] rounded px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-[11px] text-[#173B53] tabular-nums">
                  {row.code}
                </span>
                <span className="text-[#43352F] truncate">{row.label}</span>
              </div>
              <span className="text-[11px] font-medium shrink-0" style={{ color: row.tone }}>
                {row.state}
              </span>
            </div>
          ))}
        </div>
      );

    case 'analytics':
      return (
        <div
          className={`rounded-xl border p-4 space-y-3 ${
            dark
              ? 'bg-[#292725]/25 border-[#FFFDF8]/20 text-[#FFFDF8]'
              : 'bg-[#FFFDF8] border-[#E8D9C5]'
          }`}
        >
          <div className="flex items-end gap-2 h-20 pt-2">
            {[38, 62, 48, 84, 70, 96].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  height: `${h}%`,
                  backgroundColor: i === 5 ? '#D6A94D' : 'rgba(255,253,248,0.75)',
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#FFFDF8]/85 pt-2 border-t border-[#FFFDF8]/15">
            <span>Indicadores</span>
            <span>Reportes de resultados</span>
          </div>
        </div>
      );

    case 'automation':
      return (
        <div className="rounded-xl bg-[#12364A] border border-[#347F9D]/40 p-4 space-y-3 text-[#FFFDF8]">
          <div className="flex items-center justify-between gap-2">
            <div className="px-3 py-2 rounded bg-[#173B53] border border-[#82C4D9]/30 text-[11px] font-mono">
              Entrada
            </div>
            <div className="flex-1 h-[1.5px] bg-[#82C4D9]/50" />
            <div className="w-8 h-8 rounded-lg bg-[#83A94B] flex items-center justify-center font-mono text-[11px] font-bold text-[#12364A]">
              IA
            </div>
            <div className="flex-1 h-[1.5px] bg-[#82C4D9]/50" />
            <div className="px-3 py-2 rounded bg-[#173B53] border border-[#A0B85B]/40 text-[11px] font-mono">
              Acción
            </div>
          </div>
          <p className="text-[11px] text-[#82C4D9] font-mono">
            Integraciones · Mantenimiento · Asistencia técnica
          </p>
        </div>
      );
  }
};

export const ServicesView: React.FC<ServicesViewProps> = ({ onRequestServiceInfo }) => {
  const s01 = SERVICES[0];
  const s02 = SERVICES[1];
  const s03 = SERVICES[2];
  const s04 = SERVICES[3];
  const s05 = SERVICES[4];
  const s06 = SERVICES[5];

  return (
    <div>
      {/* Cabecera editorial */}
      <section className="studio-grid-bg border-b border-[#E8D9C5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-mono text-[#347F9D]">Catálogo de servicios</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#43352F] tracking-tight leading-[1.03] [text-wrap:balance]">
                Seis capacidades digitales diseñadas para negocios reales
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#292725]/80 leading-relaxed">
                Cada bloque resuelve un frente concreto de tu operación: imagen comercial,
                atracción de clientes, ventas, control interno, medición y soporte continuo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Composición editorial asimétrica de los 6 servicios */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Fila 1: 7 cols Marfil + 5 cols Terracota */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-7 bg-[#FFFDF8] border border-[#E8D9C5] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-8 hover:border-[#B5A18C] transition-colors"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 space-y-3">
                  <span className="font-display font-bold text-6xl text-[#E8D9C5] leading-none block tabular-nums">
                    01
                  </span>
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#43352F]">
                    {s01.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#292725]/80 leading-relaxed">
                    {s01.description}
                  </p>
                </div>
                <div className="md:col-span-7">
                  <ServiceVisualBlock type={s01.graphicType} />
                </div>
              </div>

              <div className="pt-5 border-t border-[#E8D9C5] flex items-center justify-between">
                <span className="text-xs font-mono text-[#347F9D]">{s01.number} Imagen y web</span>
                <button
                  type="button"
                  onClick={() => onRequestServiceInfo(s01.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#173B53] hover:text-[#C76F4B] transition-colors"
                >
                  Solicitar información
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="lg:col-span-5 bg-[#C76F4B] text-[#FFFDF8] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display font-bold text-6xl text-[#FFFDF8]/30 leading-none tabular-nums">
                    02
                  </span>
                  <span className="font-mono text-xs text-[#FFFDF8]/80">{s02.number}</span>
                </div>
                <div className="space-y-2.5">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    {s02.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#FFFDF8]/90 leading-relaxed">
                    {s02.description}
                  </p>
                </div>
                <ServiceVisualBlock type={s02.graphicType} dark />
              </div>

              <div className="pt-5 border-t border-[#FFFDF8]/25">
                <button
                  type="button"
                  onClick={() => onRequestServiceInfo(s02.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#FFFFFF] hover:text-[#F7F1E8] transition-colors"
                >
                  Solicitar información
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          </div>

          {/* Fila 2: 5 cols Carbón + 7 cols Arena */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-5 bg-[#292725] text-[#FFFDF8] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display font-bold text-6xl text-[#FFFDF8]/20 leading-none tabular-nums">
                    03
                  </span>
                  <span className="font-mono text-xs text-[#82C4D9]">{s03.number}</span>
                </div>
                <div className="space-y-2.5">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    {s03.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#E8D9C5]/90 leading-relaxed">
                    {s03.description}
                  </p>
                </div>
                <ServiceVisualBlock type={s03.graphicType} dark />
              </div>

              <div className="pt-5 border-t border-[#43352F]">
                <button
                  type="button"
                  onClick={() => onRequestServiceInfo(s03.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#82C4D9] hover:text-[#FFFFFF] transition-colors"
                >
                  Solicitar información
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="lg:col-span-7 bg-[#E8D9C5] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 space-y-3">
                  <span className="font-display font-bold text-6xl text-[#43352F]/20 leading-none block tabular-nums">
                    04
                  </span>
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#43352F]">
                    {s04.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#292725]/85 leading-relaxed">
                    {s04.description}
                  </p>
                </div>
                <div className="md:col-span-7">
                  <ServiceVisualBlock type={s04.graphicType} />
                </div>
              </div>

              <div className="pt-5 border-t border-[#B5A18C]/45 flex items-center justify-between">
                <span className="text-xs font-mono text-[#43352F]/75">
                  {s04.number} Operación interna
                </span>
                <button
                  type="button"
                  onClick={() => onRequestServiceInfo(s04.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#173B53] hover:text-[#43352F] transition-colors"
                >
                  Solicitar información
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          </div>

          {/* Fila 3: 6 cols Verde olivo + 6 cols Azul profundo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6 bg-[#78866A] text-[#FFFDF8] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display font-bold text-6xl text-[#FFFDF8]/25 leading-none tabular-nums">
                    05
                  </span>
                  <span className="font-mono text-xs text-[#FFFDF8]/85">{s05.number}</span>
                </div>
                <div className="space-y-2.5">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    {s05.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#FFFDF8]/90 leading-relaxed">
                    {s05.description}
                  </p>
                </div>
                <ServiceVisualBlock type={s05.graphicType} dark />
              </div>

              <div className="pt-5 border-t border-[#FFFDF8]/20">
                <button
                  type="button"
                  onClick={() => onRequestServiceInfo(s05.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#FFFFFF] hover:text-[#F7F1E8] transition-colors"
                >
                  Solicitar información
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="lg:col-span-6 bg-[#173B53] text-[#FFFDF8] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display font-bold text-6xl text-[#82C4D9]/30 leading-none tabular-nums">
                    06
                  </span>
                  <span className="font-mono text-xs text-[#A0B85B]">{s06.number}</span>
                </div>
                <div className="space-y-2.5">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    {s06.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#E8D9C5]/90 leading-relaxed">
                    {s06.description}
                  </p>
                </div>
                <ServiceVisualBlock type={s06.graphicType} dark />
              </div>

              <div className="pt-5 border-t border-[#347F9D]/40">
                <button
                  type="button"
                  onClick={() => onRequestServiceInfo(s06.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#A0B85B] hover:text-[#FFFFFF] transition-colors"
                >
                  Solicitar información
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </div>
  );
};
