export function ParticleBackground() {
  const particles = Array.from({ length: 40 }, (_, i) => i);

  return (
    <div className="particle-layer" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle}
          className="particle"
          style={{
            left: `${(particle * 37) % 100}%`,
            top: `${(particle * 53) % 100}%`,
            animationDelay: `${(particle % 12) * -1.4}s`,
            animationDuration: `${18 + (particle % 9) * 2}s`,
          }}
        />
      ))}
    </div>
  );
}
