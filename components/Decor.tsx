import type { ReactNode } from "react";

// Piezas decorativas del modo plano. Todas son aria-hidden, sin foco y sin
// eventos de puntero (clase .decor); colores y opacidades salen de las
// variables --decor-* de globals.css, que cambian con el tema.
// El tamaño y la posición se pasan con className desde la sección.

type DecorProps = { className?: string };

/** Anillo de contorno muy tenue. */
export function Ring({ className = "" }: DecorProps) {
  return <span aria-hidden="true" className={`decor decor-ring ${className}`} />;
}

/** Disco hundido (sombra interior neumórfica). `float` activa la flotación lenta. */
export function SunkenDisc({
  className = "",
  float = false,
}: DecorProps & { float?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`decor decor-disc ${float ? "decor-float" : ""} ${className}`}
    />
  );
}

/** Retícula de puntos que se desvanece hacia los bordes. */
export function Dots({ className = "" }: DecorProps) {
  return <span aria-hidden="true" className={`decor decor-dots ${className}`} />;
}

type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

/** Esquina en "L" en color de acento. */
export function Corner({
  position,
  className = "",
}: DecorProps & { position: CornerPosition }) {
  return (
    <span
      aria-hidden="true"
      className={`decor decor-corner decor-corner-${position} ${className}`}
    />
  );
}

/** Línea corta de acento antes de una etiqueta de sección. */
export function AccentLine({ className = "" }: DecorProps) {
  return (
    <span aria-hidden="true" className={`decor decor-line ${className}`} />
  );
}

/** Capa que agrupa la decoración de una sección: detrás del contenido y oculta. */
export function DecorLayer({
  children,
  className = "",
}: DecorProps & { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Número fantasma enorme detrás del título. El número se pinta con
 * ::before (content: attr(data-n)): no es texto del DOM, así que ni lo lee
 * un lector de pantalla ni aparece al buscar en la página.
 */
export function GhostNumber({
  value,
  className = "",
}: DecorProps & { value: string }) {
  return (
    <span
      aria-hidden="true"
      data-n={value}
      className={`decor decor-ghost ${className}`}
    />
  );
}

/** Comillas decorativas enormes (SVG en línea). */
export function QuoteMark({ className = "" }: DecorProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 64 48"
      className={`decor decor-quote ${className}`}
    >
      <path d="M0 48V28C0 12 8 3 24 0l3 7C18 10 14 15 13 22h11v26H0Zm37 0V28c0-16 8-25 24-28l3 7c-9 3-13 8-14 15h11v26H37Z" />
    </svg>
  );
}
