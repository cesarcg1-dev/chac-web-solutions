import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ChacSymbol } from './ChacLogo';
import { NAV_ITEMS, ViewId } from '../data/studioData';

interface NavbarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: ViewId) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F1E8]/95 backdrop-blur-sm border-b border-[#E8D9C5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Marca CHAC en una línea */}
        <button
          type="button"
          onClick={() => handleSelect('inicio')}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B53] rounded-md"
          aria-label="Chac Web Solutions, ir a Inicio"
        >
          <ChacSymbol mode="color" sizePx={28} />
          <span className="font-display font-bold text-lg tracking-[0.14em] text-[#12364A] whitespace-nowrap shrink-0">
            CHAC
          </span>
        </button>

        {/* Zona 2: Enlaces de navegación en una sola línea */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#43352F]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B53] ${
                  isActive
                    ? 'text-[#12364A] font-semibold'
                    : 'text-[#43352F]/80 hover:text-[#12364A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#173B53] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zona 3: 1 acción primaria + botón menú móvil */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contacto')}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B53] ${
              activeView === 'contacto'
                ? 'bg-[#12364A] text-[#FFFDF8]'
                : 'bg-[#173B53] text-[#FFFDF8] hover:bg-[#12364A]'
            }`}
          >
            Contacto
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E8D9C5] bg-[#FFFDF8] text-[#43352F] hover:border-[#B5A18C] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8D9C5] bg-[#FFFDF8] px-4 py-4">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F7F1E8] text-[#12364A] font-semibold'
                      : 'text-[#43352F] hover:bg-[#F7F1E8]/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('contacto')}
              className="mt-2 w-full text-center px-4 py-3 rounded-lg text-base font-medium bg-[#173B53] text-[#FFFDF8] hover:bg-[#12364A] transition-colors"
            >
              Contacto
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
