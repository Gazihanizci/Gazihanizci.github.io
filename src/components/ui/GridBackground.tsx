export default function GridBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-bg animate-grid-scroll absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-void-black via-transparent to-void-black" />
    </div>
  );
}

