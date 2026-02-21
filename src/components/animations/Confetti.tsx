import './Confetti.css';

const COLORS = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8', '#a29bfe'];

export function Confetti() {

  return (
    <div className="confetti-container" aria-hidden="true">
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            '--delay': `${Math.random() * 0.5}s`,
            '--x': `${(Math.random() - 0.5) * 100}vw`,
            '--rot': `${Math.random() * 720 - 360}deg`,
            '--color': COLORS[Math.floor(Math.random() * COLORS.length)],
            '--size': `${6 + Math.random() * 10}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
