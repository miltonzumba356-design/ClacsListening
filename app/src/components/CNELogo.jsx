/**
 * Logo CNE — Comissão Nacional Eleitoral de Angola
 * Usa o PNG oficial com fundo transparente (processado via jimp)
 *
 * Variantes:
 *   color  — logo azul original  (fundos claros / brancos)
 *   white  — logo branco invertido (fundos escuros / sidebar)
 *   icon   — só o quadrado CNE (uso em favicons, avatares)
 */

// ─── Logo principal — PNG com fundo transparente ──────────────────────────────
export default function CNELogo({ variant = 'color', height = 38, className = '' }) {
  if (variant === 'white') {
    // No sidebar escuro: aplica filtro brightness para forçar branco
    return (
      <img
        src="/cne-logo-transparent.png"
        alt="CNE — Comissão Nacional Eleitoral de Angola"
        style={{
          height,
          width: 'auto',
          objectFit: 'contain',
          filter: 'brightness(0) invert(1)',   // converte azul → branco puro
        }}
        className={className}
      />
    )
  }

  if (variant === 'gold') {
    // Versão dourada para destaques especiais
    return (
      <img
        src="/cne-logo-transparent.png"
        alt="CNE — Comissão Nacional Eleitoral de Angola"
        style={{
          height,
          width: 'auto',
          objectFit: 'contain',
          filter: 'brightness(0) saturate(100%) invert(68%) sepia(62%) saturate(500%) hue-rotate(5deg) brightness(95%)',
        }}
        className={className}
      />
    )
  }

  // Variante padrão — cores originais, fundo transparente
  return (
    <img
      src="/cne-logo-transparent.png"
      alt="CNE — Comissão Nacional Eleitoral de Angola"
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
      }}
      className={className}
    />
  )
}

// ─── Só o ícone quadrado CNE ──────────────────────────────────────────────────
export function CNEIcon({ size = 36, variant = 'color', className = '' }) {
  const filter = variant === 'white' ? 'brightness(0) invert(1)' : 'none'

  return (
    <div
      className={`flex-shrink-0 overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/cne-logo-transparent.png"
        alt="CNE"
        style={{
          height: size,
          width: 'auto',
          objectFit: 'cover',
          objectPosition: 'left center',
          filter,
          // Corta apenas o quadrado CNE (aprox 30% da largura total)
          maxWidth: size * 1.05,
        }}
      />
    </div>
  )
}

// ─── Logo completo com subtítulo do sistema ───────────────────────────────────
export function CNELogoSystem({ variant = 'color', height = 38, showSystem = true, className = '' }) {
  return (
    <div className={`flex flex-col items-start gap-0.5 ${className}`}>
      <CNELogo variant={variant} height={height} />
      {showSystem && (
        <span
          className="text-[9px] font-semibold tracking-widest uppercase"
          style={{ color: variant === 'white' ? 'rgba(255,255,255,0.5)' : '#B8960C' }}
        >
          Sistema de Monitorização Eleitoral
        </span>
      )}
    </div>
  )
}
