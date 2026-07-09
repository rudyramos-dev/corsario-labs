import { Reveal } from "./Reveal";

const SERVICIOS = [
  {
    numero: "01",
    titulo: "Desarrollo Web",
    descripcion:
      "Sitios y plataformas web veloces, seguras y listas para escalar. Next.js, React y las mejores prácticas del mercado.",
    tags: ["Next.js", "React", "E-commerce"],
  },
  {
    numero: "02",
    titulo: "Apps Móviles",
    descripcion:
      "Aplicaciones iOS y Android que tus usuarios amarán. Nativas o multiplataforma, siempre con experiencia impecable.",
    tags: ["iOS", "Android", "React Native"],
  },
  {
    numero: "03",
    titulo: "Software a la Medida",
    descripcion:
      "Sistemas hechos exactamente para tu operación: ERPs, CRMs, puntos de venta y automatización de procesos.",
    tags: ["ERP", "CRM", "Automatización"],
  },
  {
    numero: "04",
    titulo: "Cloud & DevOps",
    descripcion:
      "Infraestructura en la nube confiable y optimizada en costos. Despliegues continuos, monitoreo y alta disponibilidad.",
    tags: ["AWS", "CI/CD", "Kubernetes"],
  },
  {
    numero: "05",
    titulo: "Diseño UI/UX",
    descripcion:
      "Interfaces memorables basadas en investigación real de usuarios. Del wireframe al design system completo.",
    tags: ["Research", "Prototipos", "Design Systems"],
  },
  {
    numero: "06",
    titulo: "Consultoría Digital",
    descripcion:
      "Acompañamos tu transformación digital: auditoría técnica, arquitectura de software y estrategia tecnológica.",
    tags: ["Auditoría", "Arquitectura", "Estrategia"],
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-sonar uppercase">
            ⚓ Nuestro arsenal
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold text-foam sm:text-5xl">
            Servicios para toda travesía digital
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-mist">
            De la idea al puerto: cubrimos cada etapa de tu producto con un equipo senior que
            habla tu idioma y entiende tu negocio.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS.map((servicio, i) => (
            <Reveal key={servicio.numero} delay={(i % 3) * 0.12}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-tide bg-navy/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brass/50 hover:shadow-[0_16px_48px_-16px_rgb(15_201_220/0.25)]">
                <span className="font-display text-5xl font-semibold text-tide-light transition-colors group-hover:text-brass/60">
                  {servicio.numero}
                </span>
                <h3 className="font-display mt-4 text-2xl font-semibold text-foam">
                  {servicio.titulo}
                </h3>
                <p className="mt-3 leading-relaxed text-mist">{servicio.descripcion}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {servicio.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-tide px-3 py-1 font-mono text-xs text-sonar-soft"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                {/* Brillo de esquina al pasar el cursor */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-sonar/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
