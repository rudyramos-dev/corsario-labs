type CompassRoseProps = {
  className?: string;
};

/** Rosa de los vientos decorativa, gira lentamente como fondo. */
export function CompassRose({ className = "" }: CompassRoseProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={`animate-spin-slow ${className}`}
    >
      <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 6" />
      <circle cx="100" cy="100" r="8" stroke="currentColor" strokeWidth="1" />
      {/* Puntas cardinales */}
      <path d="M100 8 L108 92 L100 100 L92 92 Z" fill="currentColor" fillOpacity="0.7" />
      <path d="M100 192 L108 108 L100 100 L92 108 Z" fill="currentColor" fillOpacity="0.35" />
      <path d="M8 100 L92 92 L100 100 L92 108 Z" fill="currentColor" fillOpacity="0.35" />
      <path d="M192 100 L108 92 L100 100 L108 108 Z" fill="currentColor" fillOpacity="0.35" />
      {/* Puntas intercardinales */}
      <path d="M35 35 L96 90 L90 96 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M165 35 L110 90 L104 96 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M35 165 L90 110 L96 104 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M165 165 L104 110 L110 104 Z" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}
