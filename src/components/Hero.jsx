export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center border-b border-static px-[6vw] py-[8vw]">
      {/* linea de barrido vertical */}
      <div className="animate-scan absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-glow to-transparent opacity-40" />
      {/* barra de interferencia ocasional */}
      <div className="animate-glitchbar absolute left-0 right-0 h-3.5 bg-gradient-to-r from-transparent via-blood-glow/15 to-transparent opacity-0" />

      <p className="animate-bulb font-mono text-xs tracking-[0.3em] text-neon-glow uppercase mb-6">
        /// portafolio personal — ingeniería civil informática
      </p>

      <h1 className="animate-chroma font-display font-semibold text-[clamp(3rem,9vw,7rem)] leading-[0.95] text-bone">
        Sistemas que ordenan el cao
        <span className="text-blood-glow">s</span>.
      </h1>

      <p className="mt-8 max-w-[32ch] text-[1.05rem] leading-relaxed text-bone-dim">
        Contenido, hábitos, datos. Construyo herramientas que toman lo
        disperso y le dan forma — con Python, web, y una obsesión por el
        detalle visual.
      </p>
    </section>
  );
}
