export default function AtmosphericOverlay() {
  return (
    <>
      <div className="absolute inset-0 z-50 pointer-events-none cinematic-vignette mix-blend-multiply opacity-70" />
      <div className="absolute inset-0 z-50 pointer-events-none noise-overlay" />
      <div className="absolute inset-0 z-40 pointer-events-none bg-gradient-to-t from-[#0A0D14]/80 via-transparent to-transparent opacity-80" />
    </>
  );
}
