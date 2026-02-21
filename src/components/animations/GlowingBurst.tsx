import './GlowingBurst.css';

export function GlowingBurst() {

  return (
    <div className="glowing-burst-container" aria-hidden="true">
      <div className="glowing-burst-ring ring-1" />
      <div className="glowing-burst-ring ring-2" />
      <div className="glowing-burst-ring ring-3" />
    </div>
  );
}
