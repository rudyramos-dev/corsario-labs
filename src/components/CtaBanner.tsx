import { Reveal } from "./Reveal";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-abyss py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-brass/30 bg-gradient-to-br from-navy via-deep to-abyss px-8 py-14 text-center sm:px-16 sm:py-20">
            {/* Destellos */}
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/4 h-48 w-48 rounded-full bg-brass/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 right-1/4 h-48 w-48 rounded-full bg-sonar/15 blur-3xl"
            />

            <p className="relative font-mono text-xs tracking-widest text-sonar uppercase">
              El botín te espera
            </p>
            <h2 className="font-display relative mx-auto mt-4 max-w-2xl text-4xl font-semibold text-foam sm:text-5xl">
              ¿Listo para <span className="text-brass-gradient italic">zarpar</span>?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-mist">
              Agenda una llamada sin costo. En 30 minutos te decimos, con honestidad de
              marinero, si podemos ayudarte y cómo.
            </p>
            <a
              href="#contacto"
              className="relative mt-8 inline-block rounded-full bg-brass px-8 py-4 text-base font-bold text-abyss shadow-[0_0_36px_-8px_var(--color-brass)] transition-all hover:bg-brass-light hover:shadow-[0_0_52px_-6px_var(--color-brass)]"
            >
              Hablemos de tu proyecto →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
