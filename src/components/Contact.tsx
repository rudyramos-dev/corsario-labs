import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";

const DATOS = [
  {
    etiqueta: "Correo",
    valor: "hola@corsariolabs.mx",
    href: "mailto:hola@corsariolabs.mx",
  },
  {
    etiqueta: "WhatsApp",
    valor: "+52 981 000 0000",
    href: "https://wa.me/529810000000",
  },
  {
    etiqueta: "Puerto base",
    valor: "San Francisco de Campeche, Campeche, México",
  },
  {
    etiqueta: "Horario",
    valor: "Lun – Vie · 9:00 a 18:00 (GMT-6)",
  },
];

export function Contact() {
  return (
    <section id="contacto" className="chart-grid relative bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="font-mono text-xs tracking-widest text-sonar uppercase">
              📡 Manda tu señal
            </p>
            <h2 className="font-display mt-4 text-4xl font-semibold text-foam sm:text-5xl">
              Hablemos de tu próximo abordaje
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              Cuéntanos qué quieres construir. Respondemos en menos de 24 horas hábiles y la
              primera asesoría no te cuesta ni un doblón.
            </p>

            <dl className="mt-10 space-y-6">
              {DATOS.map((dato) => (
                <div key={dato.etiqueta}>
                  <dt className="font-mono text-xs tracking-widest text-brass-light uppercase">
                    {dato.etiqueta}
                  </dt>
                  <dd className="mt-1 text-foam">
                    {dato.href ? (
                      <a
                        href={dato.href}
                        className="underline decoration-tide underline-offset-4 transition-colors hover:text-sonar-soft hover:decoration-sonar"
                      >
                        {dato.valor}
                      </a>
                    ) : (
                      dato.valor
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-tide bg-navy/70 p-7 shadow-[0_24px_64px_-24px_rgb(6_15_29/0.9)] sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
