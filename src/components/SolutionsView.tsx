import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, SOLUTIONS } from '../data/studioData';

interface SolutionsViewProps {
  onRequestSolution: (serviceTitle: string) => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = ({ onRequestSolution }) => {
  const getServiceTitle = (serviceId: string) =>
    SERVICES.find((s) => s.id === serviceId)?.title ?? 'Diseño y presencia digital';

  return (
    <section className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 pb-10 border-b border-[#E8D9C5]">
          <p className="text-xs font-mono text-[#347F9D]">Necesidades empresariales</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#43352F] tracking-tight [text-wrap:balance]">
            Soluciones pensadas desde los retos reales de tu negocio
          </h1>
          <p className="text-base text-[#292725]/80 leading-relaxed">
            No partimos de tecnicismos ni modas pasajeras. Traducimos cada necesidad comercial u
            operativa en una herramienta clara y útil.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SOLUTIONS.map((item) => {
            const matchedService = getServiceTitle(item.serviceId);
            return (
              <article
                key={item.id}
                className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E8D9C5]">
                    <span className="font-mono text-xs text-[#347F9D] tabular-nums">
                      Necesidad {item.index}
                    </span>
                    <span className="text-xs text-[#78866A] font-medium">
                      {matchedService}
                    </span>
                  </div>

                  <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#43352F]">
                    {item.need}
                  </h2>

                  <p className="text-sm sm:text-base text-[#292725]/85 leading-relaxed">
                    {item.explanation}
                  </p>
                </div>

                <div className="bg-[#F7F1E8] rounded-lg p-4 border border-[#E8D9C5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-mono text-[#43352F]/65">
                      Qué entregamos
                    </p>
                    <p className="text-sm font-medium text-[#43352F] mt-0.5">
                      {item.deliverable}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestSolution(matchedService)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#173B53] text-[#FFFDF8] text-xs font-medium hover:bg-[#12364A] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Cotizar enfoque
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
