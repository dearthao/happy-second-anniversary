import React, { useState, useRef, useEffect } from 'react';
import { CARD_CONFIG, type LetterContent } from '../content/letter';
import { unlockWithPasscode } from '../utils/crypto';

interface EnvelopeGateProps {
  onUnlock: (letter: LetterContent) => void;
}

export const EnvelopeGate: React.FC<EnvelopeGateProps> = ({ onUnlock }) => {
  const [isUnsealed, setIsUnsealed] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isUnsealed) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 320);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isUnsealed]);

  const handleToggleEnvelope = () => {
    if (isSubmitting) return;
    if (isUnsealed) {
      setIsUnsealed(false);
      setPasscode('');
      setError('');
    } else {
      setIsUnsealed(true);
      setError('');
    }
  };

  const handleEnvelopeKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggleEnvelope();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !passcode.trim()) return;

    setIsSubmitting(true);
    setError('');

    const letter = await unlockWithPasscode(passcode);
    setIsSubmitting(false);

    if (letter) {
      setIsExiting(true);
      window.setTimeout(() => {
        onUnlock(letter);
      }, 420);
    } else {
      setError('Wrong password - try again');
      setShakeKey((k) => k + 1);
      setPasscode('');
      inputRef.current?.focus();
    }
  };

  return (
    <div className={`envelope-stage ${isExiting ? 'is-exiting' : ''}`}>
      <div
        className={`envelope-shell ${isUnsealed ? 'is-unsealed' : ''}`}
        role="button"
        tabIndex={0}
        aria-expanded={isUnsealed}
        aria-label={
          isUnsealed ? 'Seal anniversary envelope' : 'Unseal anniversary envelope'
        }
        onClick={handleToggleEnvelope}
        onKeyDown={handleEnvelopeKeyDown}
      >
        <div className="envelope-shadow" aria-hidden="true" />

        {/* Back sheet of envelope (starts cleanly at the hinge line y = 9 / 240) */}
        <div className="envelope-back" />

        {/* Inner postcard peek rising gently when unsealed */}
        <div className="envelope-card-peek" aria-hidden="true">
          <div className="peek-badge">{CARD_CONFIG.coverBadge}</div>
          <div className="peek-lines">
            <span />
            <span />
          </div>
        </div>

        {/* Front envelope pocket meeting the exact hinge corners (0, 9) and (360, 9) */}
        <div className="envelope-pocket">
          <svg
            className="envelope-pocket-svg"
            viewBox="0 0 360 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pocketSide" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f8efe0" />
                <stop offset="100%" stopColor="#efe0c8" />
              </linearGradient>
              <linearGradient id="pocketBottom" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fcf6eb" />
                <stop offset="100%" stopColor="#f1e3cd" />
              </linearGradient>
            </defs>
            {/* Left & right side flaps anchored cleanly at the hinge corners (0, 9) and (360, 9) */}
            <path d="M 0 9 L 180 126 L 0 240 Z" fill="url(#pocketSide)" />
            <path d="M 360 9 L 180 126 L 360 240 Z" fill="url(#pocketSide)" />
            {/* Bottom triangular fold */}
            <path
              d="M 0 240 L 168 120 Q 180 111 192 120 L 360 240 Z"
              fill="url(#pocketBottom)"
              stroke="rgba(185, 130, 80, 0.24)"
              strokeWidth="1.2"
            />
            {/* Crisp inner V-seam lines from the hinge corners */}
            <path
              d="M 0.8 9.4 L 172 120 M 359.2 9.4 L 188 120"
              fill="none"
              stroke="rgba(185, 130, 80, 0.34)"
              strokeWidth="1.25"
            />
            {/* Outer left, bottom, and right border from hinge corners around rounded bottom */}
            <path
              d="M 0.75 9 L 0.75 226 Q 0.75 239.25 14 239.25 L 346 239.25 Q 359.25 239.25 359.25 226 L 359.25 9"
              fill="none"
              stroke="rgba(185, 130, 80, 0.48)"
              strokeWidth="1.5"
            />
          </svg>

          <div className="envelope-address">
            <span className="envelope-to-name">{CARD_CONFIG.envelopeTo}</span>
          </div>
        </div>

        {/* Hinged vector top flap: rounded top when closed, continuous connected corners at y = 9 when open */}
        <div className="envelope-flap" aria-hidden="true">
          <svg
            className="envelope-flap-svg"
            viewBox="0 0 360 144"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="flapFrontGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbf4e7" />
                <stop offset="100%" stopColor="#eeddc5" />
              </linearGradient>
              <linearGradient id="flapInsideGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#efe0c8" />
                <stop offset="100%" stopColor="#f7ecda" />
              </linearGradient>
              <filter id="flapShadow" x="-5%" y="-5%" width="110%" height="125%">
                <feDropShadow
                  dx="0"
                  dy="3"
                  stdDeviation="3"
                  floodColor="#2f221b"
                  floodOpacity="0.11"
                />
              </filter>
            </defs>
            <path
              className="flap-shape"
              d="M 0.75 9 Q 0.75 0.75 10.5 0.75 L 349.5 0.75 Q 359.25 0.75 359.25 9 L 190 132 Q 180 139 170 132 Z"
              fill={isUnsealed ? 'url(#flapInsideGrad)' : 'url(#flapFrontGrad)'}
              stroke={isUnsealed ? 'none' : 'rgba(185, 130, 80, 0.46)'}
              strokeWidth="1.5"
              strokeLinejoin="round"
              filter={!isUnsealed ? 'url(#flapShadow)' : undefined}
            />
            {isUnsealed && (
              <path
                d="M 0.75 9 L 170 132 Q 180 139 190 132 L 359.25 9"
                fill="none"
                stroke="rgba(185, 130, 80, 0.48)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </div>

        {/* Wax seal */}
        <button
          type="button"
          className={`wax-seal ${isUnsealed ? 'is-broken' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            if (!isUnsealed) handleToggleEnvelope();
          }}
          tabIndex={-1}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M12 21s-6.8-4.35-9.2-8.2C.9 9.7 2.4 5.8 6 5.2c2-.3 3.8.6 4.9 2.1L12 8.7l1.1-1.4C14.2 5.8 16 4.9 18 5.2c3.6.6 5.1 4.5 3.2 7.6C18.8 16.65 12 21 12 21z" />
          </svg>
        </button>
      </div>

      {isUnsealed && (
        <form
          key={shakeKey}
          className={`passcode-form ${error ? 'has-error' : ''}`}
          onSubmit={handleSubmit}
        >
          <input
            ref={inputRef}
            id="anniversary-passcode"
            type="password"
            aria-label="Enter secret password"
            value={passcode}
            onChange={(e) => {
              setPasscode(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter password..."
            autoComplete="off"
            className="passcode-input"
            disabled={isSubmitting}
          />

          {error && (
            <p className="passcode-error" role="alert">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
};
