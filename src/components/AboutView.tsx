import React from 'react';
import { ArrowRight, Palette } from 'lucide-react';
import { ChacLogo } from './ChacLogo';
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
    <section className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Encabezado */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-[#E8D9C5]">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono text-[#347F9D]">Sobre Chac Web Solutions</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#43352F] tracking-tight [text-wrap:balance]">
              Proveedor de soluciones digitales enfocadas en resultados prácticos
            </h1>
            <p className="text-base text-[#292725]/85 leading-relaxed max-w-2xl">
              En Chac Web Solutions desarrollamos sitios web, catálogos comerciales, tiendas en
              línea y herramientas administrativas diseñadas para que comercios, talleres,
              distribuidores y empresas de servicios trabajen con mayor orden y proyección.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 sm:p-7 space-y-5">
            <ChacLogo variant="horizontal" size="md" />
            <p className="text-sm text-[#292725]/80 leading-relaxed">
              Nuestra identidad combina el sistema geométrico <strong>Azul Profesional</strong>{' '}
              con la estética editorial <strong>Estudio Elegante</strong> sobre la paleta{' '}
              <strong>Tierra Moderna</strong>.
            </p>
            <button
              type="button"
              onClick={onOpenBrandKit}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#173B53] text-[#173B53] text-xs font-medium hover:bg-[#173B53] hover:text-[#FFFDF8] transition-colors"
            >
              <Palette className="w-4 h-4" />
              Explorar las 5 variantes del logotipo
            </button>
          </div>
        </div>

        {/* Cinco pilares de trabajo */}
        <div>
          <h2 className="font-display font-semibold text-2xl text-[#43352F] mb-8">
            Cómo trabajamos cada proyecto
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABOUT_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#347F9D] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-display font-semibold text-lg text-[#43352F]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#292725]/80 leading-relaxed">{pillar.body}</p>
              </article>
            ))}

            {/* Bloque de cierre directo */}
            <div className="bg-[#173B53] text-[#FFFDF8] rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <span className="font-mono text-xs text-[#82C4D9]">Siguiente paso</span>
                <h3 className="font-display font-semibold text-lg text-[#FFFFFF]">
                  Conversa con nosotros sobre tu negocio
                </h3>
                <p className="text-sm text-[#E8D9C5]/90 leading-relaxed">
                  Cuéntanos qué proceso deseas mejorar o qué herramienta necesitas implementar
                  primero.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFFDF8] text-[#12364A] text-xs font-semibold hover:bg-[#F7F1E8] transition-colors self-start"
              >
                Ir a contacto
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
