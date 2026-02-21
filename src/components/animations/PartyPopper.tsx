import './PartyPopper.css';

const STREAMER_COLORS = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6', '#1abc9c'];

export function PartyPopper() {

  return (
    <div className="party-popper-container" aria-hidden="true">
      <div className="party-popper-origin">
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="party-popper-streamer"
            style={{
              '--angle': `${(i / 24) * 360}deg`,
              '--color': STREAMER_COLORS[i % STREAMER_COLORS.length],
              '--delay': `${(i % 6) * 0.05}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
