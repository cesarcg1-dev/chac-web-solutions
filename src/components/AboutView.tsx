import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Palette } from 'lucide-react';
import { ChacLogo, ChacSymbol } from './ChacLogo';
import { ABOUT_PILLARS, ViewId } from '../data/studioData';

interface AboutViewProps {
  onNavigate: (view: ViewId) => void;
  onOpenBrandKit: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigate,
  onOpenBrandKit,
}) => {
  return (
    <div>
      {/* Portada editorial de Nosotros */}
      <section className="studio-grid-bg border-b border-[#E8D9C5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#347F9D]">Chac Web Solutions</p>
                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#43352F] tracking-tight leading-[1.03] [text-wrap:balance]">
                  Tecnología aplicada a las necesidades reales del negocio
                </h1>
                <p className="text-base sm:text-lg text-[#292725]/85 leading-relaxed max-w-2xl">
                  Somos un proveedor de soluciones digitales orientado a comercios, talleres,
                  distribuidores, empresas de servicios y negocios industriales que buscan
                  profesionalizar su presencia y ordenar su operación.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#173B53] text-[#FFFDF8] text-sm font-medium hover:bg-[#12364A] transition-colors"
                >
                  Conversar sobre un proyecto
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenBrandKit}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#B5A18C] bg-[#FFFDF8] text-[#43352F] text-sm font-medium hover:border-[#43352F] transition-colors"
                >
                  <Palette className="w-4 h-4 text-[#347F9D]" />
                  Ver variantes de logotipo
                </button>
              </div>
            </div>

            {/* Bloque oscuro de identidad CHAC */}
            <div className="lg:col-span-5 bg-[#292725] text-[#FFFDF8] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-8 relative overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <ChacLogo variant="oscura" size="md" />
                <ChacSymbol mode="oscura" sizePx={32} className="opacity-30" />
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono text-[#82C4D9]">
                  Identidad visual · Estudio Elegante
                </p>
                <p className="text-sm text-[#E8D9C5]/90 leading-relaxed">
                  El símbolo hexagonal en forma de <strong>C</strong> bajo la paleta{' '}
                  <strong>Azul Profesional</strong> convive con superficies cálidas{' '}
                  <strong>Tierra Moderna</strong> para proyectar cercanía y precisión técnica.
                </p>
              </div>

              <div className="pt-4 border-t border-[#43352F] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {['#12364A', '#347F9D', '#82C4D9', '#83A94B', '#C76F4B', '#D6A94D'].map(
                    (hex) => (
                      <span
                        key={hex}
                        className="w-5 h-5 rounded border border-[#FFFDF8]/20"
                        style={{ backgroundColor: hex }}
                      />
                    )
                  )}
                </div>
                <button
                  type="button"
                  onClick={onOpenBrandKit}
                  className="text-xs font-medium text-[#82C4D9] hover:text-[#FFFFFF] transition-colors"
                >
                  Abrir Brand Kit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifiesto de 5 pilares en formato editorial limpio (sin tarjetas repetidas) */}
      <section className="py-14 sm:py-20 bg-[#FFFDF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-8 border-b border-[#E8D9C5] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#43352F]">
              Principios de trabajo
            </h2>
            <p className="text-sm text-[#43352F]/70">
              Claridad operativa y evolución progresiva
            </p>
          </div>

          <div className="divide-y divide-[#E8D9C5]">
            {ABOUT_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3 }}
                className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-2">
                  <span className="font-display font-bold text-3xl sm:text-4xl text-[#C76F4B] tabular-nums">
                    {pillar.index}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#43352F]">
                    {pillar.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-base text-[#292725]/85 leading-relaxed">{pillar.body}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Banda final de cierre */}
          <div className="mt-10 rounded-2xl bg-[#173B53] text-[#FFFDF8] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-xs text-[#82C4D9]">Desarrollo progresivo</p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF]">
                ¿Listo para definir la primera etapa digital de tu empresa?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FFFDF8] text-[#12364A] text-sm font-semibold hover:bg-[#F7F1E8] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
            >
              Solicitar cotización
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
