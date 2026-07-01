// Capa fija de textura: grano de película + viñeta.
// Vive en el layout para que cubra toda la app, no cada página.
export default function ScreenEffects() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
    </>
  );
}
