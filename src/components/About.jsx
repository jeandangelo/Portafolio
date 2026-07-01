export default function About() {
  return (
    <section className="border-t border-static px-[6vw] py-[8vw]">
      <div className="mb-10 flex items-center gap-4 font-mono text-xs tracking-[0.3em] text-bone-dim uppercase">
        sobre mí
        <span className="h-px flex-1 bg-static" />
      </div>
      <p className="max-w-[60ch] font-display text-[1.3rem] leading-relaxed font-medium text-bone-dim">
        Estudiante de <strong className="font-semibold text-bone">Ingeniería Civil Informática</strong> en
        el último tramo de la carrera. Me interesa el punto donde el código
        deja de ser invisible y empieza a{" "}
        <strong className="font-semibold text-bone">sentirse</strong> — por
        eso cada herramienta que construyo tiene una identidad propia, no una
        plantilla.
      </p>
    </section>
  );
}
