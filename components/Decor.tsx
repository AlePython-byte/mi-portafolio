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
