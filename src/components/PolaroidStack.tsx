import React, { useEffect, useRef, useState } from 'react';
import {
  MEMORY_PHOTOS,
  type ChinIconKind,
  type MemoryPhoto,
} from '../content/letter';

interface PolaroidStackProps {
  photos?: MemoryPhoto[];
  activeIndex?: number;
  onActiveIndexChange?: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
  onCornerHoverChange: (hovering: boolean) => void;
}

const ChinIcon: React.FC<{ kind: ChinIconKind }> = ({ kind }) => {
  switch (kind) {
    case 'sage':
      return (
        <svg viewBox="0 0 120 76" className="chin-icon-svg" fill="none" aria-hidden="true">
          <rect x="28" y="24" width="24" height="32" rx="4" fill="#84ae65" stroke="#2f221b" strokeWidth="2.5" />
          <path d="M40 24V12" stroke="#2f221b" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="66" y="24" width="24" height="32" rx="4" fill="#84ae65" stroke="#2f221b" strokeWidth="2.5" />
          <path d="M78 24V12" stroke="#2f221b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 56H98" stroke="#b98250" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'sunset':
      return (
        <svg viewBox="0 0 120 76" className="chin-icon-svg" fill="none" aria-hidden="true">
          <circle cx="60" cy="38" r="17" fill="#e5ae52" stroke="#2f221b" strokeWidth="2.5" />
          <path
            d="M20 58L43 28L60 49L78 30L100 58H20Z"
            fill="#4d7854"
            stroke="#2f221b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'sky':
      return (
        <svg viewBox="0 0 120 76" className="chin-icon-svg" fill="none" aria-hidden="true">
          <circle cx="46" cy="36" r="12" fill="#76a2d0" stroke="#2f221b" strokeWidth="2.4" />
          <circle cx="63" cy="28" r="10.5" fill="#9bc0e4" stroke="#2f221b" strokeWidth="2.4" />
          <circle cx="73" cy="40" r="11.5" fill="#76a2d0" stroke="#2f221b" strokeWidth="2.4" />
          <path d="M58 47V64" stroke="#4d7854" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'blush':
      return (
        <svg viewBox="0 0 120 76" className="chin-icon-svg" fill="none" aria-hidden="true">
          <path
            d="M60 63S34 47 28.5 32.5c-3.5-9.2 2.2-18.2 12-19.1 6-.6 11.7 2.2 15.3 6.8L60 25.8l4.2-5.6c3.6-4.6 9.3-7.4 15.3-6.8 9.8.9 15.5 9.9 12 19.1C86 47 60 63 60 63Z"
            fill="#eda49e"
            stroke="#2f221b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'stars':
      return (
        <svg viewBox="0 0 120 76" className="chin-icon-svg" fill="none" aria-hidden="true">
          <path
            d="M48 15L53.2 27.6L66.8 28.8L56.4 37.7L59.6 51L48 43.8L36.4 51L39.6 37.7L29.2 28.8L42.8 27.6L48 15Z"
            fill="#e5ae52"
            stroke="#2f221b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M82 28L85.1 35.5L93.2 36.2L87 41.5L88.9 49.4L82 45.1L75.1 49.4L77 41.5L70.8 36.2L78.9 35.5L82 28Z"
            fill="#f3cf82"
            stroke="#2f221b"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'camera':
      return (
        <svg viewBox="0 0 120 76" className="chin-icon-svg" fill="none" aria-hidden="true">
          <rect x="28" y="24" width="64" height="38" rx="7" fill="#f5ebd8" stroke="#2f221b" strokeWidth="2.5" />
          <path d="M45 24L49 16H71L75 24" fill="#e2bd93" stroke="#2f221b" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="60" cy="43" r="11" fill="#76a2d0" stroke="#2f221b" strokeWidth="2.5" />
          <circle cx="81" cy="33" r="2.5" fill="#eda49e" />
        </svg>
      );
  }
};

export const PolaroidStack: React.FC<PolaroidStackProps> = ({
  photos = MEMORY_PHOTOS,
  activeIndex: controlledIndex,
  onActiveIndexChange,
  onClose,
  onCornerHoverChange,
}) => {
  const [uncontrolledIndex, setUncontrolledIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const flipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const activeIndex = controlledIndex ?? uncontrolledIndex;
  const setActiveIndex = onActiveIndexChange ?? setUncontrolledIndex;
  const count = photos.length;

  const stepStack = (delta: number) => {
    if (count <= 1 || isFlipping) return;
    setIsFlipping(true);
    flipTimerRef.current = window.setTimeout(() => {
      flipTimerRef.current = null;
      setActiveIndex((prev) => (prev + delta + count) % count);
      setIsFlipping(false);
    }, 180);
  };

  const stop = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  return (
    <div className="inside-left-inner" onClick={stop}>
      {/* Tactile outer-left paper corner: hovering lifts the cover edge, clicking folds the card shut */}
      <button
        type="button"
        className="fold-corner-trigger"
        aria-label="Fold postcard shut"
        title="Fold postcard shut"
        onMouseEnter={() => onCornerHoverChange(true)}
        onMouseLeave={() => onCornerHoverChange(false)}
        onFocus={() => onCornerHoverChange(true)}
        onBlur={() => onCornerHoverChange(false)}
        onClick={(e) => {
          e.stopPropagation();
          onCornerHoverChange(false);
          onClose();
        }}
      />

      <div
        className={`polaroid-stack ${isFlipping ? 'is-flipping' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`Photo ${activeIndex + 1} of ${count}. Press to show next photo.`}
        onClick={(e) => {
          e.stopPropagation();
          stepStack(1);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
            e.preventDefault();
            e.stopPropagation();
            stepStack(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            e.stopPropagation();
            stepStack(-1);
          }
        }}
      >
        <div className="washi-tape" aria-hidden="true" />

        {photos.map((photo, index) => {
          const depth = (index - activeIndex + count) % count;
          const clampedDepth = Math.min(depth, 3);
          const fitMode = photo.fit ?? 'cover';

          return (
            <figure
              key={photo.id}
              className={`polaroid-frame ${fitMode === 'square' ? 'is-square-frame' : ''}`}
              data-depth={clampedDepth}
              aria-hidden={depth !== 0}
            >
              <div className={`polaroid-media fit-${fitMode}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="polaroid-img"
                  style={
                    photo.objectPosition
                      ? { objectPosition: photo.objectPosition }
                      : undefined
                  }
                  loading={depth <= 1 ? 'eager' : 'lazy'}
                />
              </div>

              <div className="polaroid-chin" aria-hidden="true">
                <ChinIcon kind={photo.icon} />
              </div>
            </figure>
          );
        })}
      </div>
    </div>
  );
};
