import React, { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { ChacLogo, getChacLogoSvgMarkup, LogoVariant } from './ChacLogo';
import { AZUL_PROFESIONAL_PALETTE, TIERRA_MODERNA_PALETTE } from '../data/studioData';

interface BrandKitDrawerProps {
  open: boolean;
  onClose: () => void;
}

type SurfacePreset = 'marfil' | 'crema' | 'carbon' | 'azul';

const SURFACES: Record<SurfacePreset, { label: string; bg: string; isDark: boolean }> = {
  marfil: { label: 'Marfil #FFFDF8', bg: '#FFFDF8', isDark: false },
  crema: { label: 'Crema #F7F1E8', bg: '#F7F1E8', isDark: false },
  carbon: { label: 'Carbón #292725', bg: '#292725', isDark: true },
  azul: { label: 'Azul profundo #173B53', bg: '#173B53', isDark: true },
};

const LOGO_VARIANTS: { id: LogoVariant; title: string; note: string }[] = [
  {
    id: 'horizontal',
    title: '01. Horizontal',
    note: 'Uso principal en encabezados, documentos comerciales y portadas.',
  },
  {
    id: 'vertical',
    title: '02. Vertical',
    note: 'Ideal para presentaciones centradas, sellos institucionales y cubiertas.',
  },
  {
    id: 'isotipo',
    title: '03. Isotipo independiente',
    note: 'Símbolo hexagonal en forma de C para favicons, iconos de app y avatares.',
  },
  {
    id: 'monocromatica',
    title: '04. Monocromática',
    note: 'Versión a una tinta que conserva proporciones y lectura en impresos.',
  },
  {
    id: 'oscura',
    title: '05. Para fondos oscuros',
    note: 'Adaptación optimizada para superficies Carbón y Azul profundo.',
  },
];

export const BrandKitDrawer: React.FC<BrandKitDrawerProps> = ({ open, onClose }) => {
  const [surface, setSurface] = useState<SurfacePreset>('marfil');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  const activeSurface = SURFACES[surface];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#292725]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brandkit-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full overflow-y-auto bg-[#FFFDF8] border-l border-[#E8D9C5] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#FFFDF8] border-b border-[#E8D9C5] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#347F9D]">
              Sistema visual · Azul Profesional
            </p>
            <h2 id="brandkit-title" className="font-display font-bold text-2xl text-[#43352F]">
              Identidad gráfica y variantes de logotipo
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar cajón de identidad"
            className="w-10 h-10 rounded-lg border border-[#E8D9C5] flex items-center justify-center text-[#43352F] hover:border-[#43352F] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-10">
          {/* Selector de superficie */}
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#43352F]">
              Probar comportamiento sobre fondo
            </p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SURFACES) as SurfacePreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSurface(key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                    surface === key
                      ? 'bg-[#173B53] text-[#FFFDF8] border-[#173B53]'
                      : 'bg-[#F7F1E8] text-[#43352F] border-[#E8D9C5]'
                  }`}
                >
                  {SURFACES[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* 5 variantes del logotipo */}
          <div className="space-y-4">
            {LOGO_VARIANTS.map((item) => {
              const forceDarkCanvas = item.id === 'oscura' && !activeSurface.isDark;
              const previewBg = forceDarkCanvas ? '#12364A' : activeSurface.bg;
              const previewIsDark = forceDarkCanvas || activeSurface.isDark;
              const isCopied = copiedKey === item.id;

              return (
                <div
                  key={item.id}
                  className="border border-[#E8D9C5] rounded-xl overflow-hidden bg-[#FFFDF8]"
                >
                  <div
                    className="px-6 py-8 flex items-center justify-center border-b border-[#E8D9C5]"
                    style={{ backgroundColor: previewBg }}
                  >
                    <ChacLogo
                      variant={item.id}
                      size="md"
                      monoTone={previewIsDark ? 'light' : 'dark'}
                    />
                  </div>
                  <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display font-semibold text-sm text-[#43352F]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#292725]/75 mt-0.5">{item.note}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(item.id, getChacLogoSvgMarkup(item.id))}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E8D9C5] text-xs font-medium text-[#173B53] hover:border-[#173B53] transition-colors shrink-0 self-start sm:self-center"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#83A94B]" />
                          SVG copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar SVG
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Paleta del logotipo: Azul Profesional */}
          <div className="space-y-4">
            <div>
              <h3 className="font-display font-semibold text-base text-[#43352F]">
                Paleta cromática del logotipo · Azul Profesional
              </h3>
              <p className="text-xs text-[#43352F]/75 mt-1">
                El azul predomina en la arquitectura del símbolo; el verde actúa como acento
                geométrico de enlace.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {AZUL_PROFESIONAL_PALETTE.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => copyText(swatch.hex, swatch.hex)}
                  className="flex items-center gap-3 p-2.5 rounded-lg border border-[#E8D9C5] bg-[#FFFDF8] hover:border-[#173B53] transition-colors text-left"
                >
                  <span
                    className="w-9 h-9 rounded-md border border-[#E8D9C5] shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#43352F] truncate">
                        {swatch.name}
                      </span>
                      <span className="text-[11px] font-mono text-[#347F9D] shrink-0">
                        {copiedKey === swatch.hex ? 'Copiado' : swatch.hex}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#43352F]/65 truncate">{swatch.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Paleta del sitio: Tierra Moderna */}
          <div className="space-y-4 pb-6">
            <div>
              <h3 className="font-display font-semibold text-base text-[#43352F]">
                Paleta general del sitio · Tierra Moderna
              </h3>
              <p className="text-xs text-[#43352F]/75 mt-1">
                Fondos claros y cálidos, tipografía en café oscuro y carbón, y acentos orgánicos.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {TIERRA_MODERNA_PALETTE.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => copyText(swatch.hex, swatch.hex)}
                  className="p-2.5 rounded-lg border border-[#E8D9C5] bg-[#FFFDF8] hover:border-[#43352F] transition-colors text-left space-y-2"
                >
                  <span
                    className="block w-full h-7 rounded border border-[#E8D9C5]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div>
                    <p className="text-xs font-medium text-[#43352F] truncate">
                      {swatch.name}
                    </p>
                    <p className="text-[11px] font-mono text-[#43352F]/70">
                      {copiedKey === swatch.hex ? 'Copiado' : swatch.hex}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
