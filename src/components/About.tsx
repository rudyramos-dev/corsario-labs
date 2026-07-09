import Image from "next/image";
import { Reveal } from "./Reveal";
import { CompassRose } from "./CompassRose";

const VALORES = [
  {
    titulo: "Ingenio corsario",
    descripcion: "Resolvemos con creatividad lo que otros resuelven con presupuesto.",
  },
  {
    titulo: "Palabra de marinero",
    descripcion: "Fechas y presupuestos que se cumplen. Sin letras chiquitas.",
  },
  {
    titulo: "Tripulación senior",
    descripcion: "Cada proyecto lo lidera gente con cicatrices de batallas reales.",
  },
  {
    titulo: "Orgullo del sureste",
    descripcion: "Talento campechano compitiendo al nivel de cualquier puerto del mundo.",
  },
];

export function About() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      <CompassRose className="pointer-events-none absolute -bottom-52 -left-52 h-[30rem] w-[30rem] text-sonar/10" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <p className="font-mono text-xs tracking-widest text-sonar uppercase">
                🏴‍☠️ Nuestra bandera
              </p>
              <h2 className="font-display mt-4 text-4xl font-semibold text-foam sm:text-5xl">
                Corsarios de la ciudad amurallada
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                Campeche construyó murallas para defenderse de los piratas. Nosotros tomamos
                ese espíritu y lo invertimos:{" "}
                <span className="text-foam">
                  somos los corsarios que abordan los problemas tecnológicos de tu negocio
                </span>{" "}
                — con patente de corso firmada por nuestros clientes.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-mist">
                Desde el malecón campechano trabajamos con empresas de todo México y
                Latinoamérica, demostrando que el mejor software no tiene que venir de las
                grandes capitales.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {VALORES.map((valor, i) => (
                <Reveal key={valor.titulo} delay={0.15 + i * 0.08}>
                  <div className="border-l-2 border-brass/60 pl-4">
                    <h3 className="font-display text-lg font-semibold text-brass-light">
                      {valor.titulo}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-mist">{valor.descripcion}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.2} className="relative">
            <div className="animate-float relative mx-auto flex aspect-square max-w-md items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-sonar/10 blur-3xl"
              />
              <Image
                src="/logo.png"
                alt="Timón de Corsario Labs: un timón de barco con código en el centro"
                width={420}
                height={420}
                className="relative drop-shadow-[0_24px_48px_rgb(6_15_29/0.8)]"
              />
            </div>
            <p className="mt-6 text-center font-mono text-xs tracking-widest text-mist uppercase">
              19.8301° N, 90.5349° W · Campeche, MX
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
