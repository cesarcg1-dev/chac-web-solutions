import React from 'react';

export type LogoVariant =
  | 'horizontal'
  | 'vertical'
  | 'isotipo'
  | 'monocromatica'
  | 'oscura';

interface ChacLogoProps {
  variant?: LogoVariant;
  size?: 'sm' | 'md' | 'lg';
  monoTone?: 'dark' | 'light';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * Símbolo geométrico hexagonal inspirado en la letra C (Referencia #4 - Azul Profesional).
 * Mantiene proporciones fijas, construcción sólida y nodo interior de conexión digital.
 */
export function ChacSymbol({
  mode = 'color',
  monoTone = 'dark',
  sizePx = 44,
  className = '',
}: {
  mode?: 'color' | 'oscura' | 'monocromatica';
  monoTone?: 'dark' | 'light';
  sizePx?: number;
  className?: string;
}) {
  const isMono = mode === 'monocromatica';
  const isDarkBg = mode === 'oscura';

  const outerUpper = isMono
    ? monoTone === 'light'
      ? '#FFFFFF'
      : '#12364A'
    : isDarkBg
      ? '#347F9D'
      : '#12364A';

  const outerLower = isMono
    ? monoTone === 'light'
      ? '#FFFFFF'
      : '#12364A'
    : isDarkBg
      ? '#82C4D9'
      : '#173B53';

  const leftSpine = isMono
    ? monoTone === 'light'
      ? 'rgba(255,255,255,0.82)'
      : 'rgba(18,54,74,0.82)'
    : isDarkBg
      ? '#173B53'
      : '#347F9D';

  const innerFacet = isMono
    ? monoTone === 'light'
      ? 'rgba(255,255,255,0.55)'
      : 'rgba(18,54,74,0.55)'
    : isDarkBg
      ? '#82C4D9'
      : '#82C4D9';

  const connectorLine = isMono
    ? monoTone === 'light'
      ? '#FFFFFF'
      : '#12364A'
    : isDarkBg
      ? '#FFFFFF'
      : '#347F9D';

  const accentHex = isMono
    ? monoTone === 'light'
      ? '#FFFFFF'
      : '#12364A'
    : '#83A94B';

  const accentHighlight = isMono
    ? monoTone === 'light'
      ? 'rgba(255,255,255,0.65)'
      : 'rgba(18,54,74,0.65)'
    : '#A0B85B';

  return (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Trazo superior de la C hexagonal */}
      <polygon
        points="32,4 56,17.5 48.5,22 32,12.5 16.5,21.5 9,17"
        fill={outerUpper}
      />
      {/* Columna izquierda sólida de la C hexagonal */}
      <polygon
        points="9,17 16.5,21.5 16.5,42.5 9,47"
        fill={leftSpine}
      />
      {/* Trazo inferior de la C hexagonal */}
      <polygon
        points="9,47 16.5,42.5 32,51.5 48.5,42 56,46.5 32,60"
        fill={outerLower}
      />
      {/* Estructura geométrica interior en C (construcción digital) */}
      <polygon
        points="32,19.5 43.5,26 39,28.6 32,24.6 22.5,30 22.5,34 32,39.4 39,35.4 43.5,38 32,44.5 18.5,36.8 18.5,27.2"
        fill={innerFacet}
      />
      {/* Puente horizontal de conexión interior */}
      <rect x="27" y="30.5" width="15" height="3" rx="1" fill={connectorLine} />
      {/* Nodo terminal hexagonal en Verde acento / Verde lima suave */}
      <polygon
        points="47,26.5 52,29.4 52,34.6 47,37.5 42,34.6 42,29.4"
        fill={accentHex}
      />
      <polygon
        points="47,28.8 49.8,30.4 49.8,33.6 47,35.2 44.2,33.6 44.2,30.4"
        fill={accentHighlight}
      />
    </svg>
  );
}

export const ChacLogo: React.FC<ChacLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  monoTone = 'dark',
  showDescriptor = true,
  className = '',
}) => {
  const scale = size === 'sm' ? 0.78 : size === 'lg' ? 1.25 : 1;
  const symbolPx = Math.round(44 * scale);

  const symbolMode =
    variant === 'monocromatica'
      ? 'monocromatica'
      : variant === 'oscura'
        ? 'oscura'
        : 'color';

  const brandColor =
    variant === 'oscura'
      ? '#FFFFFF'
      : variant === 'monocromatica'
        ? monoTone === 'light'
          ? '#FFFFFF'
          : '#12364A'
        : '#12364A';

  const descriptorColor =
    variant === 'oscura'
      ? '#82C4D9'
      : variant === 'monocromatica'
        ? monoTone === 'light'
          ? 'rgba(255,255,255,0.78)'
          : 'rgba(18,54,74,0.78)'
        : '#347F9D';

  if (variant === 'isotipo') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        <ChacSymbol mode="color" sizePx={symbolPx} />
      </span>
    );
  }

  if (variant === 'vertical') {
    return (
      <span className={`inline-flex flex-col items-center text-center gap-2.5 ${className}`}>
        <ChacSymbol mode={symbolMode} monoTone={monoTone} sizePx={Math.round(54 * scale)} />
        <span className="flex flex-col items-center leading-none">
          <span
            className="font-display font-bold tracking-[0.14em]"
            style={{
              color: brandColor,
              fontSize: `${Math.round(24 * scale)}px`,
            }}
          >
            CHAC
          </span>
          {showDescriptor && (
            <span
              className="mt-1.5 font-sans font-semibold tracking-[0.26em] uppercase"
              style={{
                color: descriptorColor,
                fontSize: `${Math.max(9, Math.round(10 * scale))}px`,
              }}
            >
              WEB SOLUTIONS
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <ChacSymbol mode={symbolMode} monoTone={monoTone} sizePx={symbolPx} />
      <span className="flex flex-col leading-none">
        <span
          className="font-display font-bold tracking-[0.12em] whitespace-nowrap"
          style={{
            color: brandColor,
            fontSize: `${Math.round(22 * scale)}px`,
          }}
        >
          CHAC
        </span>
        {showDescriptor && (
          <span
            className="mt-1 font-sans font-semibold tracking-[0.24em] uppercase whitespace-nowrap"
            style={{
              color: descriptorColor,
              fontSize: `${Math.max(8, Math.round(9.5 * scale))}px`,
            }}
          >
            WEB SOLUTIONS
          </span>
        )}
      </span>
    </span>
  );
};

export function getChacLogoSvgMarkup(variant: LogoVariant): string {
  if (variant === 'isotipo') {
    return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <polygon points="32,4 56,17.5 48.5,22 32,12.5 16.5,21.5 9,17" fill="#12364A"/>
  <polygon points="9,17 16.5,21.5 16.5,42.5 9,47" fill="#347F9D"/>
  <polygon points="9,47 16.5,42.5 32,51.5 48.5,42 56,46.5 32,60" fill="#173B53"/>
  <polygon points="32,19.5 43.5,26 39,28.6 32,24.6 22.5,30 22.5,34 32,39.4 39,35.4 43.5,38 32,44.5 18.5,36.8 18.5,27.2" fill="#82C4D9"/>
  <rect x="27" y="30.5" width="15" height="3" rx="1" fill="#347F9D"/>
  <polygon points="47,26.5 52,29.4 52,34.6 47,37.5 42,34.6 42,29.4" fill="#83A94B"/>
  <polygon points="47,28.8 49.8,30.4 49.8,33.6 47,35.2 44.2,33.6 44.2,30.4" fill="#A0B85B"/>
</svg>`;
  }

  const isDark = variant === 'oscura';
  const isMono = variant === 'monocromatica';
  const c1 = isMono ? '#12364A' : isDark ? '#347F9D' : '#12364A';
  const c2 = isMono ? '#12364A' : isDark ? '#173B53' : '#347F9D';
  const c3 = isMono ? '#12364A' : isDark ? '#82C4D9' : '#173B53';
  const c4 = isMono ? '#12364A' : '#82C4D9';
  const c5 = isMono ? '#12364A' : isDark ? '#FFFFFF' : '#347F9D';
  const g1 = isMono ? '#12364A' : '#83A94B';
  const g2 = isMono ? '#12364A' : '#A0B85B';
  const titleColor = isDark ? '#FFFFFF' : '#12364A';
  const subColor = isDark ? '#82C4D9' : isMono ? '#12364A' : '#347F9D';

  if (variant === 'vertical') {
    return `<svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(58, 6)">
    <polygon points="32,4 56,17.5 48.5,22 32,12.5 16.5,21.5 9,17" fill="${c1}"/>
    <polygon points="9,17 16.5,21.5 16.5,42.5 9,47" fill="${c2}"/>
    <polygon points="9,47 16.5,42.5 32,51.5 48.5,42 56,46.5 32,60" fill="${c3}"/>
    <polygon points="32,19.5 43.5,26 39,28.6 32,24.6 22.5,30 22.5,34 32,39.4 39,35.4 43.5,38 32,44.5 18.5,36.8 18.5,27.2" fill="${c4}"/>
    <rect x="27" y="30.5" width="15" height="3" rx="1" fill="${c5}"/>
    <polygon points="47,26.5 52,29.4 52,34.6 47,37.5 42,34.6 42,29.4" fill="${g1}"/>
    <polygon points="47,28.8 49.8,30.4 49.8,33.6 47,35.2 44.2,33.6 44.2,30.4" fill="${g2}"/>
  </g>
  <text x="90" y="92" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="700" font-size="22" letter-spacing="3" fill="${titleColor}">CHAC</text>
  <text x="90" y="109" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="600" font-size="9" letter-spacing="2.5" fill="${subColor}">WEB SOLUTIONS</text>
</svg>`;
  }

  return `<svg width="240" height="68" viewBox="0 0 240 68" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(4, 2)">
    <polygon points="32,4 56,17.5 48.5,22 32,12.5 16.5,21.5 9,17" fill="${c1}"/>
    <polygon points="9,17 16.5,21.5 16.5,42.5 9,47" fill="${c2}"/>
    <polygon points="9,47 16.5,42.5 32,51.5 48.5,42 56,46.5 32,60" fill="${c3}"/>
    <polygon points="32,19.5 43.5,26 39,28.6 32,24.6 22.5,30 22.5,34 32,39.4 39,35.4 43.5,38 32,44.5 18.5,36.8 18.5,27.2" fill="${c4}"/>
    <rect x="27" y="30.5" width="15" height="3" rx="1" fill="${c5}"/>
    <polygon points="47,26.5 52,29.4 52,34.6 47,37.5 42,34.6 42,29.4" fill="${g1}"/>
    <polygon points="47,28.8 49.8,30.4 49.8,33.6 47,35.2 44.2,33.6 44.2,30.4" fill="${g2}"/>
  </g>
  <text x="78" y="34" font-family="Outfit, sans-serif" font-weight="700" font-size="24" letter-spacing="3" fill="${titleColor}">CHAC</text>
  <text x="79" y="50" font-family="DM Sans, sans-serif" font-weight="600" font-size="9.5" letter-spacing="2.4" fill="${subColor}">WEB SOLUTIONS</text>
</svg>`;
}
