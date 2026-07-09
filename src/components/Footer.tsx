import Image from "next/image";

const COLUMNAS = [
  {
    titulo: "Navegación",
    enlaces: [
      { etiqueta: "Servicios", href: "#servicios" },
      { etiqueta: "Proceso", href: "#proceso" },
      { etiqueta: "Nosotros", href: "#nosotros" },
      { etiqueta: "Testimonios", href: "#testimonios" },
      { etiqueta: "Contacto", href: "#contacto" },
    ],
  },
  {
    titulo: "Servicios",
    enlaces: [
      { etiqueta: "Desarrollo web", href: "#servicios" },
      { etiqueta: "Apps móviles", href: "#servicios" },
      { etiqueta: "Software a la medida", href: "#servicios" },
      { etiqueta: "Cloud & DevOps", href: "#servicios" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-tide/60 bg-abyss">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <div>
            <a href="#inicio" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Corsario Labs"
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
              <span className="font-display text-xl font-semibold text-foam">
                Corsario <span className="text-brass-light">Labs</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm leading-relaxed text-mist">
              Consultoría de software mexicana con puerto base en Campeche. Construimos el
              software que lleva tu negocio a nuevos mares.
            </p>
            <p className="mt-6 font-mono text-xs tracking-widest text-mist uppercase">
              Hecho con orgullo en Campeche, México 🇲🇽
            </p>
          </div>

          {COLUMNAS.map((columna) => (
            <nav key={columna.titulo} aria-label={columna.titulo}>
              <h3 className="font-mono text-xs tracking-widest text-brass-light uppercase">
                {columna.titulo}
              </h3>
              <ul className="mt-4 space-y-3">
                {columna.enlaces.map((enlace) => (
                  <li key={enlace.etiqueta}>
                    <a
                      href={enlace.href}
                      className="text-mist transition-colors hover:text-foam"
                    >
                      {enlace.etiqueta}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-tide/60 pt-8 sm:flex-row">
          <p className="text-sm text-mist">
            © {new Date().getFullYear()} Corsario Labs. Todos los derechos reservados.
          </p>
          <p className="font-mono text-xs text-mist">
            {"// izamos velas, no banderas falsas"}
          </p>
        </div>
      </div>
    </footer>
  );
}
