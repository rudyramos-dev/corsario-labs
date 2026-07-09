"use client";

import { useEffect, useState } from "react";

const FRASES = [
  "Levando anclas...",
  "Izando velas...",
  "Trazando la ruta...",
  "Avistando tierra...",
];

export function Preloader() {
  const [progreso, setProgreso] = useState(0);
  const [frase, setFrase] = useState(FRASES[0]);
  const [oculto, setOculto] = useState(false);

  useEffect(() => {
    // Respeta reduce-motion: carga instantánea.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.body.classList.add("loaded");
      setOculto(true);
      return;
    }

    // Bloquea el scroll solo mientras el preloader vive (nunca en no-JS).
    document.body.classList.add("is-loading");

    let valor = 0;
    const intervalo = setInterval(() => {
      // Avance lento e irregular: ~4.5 s para apreciar la travesía.
      valor = Math.min(100, valor + Math.random() * 3.5 + 1.5);
      setProgreso(valor);
      setFrase(FRASES[Math.min(FRASES.length - 1, Math.floor(valor / 26))]);

      if (valor >= 100) {
        clearInterval(intervalo);
        setTimeout(() => {
          document.body.classList.remove("is-loading");
          document.body.classList.add("loaded");
          setTimeout(() => setOculto(true), 850);
        }, 700);
      }
    }, 140);

    return () => {
      clearInterval(intervalo);
      document.body.classList.remove("is-loading");
    };
  }, []);

  if (oculto) return null;

  return (
    <div
      className="preloader chart-grid fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-abyss"
      role="status"
      aria-live="polite"
      aria-label="Cargando Corsario Labs"
    >
      {/* Resplandor de luna */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-tide/40 blur-[110px]"
      />

      {/* Estrellas titilantes */}
      <div aria-hidden="true" className="absolute inset-0">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="animate-twinkle absolute rounded-full bg-foam"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Nubes que cruzan */}
      <div
        aria-hidden="true"
        className="animate-cloud-drift absolute top-24 left-0 h-3 w-24 rounded-full bg-mist/10 blur-sm"
        style={{ animationDuration: "13s" }}
      />
      <div
        aria-hidden="true"
        className="animate-cloud-drift absolute top-40 left-0 h-2 w-16 rounded-full bg-mist/10 blur-sm"
        style={{ animationDuration: "9s", animationDelay: "2s" }}
      />

      {/* Escena del barco */}
      <div className="relative flex h-56 w-72 items-end justify-center sm:w-80">
        {/* Barco */}
        <svg
          viewBox="0 0 200 170"
          className="animate-boat-bob relative z-10 w-44 origin-bottom drop-shadow-[0_8px_24px_rgb(6_15_29/0.9)] sm:w-52"
          aria-hidden="true"
        >
          {/* Mástiles */}
          <line x1="80" y1="118" x2="80" y2="26" stroke="#8f7228" strokeWidth="3" strokeLinecap="round" />
          <line x1="118" y1="118" x2="118" y2="42" stroke="#8f7228" strokeWidth="3" strokeLinecap="round" />

          {/* Velas */}
          <g className="animate-boat-sail origin-center">
            <path
              d="M80 32 Q108 46 84 74 L80 74 Z"
              fill="#d9bc6b"
            />
            <path
              d="M80 78 Q112 90 84 112 L80 112 Z"
              fill="#b8963e"
            />
            <path
              d="M118 48 Q142 62 122 88 L118 88 Z"
              fill="#d9bc6b"
              fillOpacity="0.92"
            />
          </g>

          {/* Bandera corsaria */}
          <path d="M80 24 L98 20 L80 16 Z" fill="#0fc9dc" />

          {/* Casco */}
          <path
            d="M44 118 L156 118 L138 146 Q100 156 62 146 Z"
            fill="#0f2239"
            stroke="#b8963e"
            strokeWidth="2.5"
          />
          <line x1="52" y1="128" x2="148" y2="128" stroke="#b8963e" strokeWidth="1.5" strokeOpacity="0.6" />
          {/* Ojos de buey */}
          <circle cx="78" cy="132" r="3" fill="#0fc9dc" fillOpacity="0.7" />
          <circle cx="100" cy="132" r="3" fill="#0fc9dc" fillOpacity="0.7" />
          <circle cx="122" cy="132" r="3" fill="#0fc9dc" fillOpacity="0.7" />
        </svg>

        {/* Olas en capas */}
        <div className="absolute inset-x-0 bottom-0 h-20 overflow-hidden">
          <svg
            viewBox="0 0 400 60"
            preserveAspectRatio="none"
            className="animate-load-wave absolute bottom-0 left-0 h-14 w-[400%]"
            aria-hidden="true"
          >
            <path
              d="M0,30 Q50,12 100,30 T200,30 T300,30 T400,30 T500,30 T600,30 T700,30 T800,30 L800,60 L0,60 Z"
              fill="#17304e"
              fillOpacity="0.7"
            />
          </svg>
          <svg
            viewBox="0 0 400 60"
            preserveAspectRatio="none"
            className="animate-load-wave absolute bottom-0 left-0 h-16 w-[400%]"
            style={{ animationDuration: "2.6s" }}
            aria-hidden="true"
          >
            <path
              d="M0,36 Q50,20 100,36 T200,36 T300,36 T400,36 T500,36 T600,36 T700,36 T800,36 L800,60 L0,60 Z"
              fill="#0a1a2f"
            />
          </svg>
        </div>
      </div>

      {/* Marca */}
      <p className="font-display mt-8 text-2xl font-semibold tracking-wide text-foam">
        Corsario <span className="text-brass-light">Labs</span>
      </p>

      {/* Barra de progreso */}
      <div className="mt-6 w-60 sm:w-72">
        <div className="relative h-1.5 overflow-hidden rounded-full bg-tide/60">
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-brass-dark via-brass to-brass-light transition-[width] duration-200 ease-out"
            style={{ width: `${progreso}%` }}
          >
            <span className="progress-shimmer absolute inset-0" />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-xs text-mist">
          <span>{frase}</span>
          <span className="text-brass-light">{Math.round(progreso)}%</span>
        </div>
      </div>
    </div>
  );
}

const STARS = [
  { x: 12, y: 18, size: 2, delay: 0 },
  { x: 24, y: 32, size: 3, delay: 0.6 },
  { x: 38, y: 12, size: 2, delay: 1.2 },
  { x: 68, y: 22, size: 2, delay: 0.3 },
  { x: 82, y: 34, size: 3, delay: 0.9 },
  { x: 90, y: 16, size: 2, delay: 1.5 },
  { x: 8, y: 46, size: 2, delay: 1.1 },
  { x: 55, y: 14, size: 2, delay: 1.8 },
  { x: 72, y: 44, size: 2, delay: 0.4 },
  { x: 30, y: 50, size: 2, delay: 2.1 },
];
