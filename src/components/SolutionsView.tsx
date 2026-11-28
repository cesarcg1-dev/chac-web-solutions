import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, SOLUTIONS } from '../data/studioData';

interface SolutionsViewProps {
  onRequestSolution: (serviceTitle: string) => void;
}

const SOLUTION_PALETTES = [
  { bg: 'bg-[#FFFDF8] border-[#E8D9C5]', dark: false, accent: '#173B53' },
  { bg: 'bg-[#292725] border-[#43352F]', dark: true, accent: '#C76F4B' },
  { bg: 'bg-[#E8D9C5] border-[#B5A18C]/50', dark: false, accent: '#78866A' },
  { bg: 'bg-[#12364A] border-[#347F9D]/40', dark: true, accent: '#82C4D9' },
  { bg: 'bg-[#FFFDF8] border-[#E8D9C5]', dark: false, accent: '#83A94B' },
  { bg: 'bg-[#78866A] border-[#667359]', dark: true, accent: '#D6A94D' },
];

export const SolutionsView: React.FC<SolutionsViewProps> = ({ onRequestSolution }) => {
  const getServiceTitle = (serviceId: string) =>
    SERVICES.find((s) => s.id === serviceId)?.title ?? 'Diseño y presencia digital';

  return (
    <div>
      {/* Cabecera editorial */}
      <section className="studio-grid-bg border-b border-[#E8D9C5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-mono text-[#347F9D]">Necesidades empresariales</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#43352F] tracking-tight leading-[1.03] [text-wrap:balance]">
                Soluciones construidas desde los retos cotidianos del negocio
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#292725]/80 leading-relaxed">
                Cada necesidad comercial u operativa se traduce en una herramienta clara, fácil de
                usar y preparada para crecer con tu empresa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bloques editoriales de necesidades */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {SOLUTIONS.map((item, idx) => {
            const matchedService = getServiceTitle(item.serviceId);
            const tone = SOLUTION_PALETTES[idx % SOLUTION_PALETTES.length];
            const reversed = idx % 2 === 1;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35 }}
                className={`rounded-2xl border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${tone.bg}`}
              >
                <div
                  className={`lg:col-span-7 space-y-4 ${reversed ? 'lg:order-2' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="font-display font-bold text-4xl sm:text-5xl leading-none tabular-nums"
                      style={{ color: tone.accent }}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        tone.dark ? 'text-[#E8D9C5]/75' : 'text-[#43352F]/65'
                      }`}
                    >
                      {matchedService}
                    </span>
                  </div>

                  <h2
                    className={`font-display font-bold text-2xl sm:text-3xl tracking-tight ${
                      tone.dark ? 'text-[#FFFFFF]' : 'text-[#43352F]'
                    }`}
                  >
                    {item.need}
                  </h2>

                  <p
                    className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
                      tone.dark ? 'text-[#E8D9C5]/90' : 'text-[#292725]/85'
                    }`}
                  >
                    {item.explanation}
                  </p>
                </div>

                <div
                  className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}
                >
                  <div
                    className={`rounded-xl p-6 space-y-5 border ${
                      tone.dark
                        ? 'bg-[#FFFDF8] text-[#292725] border-[#E8D9C5]'
                        : 'bg-[#F7F1E8] text-[#292725] border-[#E8D9C5]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono text-[#347F9D]">
                        Enfoque práctico
                      </p>
                      <p className="font-display font-semibold text-base text-[#43352F]">
                        {item.deliverable}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRequestSolution(matchedService)}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#173B53] text-[#FFFDF8] text-xs font-medium hover:bg-[#12364A] transition-colors"
                    >
                      Solicitar propuesta para esta necesidad
                      <ArrowRight className="w-3.5 h-3.5" />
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
