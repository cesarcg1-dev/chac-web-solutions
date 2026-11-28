import React from 'react';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { ChacLogo } from './ChacLogo';
import { CONTACT_DETAILS, NAV_ITEMS, ViewId } from '../data/studioData';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
  onOpenBrandKit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBrandKit }) => {
  return (
    <footer className="bg-[#292725] text-[#F7F1E8] border-t border-[#43352F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#43352F]">
          <div className="md:col-span-5 space-y-4">
            <ChacLogo variant="oscura" size="md" />
            <p className="text-sm text-[#E8D9C5]/80 max-w-sm leading-relaxed">
              Soluciones digitales para tu negocio. Diseño web, comercio electrónico,
              marketing digital y herramientas tecnológicas prácticas.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-mono tracking-wider text-[#B5A18C] mb-4">
              Navegación
            </h2>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#F7F1E8]/85 hover:text-[#FFFFFF] transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="text-[#F7F1E8]/85 hover:text-[#FFFFFF] transition-colors text-left"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-5">
            <div>
              <h2 className="text-xs font-mono tracking-wider text-[#B5A18C]">
                Contacto
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`https://wa.me/${CONTACT_DETAILS.whatsappE164}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-[#82C4D9] hover:text-[#FFFFFF] transition-colors font-medium"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{CONTACT_DETAILS.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="inline-flex items-start gap-2 text-[#E8D9C5]/85 hover:text-[#FFFFFF] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{CONTACT_DETAILS.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2 text-[#E8D9C5]/85">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CONTACT_DETAILS.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-mono tracking-wider text-[#B5A18C]">
                Identidad y cotización
              </h2>
              <div className="mt-4 flex flex-col items-start gap-2.5 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="text-[#82C4D9] hover:text-[#FFFFFF] transition-colors font-medium"
                >
                  Solicitar cotización
                </button>
                <button
                  type="button"
                  onClick={onOpenBrandKit}
                  className="text-[#E8D9C5]/85 hover:text-[#FFFFFF] transition-colors"
                >
                  Ver variantes de logotipo (Brand Kit)
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B5A18C]">
          <p>© 2026 Chac Web Solutions. Todos los derechos reservados.</p>
          <p>Estudio digital · Soluciones comerciales y operativas</p>
        </div>
      </div>
    </footer>
  );
};
