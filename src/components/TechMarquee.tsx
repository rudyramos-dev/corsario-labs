const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "React Native",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "Tailwind CSS",
  "Python",
  "Flutter",
  "GraphQL",
  "Vercel",
];

export function TechMarquee() {
  return (
    <section
      aria-label="Tecnologías que dominamos"
      className="relative overflow-hidden border-y border-tide/60 bg-deep py-6"
    >
      {/* Difuminado en los bordes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-deep to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-deep to-transparent"
      />

      <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap">
        {[...STACK, ...STACK].map((tech, i) => (
          <span
            key={i}
            className="font-display flex items-center gap-12 text-xl font-medium text-mist/70 transition-colors"
          >
            {tech}
            <span aria-hidden="true" className="text-brass/60">
              ⚓
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
