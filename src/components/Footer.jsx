export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-static px-[6vw] py-12 font-mono text-xs text-bone-dim">
      <span>© portafolio — todos los derechos reservados</span>
      <a
        href="mailto:tu-correo@ejemplo.com"
        className="text-neon-glow no-underline transition-colors hover:text-bone"
      >
        contacto ↗
      </a>
    </footer>
  );
}
