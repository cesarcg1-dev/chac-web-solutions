import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ServiceItem, SERVICES } from '../data/studioData';

interface ServicesViewProps {
  onRequestServiceInfo: (serviceTitle: string) => void;
}

const ServiceGraphic: React.FC<{ type: ServiceItem['graphicType'] }> = ({ type }) => {
  switch (type) {
    case 'presence':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" fill="none" aria-hidden="true">
          <rect width="280" height="120" rx="8" fill="#F7F1E8" />
          <rect x="24" y="20" width="232" height="82" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <line x1="24" y1="38" x2="256" y2="38" stroke="#E8D9C5" />
          <polygon points="44,26 50,29 50,33 44,36 38,33 38,29" fill="#173B53" />
          <rect x="160" y="28" width="24" height="4" rx="2" fill="#B5A18C" />
          <rect x="192" y="28" width="24" height="4" rx="2" fill="#B5A18C" />
          <rect x="224" y="26" width="20" height="8" rx="3" fill="#173B53" />
          <rect x="38" y="50" width="96" height="8" rx="2" fill="#43352F" />
          <rect x="38" y="64" width="76" height="5" rx="2" fill="#B5A18C" />
          <rect x="38" y="75" width="52" height="12" rx="3" fill="#347F9D" />
          <rect x="156" y="48" width="84" height="42" rx="4" fill="#E8D9C5" />
          <polygon points="198,58 214,68 214,82 198,90 182,82 182,68" fill="#82C4D9" opacity="0.55" />
          <circle cx="198" cy="70" r="5" fill="#83A94B" />
        </svg>
      );
    case 'marketing':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" fill="none" aria-hidden="true">
          <rect width="280" height="120" rx="8" fill="#F7F1E8" />
          <rect x="24" y="22" width="132" height="76" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <rect x="36" y="34" width="60" height="6" rx="2" fill="#C76F4B" />
          <rect x="36" y="46" width="102" height="10" rx="2" fill="#43352F" />
          <rect x="36" y="64" width="84" height="5" rx="2" fill="#B5A18C" />
          <rect x="36" y="75" width="44" height="10" rx="3" fill="#173B53" />
          <rect x="170" y="22" width="86" height="34" rx="6" fill="#173B53" />
          <rect x="182" y="33" width="40" height="4" rx="2" fill="#82C4D9" />
          <rect x="182" y="42" width="60" height="4" rx="2" fill="#FFFDF8" opacity="0.65" />
          <rect x="170" y="64" width="86" height="34" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <path d="M184 86 L200 76 L216 80 L238 70" stroke="#83A94B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="238" cy="70" r="3.5" fill="#83A94B" />
        </svg>
      );
    case 'commerce':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" fill="none" aria-hidden="true">
          <rect width="280" height="120" rx="8" fill="#F7F1E8" />
          {[0, 1, 2].map((idx) => {
            const x = 24 + idx * 80;
            return (
              <g key={idx}>
                <rect x={x} y="20" width="72" height="80" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
                <rect x={x + 8} y="28" width="56" height="34" rx="4" fill={idx === 1 ? '#173B53' : '#E8D9C5'} />
                <rect x={x + 8} y="69" width="42" height="5" rx="2" fill="#43352F" />
                <rect x={x + 8} y="79" width="28" height="4" rx="2" fill="#B5A18C" />
                <rect x={x + 42} y="86" width="22" height="8" rx="2" fill={idx === 1 ? '#83A94B' : '#347F9D'} />
              </g>
            );
          })}
        </svg>
      );
    case 'management':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" fill="none" aria-hidden="true">
          <rect width="280" height="120" rx="8" fill="#F7F1E8" />
          <rect x="24" y="18" width="232" height="84" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <rect x="24" y="18" width="56" height="84" rx="6" fill="#173B53" />
          <rect x="34" y="32" width="36" height="4" rx="2" fill="#82C4D9" />
          <rect x="34" y="46" width="32" height="4" rx="2" fill="#FFFDF8" opacity="0.5" />
          <rect x="34" y="58" width="36" height="4" rx="2" fill="#FFFDF8" opacity="0.5" />
          <rect x="34" y="70" width="28" height="4" rx="2" fill="#FFFDF8" opacity="0.5" />
          {[0, 1, 2].map((row) => {
            const y = 30 + row * 22;
            return (
              <g key={row}>
                <rect x="94" y={y} width="146" height="16" rx="3" fill="#F7F1E8" />
                <rect x="102" y={y + 6} width="54" height="4" rx="2" fill="#43352F" />
                <rect x="196" y={y + 5} width="34" height="6" rx="2" fill={row === 0 ? '#83A94B' : '#347F9D'} />
              </g>
            );
          })}
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" fill="none" aria-hidden="true">
          <rect width="280" height="120" rx="8" fill="#F7F1E8" />
          <rect x="24" y="20" width="232" height="82" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <rect x="44" y="66" width="18" height="24" rx="2" fill="#E8D9C5" />
          <rect x="70" y="54" width="18" height="36" rx="2" fill="#82C4D9" />
          <rect x="96" y="44" width="18" height="46" rx="2" fill="#347F9D" />
          <rect x="122" y="34" width="18" height="56" rx="2" fill="#173B53" />
          <rect x="148" y="48" width="18" height="42" rx="2" fill="#83A94B" />
          <line x1="184" y1="34" x2="184" y2="90" stroke="#E8D9C5" />
          <circle cx="218" cy="54" r="18" stroke="#E8D9C5" strokeWidth="6" />
          <path d="M218 36 A18 18 0 0 1 236 54" stroke="#173B53" strokeWidth="6" strokeLinecap="round" />
          <path d="M236 54 A18 18 0 0 1 218 72" stroke="#83A94B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'automation':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" fill="none" aria-hidden="true">
          <rect width="280" height="120" rx="8" fill="#F7F1E8" />
          <rect x="30" y="42" width="54" height="36" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <rect x="40" y="54" width="34" height="4" rx="2" fill="#173B53" />
          <rect x="40" y="62" width="22" height="4" rx="2" fill="#B5A18C" />
          <line x1="84" y1="60" x2="112" y2="60" stroke="#347F9D" strokeWidth="2" />
          <polygon points="140,34 164,48 164,72 140,86 116,72 116,48" fill="#173B53" />
          <polygon points="140,48 150,54 150,66 140,72 130,66 130,54" fill="#83A94B" />
          <line x1="164" y1="60" x2="196" y2="60" stroke="#347F9D" strokeWidth="2" />
          <rect x="196" y="26" width="54" height="28" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <rect x="206" y="38" width="34" height="4" rx="2" fill="#347F9D" />
          <rect x="196" y="66" width="54" height="28" rx="6" fill="#FFFDF8" stroke="#E8D9C5" />
          <rect x="206" y="78" width="34" height="4" rx="2" fill="#78866A" />
        </svg>
      );
  }
};

export const ServicesView: React.FC<ServicesViewProps> = ({ onRequestServiceInfo }) => {
  return (
    <section className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 pb-10 border-b border-[#E8D9C5]">
          <p className="text-xs font-mono text-[#347F9D]">Catálogo de servicios</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#43352F] tracking-tight [text-wrap:balance]">
            Servicios digitales diseñados para cada etapa del negocio
          </h1>
          <p className="text-base text-[#292725]/80 leading-relaxed">
            Abarcamos desde tu imagen digital inicial hasta la automatización operativa, con
            alcances claros y trato directo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 flex flex-col justify-between gap-6 hover:border-[#B5A18C] transition-colors"
            >
              <div className="space-y-5">
                <div className="overflow-hidden rounded-lg border border-[#E8D9C5]/70">
                  <ServiceGraphic type={service.graphicType} />
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs text-[#347F9D] tabular-nums">
                    {service.number}
                  </p>
                  <h2 className="font-display font-semibold text-xl text-[#43352F]">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#292725]/85 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8D9C5]">
                <button
                  type="button"
                  onClick={() => onRequestServiceInfo(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#173B53] hover:text-[#C76F4B] transition-colors whitespace-nowrap"
                >
                  Solicitar información
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
