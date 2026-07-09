type WaveDividerProps = {
  /** Color de la sección que viene debajo (relleno de la ola). */
  fill?: string;
  flip?: boolean;
  className?: string;
};

/** Divisor de olas entre secciones, dos capas con deriva animada. */
export function WaveDivider({ fill = "var(--color-deep)", flip = false, className = "" }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-16 w-full overflow-hidden sm:h-24 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <svg
        viewBox="0 0 2880 100"
        preserveAspectRatio="none"
        className="animate-wave-drift absolute bottom-0 left-0 h-full w-[200%]"
      >
        <path
          d="M0,60 C240,20 480,90 720,60 C960,30 1200,90 1440,60 C1680,20 1920,90 2160,60 C2400,30 2640,90 2880,60 L2880,100 L0,100 Z"
          fill={fill}
          fillOpacity="0.5"
        />
        <path
          d="M0,75 C240,45 480,100 720,75 C960,50 1200,100 1440,75 C1680,45 1920,100 2160,75 C2400,50 2640,100 2880,75 L2880,100 L0,100 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
