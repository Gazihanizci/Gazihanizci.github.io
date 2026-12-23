export default function GridBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="grid-bg absolute inset-0 opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-transparent to-void-black" />
    </div>
  );
}
