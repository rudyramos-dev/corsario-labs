import { Reveal } from "./Reveal";

const TESTIMONIOS = [
  {
    cita:
      "Corsario Labs digitalizó toda nuestra operación de reservas. Lo que antes tomaba horas de llamadas hoy sucede solo. El equipo entendió nuestro negocio mejor que nosotros mismos.",
    nombre: "María Fernanda Pech",
    cargo: "Directora General · Hotelera del Golfo",
  },
  {
    cita:
      "Probamos con dos agencias de CDMX antes de encontrarlos. La diferencia: aquí sí contestan el teléfono, cumplen fechas y el sistema funciona desde el día uno.",
    nombre: "Ricardo Cauich",
    cargo: "Gerente de Operaciones · Pesquera del Carmen",
  },
  {
    cita:
      "Nuestra app salió a tiempo, dentro de presupuesto y con mejores reseñas que las de nuestra competencia. No es magia: es un equipo que de verdad sabe lo que hace.",
    nombre: "Laura Gutiérrez",
    cargo: "Fundadora · MerKdo Marketplace",
  },
  {
    cita:
      "Nos ayudaron a migrar a la nube y bajamos 40% el costo de infraestructura. Además capacitaron a nuestro equipo interno. Socios tecnológicos de verdad.",
    nombre: "Jorge A. Herrera",
    cargo: "CTO · Grupo Logístico Peninsular",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="relative bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-sonar uppercase">
            🗣️ Voces de la tripulación aliada
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold text-foam sm:text-5xl">
            Lo que cuentan quienes ya navegaron con nosotros
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TESTIMONIOS.map((testimonio, i) => (
            <Reveal key={testimonio.nombre} delay={(i % 2) * 0.12}>
              <figure className="relative h-full rounded-2xl border border-tide bg-navy/60 p-8">
                <span
                  aria-hidden="true"
                  className="font-display absolute -top-2 left-6 text-7xl leading-none text-brass/40"
                >
                  “
                </span>
                <blockquote className="relative mt-6 leading-relaxed text-foam/90">
                  {testimonio.cita}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-tide/60 pt-5">
                  <span
                    aria-hidden="true"
                    className="font-display flex h-11 w-11 items-center justify-center rounded-full border border-brass/50 bg-brass/10 text-lg font-semibold text-brass-light"
                  >
                    {testimonio.nombre.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold text-foam">{testimonio.nombre}</p>
                    <p className="text-sm text-mist">{testimonio.cargo}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
