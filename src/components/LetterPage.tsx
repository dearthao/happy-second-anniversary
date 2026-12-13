import React from 'react';
import type { LetterContent } from '../content/letter';

interface LetterPageProps {
  letter: LetterContent;
}

export const LetterPage: React.FC<LetterPageProps> = ({ letter }) => {
  const stop = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  return (
    <div className="inside-right-inner" onClick={stop}>
      <header className="letter-header">
        <h2 className="letter-title">{letter.title}</h2>
      </header>

      {/* Safe reading zone: clicking, selecting, or scrolling here never snaps the card shut */}
      <div
        className="letter-body"
        onClick={stop}
        onMouseDown={stop}
        onTouchStart={stop}
      >
        {letter.paragraphs.map((paragraph, idx) => (
          <p key={idx} className="letter-paragraph">
            {paragraph}
          </p>
        ))}
      </div>

      <footer className="letter-footer">
        <p className="letter-closing">{letter.closing}</p>
      </footer>
    </div>
  );
};
