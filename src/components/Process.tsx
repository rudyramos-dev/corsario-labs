import { Reveal } from "./Reveal";

const ETAPAS = [
  {
    paso: "Etapa 1",
    titulo: "Zarpe · Descubrimiento",
    descripcion:
      "Escuchamos tu idea, entendemos tu negocio y definimos juntos el rumbo: objetivos, alcance y mapa del proyecto.",
    duracion: "1–2 semanas",
  },
  {
    paso: "Etapa 2",
    titulo: "Carta de navegación · Diseño",
    descripcion:
      "Trazamos la ruta: arquitectura técnica, prototipos navegables y un plan de entregas sin sorpresas.",
    duracion: "2–3 semanas",
  },
  {
    paso: "Etapa 3",
    titulo: "Alta mar · Desarrollo",
    descripcion:
      "Construimos en ciclos cortos con demos cada dos semanas. Tú ves el avance real, nosotros ajustamos las velas.",
    duracion: "Sprints de 2 semanas",
  },
  {
    paso: "Etapa 4",
    titulo: "Puerto seguro · Lanzamiento",
    descripcion:
      "Desplegamos, medimos y te acompañamos después del lanzamiento con soporte, mejoras y evolución continua.",
    duracion: "Soporte continuo",
  },
];

export function Process() {
  return (
    <section id="proceso" className="chart-grid relative bg-abyss py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-sonar uppercase">
            🧭 Bitácora de viaje
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold text-foam sm:text-5xl">
            Así navegamos tu proyecto
          </h2>
        </Reveal>

        <ol className="relative mt-16 space-y-12 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-brass/60 before:via-tide before:to-sonar/60 sm:space-y-16">
          {ETAPAS.map((etapa, i) => (
            <Reveal key={etapa.paso} delay={i * 0.1}>
              <li className="relative pl-12 sm:pl-16">
                {/* Nodo de la línea de tiempo */}
                <span className="absolute top-1.5 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-brass bg-abyss">
                  <span className="h-2 w-2 rounded-full bg-brass" />
                </span>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-xs tracking-widest text-brass-light uppercase">
                    {etapa.paso}
                  </span>
                  <span className="font-mono text-xs text-mist">{etapa.duracion}</span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-semibold text-foam sm:text-3xl">
                  {etapa.titulo}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-mist">{etapa.descripcion}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
