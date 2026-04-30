export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{
        backgroundImage: "url('/noise.svg')",
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px',
        opacity: 0.04,
      }}
    />
  )
}
