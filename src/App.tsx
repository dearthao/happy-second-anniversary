import { useEffect, useState } from 'react';
import { EnvelopeGate } from './components/EnvelopeGate';
import { Postcard } from './components/Postcard';
import type { LetterContent } from './content/letter';
import { clearLegacySessionUnlock } from './utils/crypto';
import './styles/postcard.css';

export default function App() {
  const [unlockedLetter, setUnlockedLetter] = useState<LetterContent | null>(null);

  useEffect(() => {
    clearLegacySessionUnlock();

    const onPopState = (e: PopStateEvent) => {
      if (!e.state?.postcardUnlocked) {
        setUnlockedLetter(null);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleUnlock = (letter: LetterContent) => {
    window.history.pushState({ postcardUnlocked: true }, '');
    setUnlockedLetter(letter);
  };

  return (
    <main className="desk-surface">
      {unlockedLetter ? (
        <Postcard letter={unlockedLetter} />
      ) : (
        <EnvelopeGate onUnlock={handleUnlock} />
      )}
    </main>
  );
}
