import { CompassRose } from "./CompassRose";
import { Counter } from "./Counter";

const STATS = [
  { value: 8, suffix: "+", etiqueta: "años navegando" },
  { value: 60, suffix: "+", etiqueta: "proyectos entregados" },
  { value: 35, suffix: "+", etiqueta: "clientes a bordo" },
  { value: 98, suffix: "%", etiqueta: "clientes que regresan" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="chart-grid relative flex min-h-screen flex-col justify-center overflow-hidden bg-abyss pt-28 pb-16"
    >
      {/* Resplandor de fondo */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-tide/40 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-8rem] bottom-[-6rem] h-96 w-96 rounded-full bg-sonar/10 blur-[120px]"
      />

      {/* Rosa de los vientos gigante */}
      <CompassRose className="pointer-events-none absolute -right-40 top-24 h-[36rem] w-[36rem] text-brass/15 max-lg:hidden" />

      {/* Ruta punteada animada cruzando el hero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      >
        <path
          d="M-40,420 C200,380 320,250 520,260 C720,270 780,150 1000,120 C1090,108 1160,80 1240,60"
          fill="none"
          stroke="var(--color-sonar)"
          strokeWidth="1.5"
          strokeDasharray="4 14"
          strokeLinecap="round"
          className="animate-dash-route"
        />
        {/* X marca el tesoro */}
        <g stroke="var(--color-brass)" strokeWidth="3" strokeLinecap="round">
          <path d="M1195,50 L1213,70" />
          <path d="M1213,50 L1195,70" />
        </g>
      </svg>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p
          className="hero-rise mb-6 inline-flex items-center gap-3 rounded-full border border-tide bg-deep/60 px-4 py-2 font-mono text-xs tracking-widest text-sonar-soft uppercase"
          style={{ animationDelay: "0.05s" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-sonar-ping absolute inline-flex h-full w-full rounded-full bg-sonar" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sonar" />
          </span>
          Consultoría de software · Campeche, México
        </p>

        <h1
          className="hero-rise font-display max-w-4xl text-5xl leading-[1.05] font-semibold text-foam sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.15s" }}
        >
          Software que conquista <span className="text-brass-gradient italic">mares digitales</span>
        </h1>

        <p
          className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl"
          style={{ animationDelay: "0.3s" }}
        >
          Somos la tripulación tecnológica que tu negocio necesita: desarrollo web y móvil,
          software a la medida y transformación digital, con el ingenio corsario y la calidez
          del sureste mexicano.
        </p>

        <div
          className="hero-rise mt-10 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href="#contacto"
            className="group rounded-full bg-brass px-7 py-3.5 text-base font-bold text-abyss shadow-[0_0_36px_-8px_var(--color-brass)] transition-all hover:bg-brass-light hover:shadow-[0_0_48px_-6px_var(--color-brass)]"
          >
            Zarpemos juntos
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#servicios"
            className="rounded-full border border-tide-light px-7 py-3.5 text-base font-semibold text-foam transition-colors hover:border-sonar hover:text-sonar-soft"
          >
            Explorar servicios
          </a>
        </div>

        <dl
          className="hero-rise mt-16 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 border-t border-tide/70 pt-8 sm:grid-cols-4"
          style={{ animationDelay: "0.6s" }}
        >
          {STATS.map((stat) => (
            <div key={stat.etiqueta}>
              <dt className="sr-only">{stat.etiqueta}</dt>
              <dd className="font-display text-3xl font-semibold text-brass-light sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dd className="mt-1 text-sm text-mist">{stat.etiqueta}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
