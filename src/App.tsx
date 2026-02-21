import { useState, useCallback, useRef } from 'react';
import { Confetti, PartyPopper, GlowingBurst } from './components/animations';
import type { AnimationType } from './components/animations';
import './App.css';

const ANIMATION_DURATION_MS = 2600;

const ANIMATIONS: AnimationType[] = ['confetti', 'popper', 'burst'];

function pickRandomAnimation(): AnimationType {
  return ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)];
}

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState<string | null>(null);
  const [activeAnimation, setActiveAnimation] = useState<AnimationType | null>(null);
  const [animationKey, setAnimationKey] = useState(0);
  const clearAnimationRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleGreet = useCallback(() => {
    if (clearAnimationRef.current) {
      clearTimeout(clearAnimationRef.current);
      clearAnimationRef.current = null;
    }

    setGreeting(name.trim() ? `Hello, ${name.trim()}!` : 'Hello!');
    setActiveAnimation(null);
    setAnimationKey((k) => k + 1);

    requestAnimationFrame(() => {
      const next = pickRandomAnimation();
      setActiveAnimation(next);
    });

    clearAnimationRef.current = setTimeout(() => {
      setActiveAnimation(null);
      clearAnimationRef.current = null;
    }, ANIMATION_DURATION_MS);
  }, [name]);

  return (
    <div className="app">
      <div className="card">
        <label htmlFor="name-input" className="label">
          Enter Your Name
        </label>
        <input
          id="name-input"
          type="text"
          className="input"
          placeholder="Type your name here"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
          aria-label="Your name"
        />
        <button type="button" className="button" onClick={handleGreet} aria-label="Greet">
          Greet
        </button>
        {greeting !== null && (
          <p className="greeting" data-testid="greeting-message">
            {greeting}
          </p>
        )}
      </div>

      {activeAnimation === 'confetti' && <Confetti key={animationKey} />}
      {activeAnimation === 'popper' && <PartyPopper key={animationKey} />}
      {activeAnimation === 'burst' && <GlowingBurst key={animationKey} />}
    </div>
  );
}

export default App;
export { pickRandomAnimation, ANIMATIONS };
